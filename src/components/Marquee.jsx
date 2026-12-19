import { SKILLS } from '../data/skills.js'

const ITEMS = [
  'React.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Python', 'Tailwind CSS', 'AWS (Concepts)', 'MySQL', 'Git', 'Vercel',
]
const icons = Object.fromEntries(SKILLS.flatMap((g) => g.items.map((i) => [i.name, i.icon])))

export default function Marquee() {
  const row = ITEMS.map((n) => ({ n, Icon: icons[n] }))
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...row, ...row].map(({ n, Icon }, i) => (
          <div className="marquee-cell" key={i}>
            {Icon && <Icon />} <span>{n}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
