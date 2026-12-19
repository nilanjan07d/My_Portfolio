import {
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiReact, SiHtml5, SiTailwindcss,
  SiNodedotjs, SiExpress, SiExpo, SiMongodb, SiMysql, SiCloudinary,   SiGit, SiGithub, SiPostman, SiRender, SiVercel, 
} from 'react-icons/si'
import {
  FaLink, FaCloud, FaRobot, FaLanguage, FaDiagramProject, FaSitemap, FaShieldHalved,
  FaMobileScreenButton, FaMicrosoft, FaCode, FaCss3Alt, FaAws, FaCommentDots,
} from 'react-icons/fa6'

export const SKILLS = [
  {
    group: 'Programming Languages',
    items: [
      { name: 'JavaScript (ES6+)', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    group: 'Web & Mobile Development',
    items: [
      { name: 'React.js', icon: SiReact },
      { name: 'React Native', icon: SiReact },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Expo', icon: SiExpo },
      { name: 'REST APIs', icon: FaLink },
    ],
  },
  {
    group: 'Databases & Storage',
    items: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Cloudinary', icon: SiCloudinary },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'AWS (Concepts)', icon: FaAws },
      { name: 'Azure DevOps', icon: FaMicrosoft },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Cloud Computing', icon: FaCloud },
    ],
  },
  {
    group: 'AI / ML',
    items: [
      { name: 'AI Integration', icon: FaRobot },
      { name: 'NLP', icon: FaLanguage },
      { name: 'LLM APIs', icon: FaCommentDots },
    ],
  },
  {
    group: 'Core CS',
    items: [
      { name: 'Data Structures & Algorithms', icon: FaDiagramProject },
      { name: 'System Design', icon: FaSitemap },
      { name: 'Cybersecurity Fundamentals', icon: FaShieldHalved },
    ],
  },
  {
    group: 'Tools & Platforms',
    items: [
      { name: 'Postman', icon: SiPostman },
      { name: 'VS Code', icon: FaCode },
      { name: 'EAS Build', icon: FaMobileScreenButton },
      { name: 'Render', icon: SiRender },
      { name: 'Vercel', icon: SiVercel },
    ],
  },
]
