// Shown above the project grid as a wide card. Keep it to one project.
export const featuredProject = {
  title: 'Atlas Design System',
  label: 'Featured project',
  description:
    'A token-driven design system and the app built on it. Figma variables, Tailwind v4, React components and Storybook all generate from one set of tokens, and an AI-assisted workflow is fenced in by type checks, lint, accessibility tests and a contrast gate, so speed doesn\u2019t cost quality.',
  highlights: [
    'One source of truth: 43 semantic color roles in light and dark, synced from Figma variables to code',
    'A contrast gate checks 58 color pairs on every token change, and a failing pair blocks the build',
    'Every component documented in Storybook, with interaction and accessibility tests',
  ],
  image: '/images/atlas-ds.jpg',
  imageAlt:
    'Atlas Design System cover screen: the title and the Figma to Storybook pipeline over an indigo swirl, beside a photo of the Farnese Atlas statue',
  // The cover screenshot includes a CC BY-SA photo, so its credit stays visible on the card.
  credit: {
    text: 'Cover photo: Farnese Atlas, Museo Archeologico Nazionale, Naples. Photo: Lalupa',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  tags: ['Figma', 'Design tokens', 'Tailwind v4', 'React 19', 'TypeScript', 'Base UI', 'Storybook', 'Claude'],
  links: [
    { label: 'Read the Case Study', href: 'https://atlas-ds.netlify.app/case-study', primary: true },
    { label: 'View Site', href: 'https://atlas-ds.netlify.app/' },
    { label: 'Storybook', href: 'https://atlas-ds.netlify.app/storybook/' },
    { label: 'View Repo', href: 'https://github.com/cstultzwebdev/Atlas-DS' },
  ],
};

export const projects = [
  {
    title: 'Fretboard Atlas',
    description:
      'An interactive guitar fretboard for learning theory. Explore every note on the neck, keys, intervals, scales, modes and the five CAGED chord positions, with a quiz mode and sound.',
    image: '/images/fretboard-atlas.png',
    tags: ['React', 'Vite', 'Web Audio API'],
    source: 'https://fretboard-atlas.netlify.app/',
    visit: 'https://github.com/cstultzwebdev/fretboard-atlas',
    id: 0,
  },
  {
    title: 'BJJ DB',
    description:
      'Reference sheets for no-gi jiu-jitsu guards, passing, wrestling and judo. Each technique card covers what it does, how it works and how to tell it apart from its nearest neighbor, with linked video clips.',
    image: '/images/bjj-db.png',
    tags: ['React', 'TypeScript', 'Vite', 'Netlify'],
    source: 'https://bjj-db.netlify.app/',
    visit: 'https://github.com/cstultzwebdev/bjj-db',
    id: 1,
  },
  {
    title: 'Find My Rep',
    description:
      'Type an address or share your location to see who represents you in Congress and your state legislature, with phone numbers and ways to contact them. The API key stays in a serverless function and your location is never stored.',
    image: '/images/findmyrep.png',
    tags: ['React', 'TypeScript', 'MUI', 'Netlify Functions', 'OpenStates'],
    source: 'https://findmyrep-67.netlify.app/',
    visit: 'https://github.com/cstultzwebdev/FindMyRep',
    id: 2,
  },
  {
    title: 'Not Spotify',
    description:
      'This React project uses the Shazam API for a Web App that allows the user to look up top music charts based on location, play music by a given artist.',
    image: '/images/notspotify.png',
    tags: ['React', 'Redux', 'Axios', 'Tailwind', 'Shazam API'],
    source: 'https://notspotifyclone.netlify.app',
    visit: 'https://github.com/Stultz-e/NotSpotify',
    id: 3,
  },
  {
    title: 'Not Youtube',
    description:
      'This project uses the YouTube API to dynamically search for videos based on genre or user. It Uses the React player & Material UI to build a YT clone.',
    image: '/images/ytrework.png',
    tags: ['React', 'Material UI', 'Axios', 'React Player'],
    source: 'https://reactyoutubeproject.netlify.app',
    visit: 'https://github.com/Stultz-e/NotYoutube',
    id: 4,
  },
  {
    title: 'Realtor',
    description:
      'This Web App uses the Bayut API to create an exhaustive list of homes and rental properties with advanced filters based on price and location ',
    image: '/images/realestate.png',
    tags: ['NextJS', 'ChakraUI', 'RapidAPI'],
    source: 'https://realestate-next-stultz-e.vercel.app',
    visit: 'https://github.com/Stultz-e/realestate_next',
    id: 5,
  },
  {
    title: 'Crypto Stats',
    description:
      'This is a React web app that tracks the daily values of crypto on the market. It uses a news feed for all things Crypto.',
    image: '/images/cryptosite.png',
    tags: ['React', 'Redux', 'Ant Design', 'Chart.js'],
    source: 'https://cscryptoapi.netlify.app',
    visit: 'https://github.com/Stultz-e/CryptoNewz',
    id: 6,
  },
  {
    title: 'Mapty',
    description:
      'A simple vanilla Javascript web app that works with the open source leaflet map to add running & cycling workouts.',
    image: '/images/mapty.png',
    tags: ['JS', 'localStorage', 'Leaflet'],
    source: 'https://promisesinpractice.netlify.app/',
    visit: 'https://github.com/Stultz-e/mapty',
    id: 7,
  },
  {
    title: 'Forkify',
    description:
      'A recipe app that allows searching for recipes, bookmarking recipes and adding your own. Built using Javascript specifically using the MVC design pattern',
    image: '/images/forkify-thumb.png',
    tags: ['JS'],
    source: 'https://forkify-cs.netlify.app/',
    visit: 'https://github.com/Stultz-e/forkify-cs',
    id: 8,
  },
];

// start/end are the years you started and left each job.
// Leave out `end` for a job you're still in and it shows "Present".
export const TimeLineData = [
  { start: 2023, end: 2026, text: 'Utah Dept. of Health & Human Services: Design Engineer (most recent)' },
  { start: 2023, end: 2023, text: 'Kincaid Information Technology: Senior Design Engineer' },
  { start: 2020, end: 2022, text: 'Pinnacle Design Lab: Design Engineer' },
  { start: 2019, end: 2020, text: 'Good Work Marketing: Design Engineer' },
  { start: 2017, end: 2019, text: '365 Connect: Design Engineer' },
];
