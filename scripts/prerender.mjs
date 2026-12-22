// 첫 화면 본문과 구조화 데이터를 dist/index.html에 채우고,
// 관리자·가입 화면이 쓸 빈 틀(dist/app.html, 검색 제외)을 만든다.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = join(import.meta.dirname, '../dist')
const ssrDir = join(import.meta.dirname, '../dist-ssr')
const { renderHome, restaurantJsonLd } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const HOME_META = /<!-- home-meta:start -->[\s\S]*?<!-- home-meta:end -->/
const ROOT = '<div id="root"></div>'
if (!HOME_META.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html에서 home-meta 표시 또는 빈 root를 찾지 못했습니다.')
}

const body = renderHome()
for (const text of ['산내로 457', '묵은지 쌈 돌짜장', '11:30', '자주 묻는 질문']) {
  if (!body.includes(text)) throw new Error(`첫 화면 HTML에 "${text}"가 없습니다.`)
}
for (const [, src] of body.matchAll(/<(?:img|image)\b[^>]*?\s(?:src|href)="(\/[^"]+)"/g)) {
  if (!existsSync(join(dist, decodeURIComponent(src)))) throw new Error(`사진 파일이 없습니다: ${src}`)
}

const jsonLd = JSON.stringify(restaurantJsonLd).replace(/</g, '\\u003c')
writeFileSync(
  join(dist, 'index.html'),
  template
    .replace('</head>', () => `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`)
    .replace(ROOT, () => `<div id="root">${body}</div>`),
)
writeFileSync(
  join(dist, 'app.html'),
  template.replace(HOME_META, '<title>산내돌짜장</title>\n    <meta name="robots" content="noindex" />'),
)
rmSync(ssrDir, { recursive: true, force: true })

// Supabase 클라이언트의 타이머가 남아 빌드가 끝나지 않는 것을 막는다.
process.exit(0)
