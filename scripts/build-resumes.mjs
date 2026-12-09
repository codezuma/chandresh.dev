// Builds one LaTeX resume per version: resumes/template.tex + resumes/resumes.json -> resumes/latex/<id>.tex
// Usage: node scripts/build-resumes.mjs [versionId ...]   (no ids = every version)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'resumes')
const data = JSON.parse(readFileSync(join(root, 'resumes.json'), 'utf8'))
const template = readFileSync(join(root, 'template.tex'), 'utf8')

const LINE_BREAK = '\\\\'

function bullets(ids) {
  return ids
    .map(id => {
      const bullet = data.bullets.find(b => b.id === id)
      if (!bullet) throw new Error(`Unknown bullet id "${id}"`)
      return `      \\resumeItem{${bullet.tex}}`
    })
    .join('\n')
}

export function buildTex(version) {
  const skills = version.skills
    .map(id => {
      const skill = data.skills.find(s => s.id === id)
      if (!skill) throw new Error(`Unknown skill id "${id}"`)
      return `    ${skill.tex}`
    })
    .join(` ${LINE_BREAK}\n`)

  const skillsSection = [
    '\\section{Skills}',
    "\\begin{itemize}[leftmargin=0in, label={}]",
    '  \\small{\\item{',
    skills,
    '  }}',
    '\\end{itemize}',
    '\\vspace{-10pt}',
    '',
  ].join('\n')

  // Function replacements, so `$` in the LaTeX is never read as a pattern.
  return template
    .replace('<<HEADLINE>>', () => version.headline)
    .replace('<<SUMMARY>>', () => version.summary)
    // `skillsAfterExperience` puts Skills below Experience, so the page leads with work.
    .replace('<<SKILLS_TOP>>', () => (version.skillsAfterExperience ? '' : skillsSection))
    .replace('<<SKILLS_BOTTOM>>', () => (version.skillsAfterExperience ? skillsSection : ''))
    // `portfolio` adds chandresh.dev to the contact line.
    .replace('<<PORTFOLIO>>', () =>
      version.portfolio ? '  \\href{https://chandresh.dev}{chandresh.dev} $|$\n' : '',
    )
    .replace('<<WRINSY>>', () => bullets(version.wrinsy))
    .replace('<<ODEM>>', () => bullets(version.odem))
    // The PractaLuma block is optional: a version without `practaluma` bullets drops the whole product.
    .replace('<<PRACTALUMA_BLOCK>>', () =>
      version.practaluma?.length
        ? [
            '    \\resumeProduct{PractaLuma}{AI-first EHR for mental health practices (Next.js, FastAPI, Tailwind, Radix UI, Clerk, TipTap)}',
            '    \\resumeItemsStart',
            bullets(version.practaluma),
            '    \\resumeItemsEnd',
            '',
          ].join('\n')
        : '',
    )
    // Client websites are optional too: a version without `web` bullets drops the block.
    .replace('<<WEB_BLOCK>>', () =>
      version.web?.length
        ? [
            '    \\resumeProduct{Client websites}{marketing sites for Kraftbase clients and products (Next.js, Sanity, GSAP)}',
            '    \\resumeItemsStart',
            bullets(version.web),
            '    \\resumeItemsEnd',
            '',
          ].join('\n')
        : '',
    )
}

const wanted = process.argv.slice(2)
const versions = wanted.length ? data.versions.filter(v => wanted.includes(v.id)) : data.versions
if (wanted.length && versions.length !== wanted.length) {
  throw new Error(`Unknown version id in: ${wanted.join(', ')}. Known: ${data.versions.map(v => v.id).join(', ')}`)
}

mkdirSync(join(root, 'latex'), { recursive: true })
for (const version of versions) {
  const out = join(root, 'latex', `${version.id}.tex`)
  writeFileSync(out, buildTex(version))
  console.log(`wrote resumes/latex/${version.id}.tex`)
}
