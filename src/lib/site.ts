// Site-wide settings and the content of Home and About that is not in the CMS yet.
// To change a line, edit the text between the quotes and save.

export const EMAIL = 'ghoniyyumaulidi@gmail.com';
// Put your resume PDF in /public as resume.pdf
export const RESUME_URL = '/Ghoniyyu-Maulidi-Resume.pdf';
export const LINKEDIN = 'https://www.linkedin.com/in/ghoniyyu-maulidi-430644100/';
export const INSTAGRAM = 'https://www.instagram.com/ghoniyyumaulidi/';
export const UPWORK = 'https://www.upwork.com/freelancers/~0175f4cf8f669b5e0a';

export const CATEGORIES = ['All', 'Branding', 'Website', 'Apps', 'Dashboard', 'AI Product'];

// Home: "Teams I've worked with". `logo` is a white SVG in /public/logos (leave empty to show the initials).
// c1 and c2 are the brand colours used by the hover gradient (placeholders until the real hex codes arrive).
export const TEAMS: { short: string; name: string; role: string; year: string; logo: string; c1: string; c2: string; c3?: string }[] = [
  { short: 'LL', name: 'Lippo Life', role: 'UI/UX Manager', year: '2022', logo: '/logos/lippolife.svg', c1: '#C81A21', c2: '#E18185' },
  { short: 'LU', name: 'Luws', role: 'Founder', year: '2026', logo: '/logos/luws.svg', c1: '#00963A', c2: '#73C594' },
  { short: 'OD', name: 'Onigiri Design Studio', role: 'Senior Design Manager', year: '2024', logo: '/logos/onigiri.svg', c1: '#185656', c2: '#0A2227' },
  { short: 'KS', name: 'Kitani Studio', role: 'Co-Founder & Design Consultant', year: '2020', logo: '/logos/kitani.svg', c1: '#13CB73', c2: '#8B6FFF' },
  { short: 'M', name: 'Mola', role: 'Section Head UX Designer', year: '2018', logo: '/logos/mola.svg', c1: '#084679', c2: '#33B288' },
  { short: 'Mo', name: 'Moselo', role: 'UI/UX Designer', year: '2017', logo: '/logos/moselo.svg', c1: '#7A3C9F', c2: '#09B293', c3: '#ED292B' },
  { short: 'Ol', name: 'Olride', role: 'Digital Designer', year: '2016', logo: '/logos/olride.svg', c1: '#FD7612', c2: '#F6B618' },
  { short: 'Fb', name: 'Flipbox', role: 'Graphic Designer Intern', year: '2015', logo: '/logos/flipbox.svg', c1: '#2243CE', c2: '#8598E4' },
];

// Home: How I Work
export const HOW_I_WORK = [
  { art: 'pixels', title: 'Design Sensibility', body: 'Good visual taste and a keen eye for detail, with the ability to spot opportunities and provide insights that elevate overall design quality.' },
  { art: 'run', title: 'Fast Responsiveness', body: 'Quick to respond, act on feedback, and deliver tasks efficiently while keeping projects on track and moving forward.' },
  { art: 'quarters', title: 'Quick Adaptability', body: "Sharp at reading a team's culture and rhythm, then fitting in and contributing without needing a long warm-up." },
  { art: 'stairs', title: 'Strategic Awareness', body: 'Seeing the wider context of every project, weighing risks and trade-offs so design, product and business move in the same direction.' },
];

// About: "Around the web". `value` counts up from 0; `suffix` sits right after it.
export const PLATFORMS = [
  { short: 'Db', icon: '/social/dribbble.png', name: 'Dribbble', value: 12, suffix: 'K', label: 'followers', url: 'https://dribbble.com/ghoniyyumaulidi', c1: '#EA4C89', c2: '#F7A1C4' },
  { short: 'U8', icon: '/social/ui8.png', name: 'UI8', value: 20, suffix: '+', label: 'products published', url: '', c1: '#7C5CFF', c2: '#4D9BFF' }, // TODO: UI8 profile link
  { short: 'Up', icon: '/social/upwork.png', name: 'Upwork', value: 14, suffix: '', label: 'jobs completed', url: UPWORK, c1: '#14A800', c2: '#9BE15D' },
  { short: 'Me', icon: '/social/medium.png', name: 'Medium', value: 2, suffix: '', label: 'topics written', url: 'https://medium.com/@ghoniyyumaulidi', c1: '#FFFFFF', c2: '#6B6B6B' },
  { short: 'Be', icon: '/social/behance.png', name: 'Behance', value: 1, suffix: '', label: 'badge earned', url: 'https://www.behance.net/ghoniyyu', c1: '#1769FF', c2: '#7FB2FF' },
  { short: 'Cl', icon: '/social/claude.png', name: 'Claude', value: 3, suffix: '', label: 'products built with AI', url: '', c1: '#D97757', c2: '#F0B49A' },
];

// About: the two moving rows of client brands. Add `logo` (white SVG in /public/logos) to show a logo instead of the name.
export const CLIENT_LABEL = '50+ projects delivered';
const CLIENTS = [
  ['Japfa', '/clients/frame-26.png'], ['Paywatch', '/clients/frame-27.png'], ['Guide', '/clients/frame-28-1.png'], ['The Edits', '/clients/frame-28.png'],
  ['Four Star by Trans Hotel', '/clients/frame-29.png'], ['Pertamina', '/clients/frame-30.png'], ['Seen', '/clients/frame-31-1.png'], ['Mushmore', '/clients/frame-31.png'],
].map(([name, logo]) => ({ name, logo }));
export const CLIENTS_ROW_1 = CLIENTS.slice(0, 4);
export const CLIENTS_ROW_2 = CLIENTS.slice(4);

// About: Things I Love. Words wrapped in *stars* show in white.
export const LOVE_TEXT = [
  "I'm currently enjoying the remote design lifestyle, which gives me more time for *cooking*, *parenting*, and everyday moments at home. Lately, I've been spending a lot of time exploring *Claude* and its tools, experimenting with AI, and discovering new things I can create with it. Meeting *friends* from time to time is also a nice way to recharge.",
  "I've been playing *Dota* since 2006, mostly as an Offlaner, with *Pudge* as my favorite pick. On mobile, *Pokémon* is my go-to game, especially PvP battles and experimenting with IV/EV builds. *Togekiss* is my favorite Pokémon.",
  "As a longtime *Chelsea* fan, I still enjoy rewatching matches from the 2010–2012 era, especially their first Champions League win and the days of *Eden Hazard*. I'm not naturally sporty, but recently started going to the *gym* and learning *tennis*. And at 31, I've finally decided to start watching *One Piece* from episode one.",
];
// Collage pieces: PNG cut-outs in /public/love. left/top/width/height are % of the collage box, r is rotation.
// left/top/width are % of the collage box; height follows the file's own ratio. r is rotation.
// cut: transparent cut-out (no frame). video: looping clip with a still poster.
export const LOVE_PIECES: { label: string; src: string; poster?: string; ratio: number; left: number; top: number; width: number; r: number; cut?: boolean; video?: boolean; z?: number }[] = [
  { label: 'Cooking with my kid', src: '/love/grill.mp4', poster: '/love/grill.jpg', video: true, ratio: 480 / 854, left: 35, top: 1, width: 25, r: -2 },
  { label: 'Tennis', src: '/love/tennis.webp', ratio: 3 / 4, left: 67, top: 3, width: 24, r: 3 },
  { label: 'Togekiss', src: '/love/togekiss.webp', ratio: 600 / 483, left: 0, top: 9, width: 32, r: -4, cut: true },
  { label: 'Pudge, Dota 2', src: '/love/pudge.mp4', poster: '/love/pudge.jpg', video: true, ratio: 480 / 890, left: 9, top: 44, width: 22, r: -4 },
  { label: 'Dota', src: '/love/dota.webp', ratio: 1, left: 25, top: 40, width: 12, r: 8, cut: true, z: 3 },
  { label: 'Friends', src: '/love/friends.webp', ratio: 3 / 4, left: 36, top: 42, width: 25, r: 4, z: 2 },
  { label: 'Hydroponic veggies', src: '/love/cooking.webp', ratio: 4 / 5, left: 64, top: 35, width: 23, r: -3 },
  { label: 'Claude', src: '/love/claude.webp', ratio: 1, left: 88, top: 31, width: 11, r: 10, cut: true, z: 3 },
  { label: 'One Piece', src: '/love/onepiece.webp', ratio: 520 / 715, left: 37, top: 74, width: 20, r: -5, cut: true },
  { label: 'Eden Hazard', src: '/love/hazard.webp', ratio: 620 / 696, left: 63, top: 68, width: 27, r: 3, cut: true },
  { label: 'Chelsea FC', src: '/love/chelsea.webp', ratio: 1, left: 83, top: 61, width: 16, r: 8, cut: true, z: 4 },
  { label: 'Figma', src: '/love/figma.svg', ratio: 2 / 3, left: 29, top: 80, width: 7, r: -10, cut: true, z: 3 },
];

// About: Kind Words. Paste real reviews only.
export const TESTIMONIALS = [
  { quote: "Working with Ghony was great from start to finish. He delivered exceptional quality within the agreed timeline, knew when to follow instructions precisely and when to push back with better solutions, and communicated proactively throughout. I'd hire him again right away. Highly recommended!", name: 'Alan Mac', role: 'Branding Asset Production · Upwork', photo: '/about/t-alan.webp' },
  { quote: "Thank you so much for your support and excellent work on this project. It's been a pleasure collaborating with you.", name: 'Steven Penafort', role: 'Director, First Ambulance', photo: '/about/t-steven.webp' },
  { quote: "It's my pleasure to recommend Kitani Studio. Out of several competing entries for our company website, they stood out not only by winning the contest, but by submitting two outstanding concepts that showed creativity, strategic thinking, and a deep understanding of user experience and branding.", name: 'Wassim Sami', role: 'Chairman & CEO, Farhoud Ventures', photo: '/about/t-wassim.webp' },
  { quote: "I had a wonderful time working with Ghoni and Endra on mocking up my website. From defining the concept and setting the direction to our weekly fine-tuning, it never felt like working with an agency. A perfect go-to for solo founders and budding startup teams.", name: 'Neil Cheong', role: 'COO, Guide', photo: '/about/t-neil.webp' },
  { quote: "I really enjoy working with Muhamad. His design skills are top notch, and he is great about communicating progress and delivering on time. I would highly recommend working with him.", name: 'John Oerter', role: 'CTO, Experience Dance', photo: '/about/t-john.webp' },
  { quote: "Ghoni was a pleasure to work with. He is responsive and accountable throughout the project, and has the skillsets to back it up. I'm very happy with his work, and will 100% engage him for future projects.", name: 'Georgina Pang', role: 'CEO, Glyde Studio', photo: '/about/t-georgina.webp' },
];

// About: Where I've Been
export const EXPERIENCE = [
  ['Luws', 'Founder', '2026'],
  ['Onigiri Design Studio', 'Senior Design Manager', '2024'],
  ['Lippo Life', 'UI/UX Manager', '2022'],
  ['Kitani Studio', 'Co-Founder & Design Consultant', '2020'],
  ['Riliv', 'UX Designer, Part Time', '2020'],
  ['Mola', 'Section Head UX Designer', '2018'],
  ['Moselo', 'UI/UX Designer', '2017'],
  ['Olride', 'Digital Designer', '2016'],
  ['Flipbox', 'Graphic Designer Intern', '2015'],
];
export const EDUCATION = [
  ['Universitas Trisakti', "Bachelor's Degree, Visual Communication Design", '2017'],
  ['Universitas Brawijaya', 'Diploma, Visual Communication Design', '2013'],
];
export const RECOGNITION = [
  ['INSPACE', 'UI/UX Judge', '2026'],
  ['harisenin.com', 'UI/UX & Product Bootcamp Judge', '2024'],
];

// About hero media: put files in /public/about and fill the names in.
export const ABOUT_MEDIA = { portrait: '/about/portrait.webp', meetVideo: '/about/meet.mp4', meetPoster: '/about/meet.jpg', zoom: '/about/zoom.webp' };
