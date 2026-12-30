// All English text for the site. Words between ** ** are shown in bold.
const en = {
  lang: 'en',
  meta: {
    homeTitle: 'Mildred Silva — Web developer',
    projectsTitle: 'Mildred Silva — All projects',
    description:
      'Mildred Silva, web developer in Jalisco, Mexico. Fixed-price websites for businesses: landing pages, business sites and portfolios.',
  },
  nav: {
    label: 'Main',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    links: [
      { href: '#services', text: 'Services' },
      { href: '#projects', text: 'Projects' },
      { href: '#packages', text: 'Packages' },
      { href: '#testimonials', text: 'Testimonials' },
      { href: '#about', text: 'About' },
    ],
    talk: 'Let’s talk',
    backHome: 'Back home',
  },
  hero: {
    title: 'TRANSFORMING IDEAS',
    subtitleStart: 'INTO GREAT APPS THAT WILL GROW YOUR ',
    subtitleAccent: 'BUSINESS',
    intro:
      'Hi, I’m Mildred Silva, a Software Engineer based in Jalisco, Mexico. I design and develop user-friendly websites tailored to your business needs, from the first idea to launch day.',
    primary: 'Start your project',
    secondary: 'See packages & prices',
    stats: [
      { label: 'years experience', value: '+6' },
      { label: 'big projects', value: '6' },
      { label: 'companies', value: '4' },
      { label: 'happy users', value: '+750k' },
    ],
    beenTitle: 'where I’ve been ↓',
    been: {
      salesloft: 'Software Engineer, Fullstack · Data integration and analytics products',
      michelada: 'Apprentice · Software development consultancy',
      roverpass: 'Jr. Software Engineer · RV campground bookings',
      fountain: 'Software Engineer · Building an app for businesses that hire massively every year',
    },
  },
  services: {
    title: ['WHAT I CAN', 'BUILD FOR YOU'],
    intro: 'From the first idea to launch day, I take care of everything: design, code and publishing.',
    items: [
      {
        title: 'WEBSITES',
        text: 'A professional site that presents your business and brings you clients: landing pages, business sites and portfolios. Fast, works on any phone and easy to update.',
      },
      {
        title: 'WEB APPS',
        text: 'When you need more than information: online bookings, client portals, dashboards and systems that save you time.',
      },
      {
        title: 'REDESIGNS & IMPROVEMENTS',
        text: 'Have a website that looks old, loads slowly or doesn’t work well on phones? I modernize it and fix what’s holding it back.',
      },
    ],
  },
  portfolio: {
    kicker: 'take a look at',
    title: 'MY PORTFOLIO',
    seeAll: 'See all projects',
    seeProject: (name) => `See the ${name} project`,
    cards: {
      salesloft: 'Revenue workflow platform',
      fountain: 'Hiring platform for businesses',
      'cremeria-lider': 'Client web app',
    },
  },
  process: {
    title: ['How we’ll work', 'together'],
    steps: [
      { icon: 'idea', title: '1 · Free call (30–45 min)', text: 'We talk about your business and what your site needs to do.' },
      { icon: 'doc', title: '2 · Proposal in a few days', text: 'You get the pages, a content list and a fixed price in writing.' },
      { icon: 'palette', title: '3 · Design you approve', text: 'See the full design before any code, with 3 rounds of changes.' },
      { icon: 'code', title: '4 · Launch + support', text: 'I publish your site and fix any issue for 30 days after launch.' },
    ],
  },
  packages: {
    kicker: 'READY-TO-LAUNCH WEBSITES',
    title: 'Clear packages, fixed prices',
    intro: 'No surprises: you know what you get and what it costs before we start. Pick a package and I’ll reply with next steps.',
    deadline: 'Launch prices until February 1',
    offer: 'Launch offer',
    popular: 'Most popular',
    cta: 'Request info',
    items: [
      {
        id: 'landing',
        name: 'Landing Page',
        text: 'One page to present your business or launch a product.',
        was: '$7,500 MXN',
        price: '$5,500',
        features: [
          '1 page, up to 4 sections',
          'Mobile-friendly design',
          'Contact form or WhatsApp button',
          'Domain and hosting setup',
          'Ready in 7 business days',
        ],
      },
      {
        id: 'business',
        name: 'Business Website',
        text: 'A complete site for a small business or service.',
        was: '$18,000 MXN',
        price: '$15,500',
        featured: true,
        features: [
          'Up to 6 pages (Home, About, Services, Contact…)',
          'Custom design',
          'Basic SEO + your location on Google Maps',
          'Domain and hosting setup (first year of domain included)',
          'Ready in 30 business days',
        ],
      },
      {
        id: 'portfolio',
        name: 'Portfolio Site',
        text: 'For creatives and professionals who want to stand out.',
        was: '$11,000 MXN',
        price: '$8,800',
        features: [
          'Up to 4 pages',
          'Project gallery you can keep adding to',
          'About, CV and contact pages',
          'Social links + domain and hosting setup',
          'Ready in 20 business days',
        ],
      },
    ],
    note: 'Delivery times are in business days and start once I receive your content (texts, logo and photos). Domain renewal is paid by the client and registered in their name.',
    customStart: 'Need something bigger, like a web app or an online store? ',
    customLink: 'Tell me about it',
    customEnd: ' and I’ll send you a custom quote.',
  },
  testimonials: {
    title: 'What people I’ve worked with say',
    previous: 'Previous review',
    next: 'Next review',
    choose: 'Choose a review',
    show: (name) => `Show review from ${name}`,
  },
  about: {
    title: 'hello, there',
    photoAlt: 'Mildred Silva smiling at her desk',
    text: 'I’m Mildred, a **Mexican web developer**, coffee lover and content creator from Jalisco. I spent **6 years building products** for tech companies in the US and Mexico, and now I help businesses get websites that bring them clients. **I explain everything in plain language** and keep you updated at every step.',
    toolsTitle: 'TOOLS I USE',
  },
  faq: {
    title: 'Questions clients ask',
    items: [
      {
        q: 'What do I need to send you?',
        a: 'Your logo, texts about your business, photos and a few websites you like as reference. If you don’t have texts or photos yet, I’ll tell you exactly what to prepare.',
      },
      {
        q: 'How do payments work?',
        a: '50% to start and 50% when your site is ready to launch. You can pay by bank transfer or cash.',
      },
      {
        q: 'Will I have to pay anything else?',
        a: 'Only the yearly domain renewal and, if your project needs it, hosting or a server. The domain is registered in your name, and I’ll tell you the exact cost in the proposal, before we start. I set everything up for you.',
      },
      {
        q: 'Can I make changes after launch?',
        a: 'Yes. Any issue is fixed free for 30 days after launch. After that, just send me what you need and I’ll give you a quote for the change.',
      },
      {
        q: 'What if I need something that’s not in a package?',
        a: 'Tell me about it. Online stores, booking systems and web apps are all possible, and I’ll send you a custom quote.',
      },
    ],
  },
  contact: {
    title: 'LET’S BUILD YOUR WEBSITE',
    text: 'Tell me about your project. I reply within 48 hours with an idea of scope, price and timeline. The first call is free.',
    email: 'soymildredsilva@gmail.com',
    name: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@business.com',
    need: 'What do you need?',
    options: ['Landing Page', 'Business Website', 'Portfolio Site', 'Something custom'],
    message: 'Tell me about your project',
    messagePlaceholder: 'What does your business do, and what should the website achieve?',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thanks! Your message is on its way. I’ll reply within 48 hours.',
    error: 'Your message couldn’t be sent. Please try again, or write to me at soymildredsilva@gmail.com.',
  },
  footer: {
    copyright: 'Copyright © 2026 soymildredsilva. All rights reserved. · Code 100% made in Mexico',
    social: 'Social media',
  },
  projects: {
    kicker: 'everything I’ve built',
    title: 'ALL MY PROJECTS',
    intro: 'Products I’ve worked on in tech companies and websites I’ve built for clients.',
    visitSite: 'Visit site',
    visitApp: 'Visit app',
    ctaTitle: 'Your project could be next',
    cta: 'Start your project',
    items: {
      'cremeria-lider': {
        role: 'Client project · May 2025 – March 2026',
        text: 'A web app that makes creating orders at Cremería Lider faster and error-free. It checks each order as it’s entered and saves it to the right customer, so the team spends less time fixing mistakes. Used to manage around 100 orders a day.',
      },
      fountain: {
        role: 'Software Engineer · May 2025 – Present',
        text: 'A hiring, onboarding and workforce platform for companies with high-volume hourly and frontline teams, whose customers hire over 1.2 million workers a year in 78 countries. I build new features and improvements that help businesses hire faster.',
      },
      salesloft: {
        role: 'Software Engineer, Fullstack · 2021–2024',
        text: 'A workflow platform for sales teams to drive more revenue, make forecasts and close deals. I worked on data integration and analytics products.',
      },
      roverpass: {
        role: 'Jr. Software Engineer · 2019–2021',
        text: 'A web application to book RV campgrounds across the US.',
      },
      michelada: {
        role: 'Apprentice · 2018–2019',
        text: 'A software development consultancy where I built web and mobile products for clients.',
      },
    },
  },
}

export default en
