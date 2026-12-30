// Facts that are the same in both languages: images, links, tags and reviews.
import salesloftLogo from '../assets/images/salesloft.png'
import roverpassLogo from '../assets/images/roverpass.png'
import micheladaLogo from '../assets/images/michelada.jpeg'
import fountainLogo from '../assets/images/fountain.svg'
import cremeriaShot from '../assets/images/project-cremeria-lider.jpg'
import fountainShot from '../assets/images/project-fountain.jpg'
import salesloftShot from '../assets/images/project-salesloft.png'
import roverpassShot from '../assets/images/project-roverpass.png'
import micheladaShot from '../assets/images/project-michelada.png'
import naomi from '../assets/images/naomi.jpeg'
import wade from '../assets/images/wade.jpeg'
import david from '../assets/images/david.jpeg'
import cesar from '../assets/images/cesar.jpeg'
import mieko from '../assets/images/mieko.jpeg'

// Every project, in the order the projects page shows them.
export const projects = [
  {
    id: 'cremeria-lider',
    name: 'Cremería Lider',
    initials: 'CL',
    image: cremeriaShot,
    imageAlt: 'Cremería Lider order app: products, orders and admin screens',
    url: 'https://cremerialider.com/',
    isApp: true,
    tags: [],
  },
  {
    id: 'fountain',
    name: 'Fountain',
    logo: fountainLogo,
    logoBackground: '#EEF3FF',
    image: fountainShot,
    imagePosition: 'center 12%',
    imageAlt: 'Fountain hiring platform: website, dashboard and openings screens',
    url: 'https://www.fountain.com',
    tags: [],
  },
  {
    id: 'salesloft',
    name: 'Salesloft',
    logo: salesloftLogo,
    logoBackground: '#F2F3F5',
    image: salesloftShot,
    imageAlt: 'Salesloft analytics dashboards',
    url: 'https://salesloft.com',
    tags: ['React', 'TypeScript', 'Ruby on Rails'],
  },
  {
    id: 'roverpass',
    name: 'Roverpass',
    logo: roverpassLogo,
    logoCover: true,
    image: roverpassShot,
    imageAlt: 'Roverpass campground booking site',
    url: 'https://www.roverpass.com',
    tags: ['Ruby on Rails', 'JavaScript'],
  },
  {
    id: 'michelada',
    name: 'michelada.io',
    logo: micheladaLogo,
    logoCover: true,
    image: micheladaShot,
    imageAlt: 'michelada.io website',
    url: 'https://michelada.io',
    tags: ['Ruby on Rails', 'React'],
  },
]

// The three projects on the home page.
export const featuredProjectIds = ['salesloft', 'fountain', 'cremeria-lider']

export const findProject = (id) => projects.find((project) => project.id === id)

export const tools = ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Ruby on Rails', 'Figma', 'Git', 'Claude Code']

// Quotes stay in English in both languages, as written by each person.
export const reviews = [
  {
    name: 'Naomi Pohl',
    role: 'Senior Software Engineer',
    photo: naomi,
    quote: 'Mildred is a tenacious engineer and true team player. She finishes whatever project she starts, proactively seeks out new work and technical challenges, and digs into tricky bugs. She brings a can-do attitude to any problem and is a pleasure to work with.',
  },
  {
    name: 'Wade Hundley',
    role: 'Senior Engineering Manager',
    photo: wade,
    quote: 'Mildred excels at translating high-level requirements into specific, actionable development tasks. Her ability to break down complex problems and provide clear, executable solutions has been a key asset to our team.',
  },
  {
    name: 'David Colin',
    role: 'Engineering Manager',
    photo: david,
    quote: 'Mildred consistently demonstrates a remarkable ability to solve complex problems with efficiency and creativity. Her attention to detail is truly impressive, ensuring that every aspect of her work is carefully considered and executed flawlessly.',
  },
  {
    name: 'Cesar Sanabria',
    role: 'Director of Engineering & Site Lead',
    photo: cesar,
    quote: 'Mildred consistently demonstrated exceptional coding skills, problem-solving abilities, and a commitment to delivering high-quality software. She has been a key contributor to several of our most complex projects.',
  },
  {
    name: 'Mieko Watanabe',
    role: 'Engineer Support',
    photo: mieko,
    quote: 'What sets Mildred apart is her collaborative spirit. She is always willing to lend a hand to her colleagues and share her expertise. Her attention to detail and commitment to excellence are truly commendable.',
  },
]

export const links = {
  linkedin: 'https://www.linkedin.com/in/mildredsilva/',
}
