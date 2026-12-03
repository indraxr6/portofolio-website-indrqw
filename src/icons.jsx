import {
  siAntdesign,
  siAxios,
  siBootstrap,
  siChakraui,
  siCss3,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGitlab,
  siHtml5,
  siJavascript,
  siJenkins,
  siLinkedin,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  siReactquery,
  siRedhatopenshift,
  siRedux,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'

// Brand logos from Simple Icons (filled, 24x24), keyed by the names used in data.js.
const brand = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  HTML: siHtml5,
  CSS: siCss3,
  PHP: siPhp,
  React: siReact,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  Express: siExpress,
  Redux: siRedux,
  'TanStack Query': siReactquery,
  Axios: siAxios,
  'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap,
  'Ant Design': siAntdesign,
  MUI: siMui,
  'Chakra UI': siChakraui,
  Git: siGit,
  Docker: siDocker,
  'OpenShift (OKD)': siRedhatopenshift,
  Jenkins: siJenkins,
  'GitLab CI/CD': siGitlab,
  Figma: siFigma,
  GitHub: siGithub,
  LinkedIn: siLinkedin,
}

// Concepts with no logo get simple line glyphs (stroked, 24x24).
const glyph = {
  // Coffee cup with steam (Simple Icons dropped the Java logo at Oracle's request)
  Java: (
    <>
      <path d="M9 3c-1 1 1 2 0 3.5M13 2.5c-1.2 1.2 1.2 2.4 0 4" />
      <path d="M4.5 10h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V10Z" />
      <path d="M16.5 11.5h1.25a2.25 2.25 0 0 1 0 4.5H16" />
      <path d="M3.5 21.5h14" />
    </>
  ),
  SQL: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75v-13M4.5 12c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75" />
    </>
  ),
  'Shell (Zsh)': (
    <>
      <path d="m5 7.5 4.5 4.5L5 16.5" />
      <path d="M12 17h7" />
    </>
  ),
  Microfrontends: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  'Module Federation': (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M10.8 7.2 6.2 16.8M13.2 7.2l4.6 9.6M7.5 19h9" />
    </>
  ),
  'REST APIs': (
    <path d="M8 4c-2 0-3 1-3 3v2.5C5 11 4 12 2.5 12 4 12 5 13 5 14.5V17c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2.5c0 1.5 1 2.5 2.5 2.5-1.5 0-2.5 1-2.5 2.5V17c0 2-1 3-3 3" />
  ),
  Email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  ArrowUp: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
}

export default function Icon({ name, size = 16, className }) {
  const b = brand[name]
  if (b) {
    return (
      <svg className={className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
        <path d={b.path} />
      </svg>
    )
  }
  const g = glyph[name]
  if (!g) return null
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {g}
    </svg>
  )
}
