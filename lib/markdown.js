/* A small Markdown-to-HTML converter for blog posts (no extra packages).
   Handles: headings, paragraphs, bold, italic, strikethrough, inline code, code blocks,
   links, images, bullet and numbered lists, block quotes, tables and horizontal rules.
   Raw HTML in a post is shown as text, never run, so a draft can't inject code into the site. */

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Allow normal web links, email links and on-site paths; block javascript: and similar.
function safeUrl(url) {
  const u = url.trim()
  if (/^(https?:|mailto:|\/|#)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u)) return u
  return '#'
}

const isExternal = (u) => /^https?:/i.test(u) && !/^https?:\/\/([a-z0-9-]+\.)*gitsuited\.com(\/|$)/i.test(u)

export const slugify = (s) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

function emphasis(t) {
  return t
    .replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '<strong>$1</strong>')
    .replace(/__(?=\S)(.+?)(?<=\S)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*(?=\S)(.+?)(?<=\S)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/(^|[^\w])_(?=\S)(.+?)(?<=\S)_(?!\w)/g, '$1<em>$2</em>')
    .replace(/~~(?=\S)(.+?)(?<=\S)~~/g, '<del>$1</del>')
}

export function inline(text) {
  const saved = []
  const keep = (html) => `\u0000${saved.push(html) - 1}\u0000`
  let t = text.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`))
  t = esc(t)
  t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (_, alt, src) =>
    keep(`<img src="${safeUrl(src)}" alt="${alt}" loading="lazy" />`))
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (_, label, href) => {
    const u = safeUrl(href)
    const ext = isExternal(u) ? ' target="_blank" rel="noopener noreferrer"' : ''
    return keep(`<a href="${u}"${ext}>${emphasis(label)}</a>`)
  })
  t = t.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:!?])/g, (_, pre, u) =>
    pre + keep(`<a href="${u}"${isExternal(u) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${u}</a>`))
  t = emphasis(t)
  // Restore saved pieces (twice, because a link label can contain saved code).
  for (let n = 0; n < 2; n++) t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[+i])
  return t
}

const BLANK = /^\s*$/
const FENCE = /^\s*(```|~~~)/
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/
const QUOTE = /^\s*>/
const ITEM = /^\s*([-*+]|\d+[.)])\s+(.*)$/
const TABLE_SEP = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/

const isTableStart = (line, next) => line.includes('|') && next !== undefined && TABLE_SEP.test(next)
const startsBlock = (line, next) =>
  FENCE.test(line) || HEADING.test(line) || RULE.test(line) || QUOTE.test(line) || ITEM.test(line) || isTableStart(line, next)

const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())

export function renderMarkdown(src) {
  const lines = src.replace(/\r\n?/g, '\n').split('\n')
  const out = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    let m

    if (BLANK.test(line)) { i++; continue }

    if ((m = line.match(FENCE))) {
      const fence = m[1]
      const buf = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith(fence)) buf.push(lines[i++])
      i++
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`)
      continue
    }

    if ((m = line.match(HEADING))) {
      // The post title is the page's only h1, so headings in the body start at h2.
      const level = Math.min(Math.max(m[1].length, 2), 4)
      const html = inline(m[2])
      out.push(`<h${level} id="${slugify(html)}">${html}</h${level}>`)
      i++
      continue
    }

    if (RULE.test(line)) { out.push('<hr />'); i++; continue }

    if (QUOTE.test(line)) {
      const buf = []
      while (i < lines.length && QUOTE.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ''))
      out.push(`<blockquote>${renderMarkdown(buf.join('\n'))}</blockquote>`)
      continue
    }

    if (isTableStart(line, lines[i + 1])) {
      const head = cells(line)
      const align = cells(lines[i + 1]).map((c) =>
        c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : '')
      const attr = (k) => (align[k] ? ` style="text-align:${align[k]}"` : '')
      i += 2
      const rows = []
      while (i < lines.length && !BLANK.test(lines[i]) && lines[i].includes('|')) rows.push(cells(lines[i++]))
      out.push(
        '<div class="table-wrap"><table><thead><tr>' +
          head.map((c, k) => `<th${attr(k)}>${inline(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + head.map((_, k) => `<td${attr(k)}>${inline(r[k] || '')}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>'
      )
      continue
    }

    if ((m = line.match(ITEM))) {
      const ordered = /\d/.test(m[1])
      const start = ordered ? parseInt(m[1], 10) : 1
      const items = []
      while (i < lines.length) {
        const l = lines[i]
        const mm = l.match(ITEM)
        if (mm && /\d/.test(mm[1]) === ordered) { items.push(mm[2]); i++ }
        else if (!mm && !BLANK.test(l) && /^\s+\S/.test(l)) { items[items.length - 1] += ' ' + l.trim(); i++ }
        else if (BLANK.test(l) && lines[i + 1] !== undefined && (lines[i + 1].match(ITEM) || [])[1] !== undefined &&
                 /\d/.test(lines[i + 1].match(ITEM)[1]) === ordered) { i++ }
        else break
      }
      const tag = ordered ? 'ol' : 'ul'
      const startAttr = ordered && start !== 1 ? ` start="${start}"` : ''
      out.push(`<${tag}${startAttr}>${items.map((it) => `<li>${inline(it)}</li>`).join('')}</${tag}>`)
      continue
    }

    const buf = []
    while (i < lines.length && !BLANK.test(lines[i]) && (buf.length === 0 || !startsBlock(lines[i], lines[i + 1]))) {
      buf.push(lines[i++].trim())
    }
    out.push(`<p>${inline(buf.join(' '))}</p>`)
  }

  return out.join('\n')
}
