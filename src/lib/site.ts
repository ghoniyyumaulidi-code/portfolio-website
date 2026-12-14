// Site-wide settings and the content of Home and About that is not in the CMS yet.
// To change a line, edit the text between the quotes and save.

export const EMAIL = 'ghoniyyumaulidi@gmail.com';
// Put your resume PDF in /public as resume.pdf
export const RESUME_URL = '/resume.pdf';
export const LINKEDIN = 'https://www.linkedin.com/in/ghoniyyu-maulidi-430644100/';
export const INSTAGRAM = 'https://www.instagram.com/ghoniyyumaulidi/';
export const UPWORK = 'https://www.upwork.com/freelancers/~0175f4cf8f669b5e0a';

export const CATEGORIES = ['All', 'Branding', 'Website', 'Apps', 'Dashboard', 'AI Product'];

// Home: "Teams I've worked with". `logo` is a white SVG in /public/logos (leave empty to show the initials).
// c1 and c2 are the brand colours used by the hover gradient (placeholders until the real hex codes arrive).
export const TEAMS = [
  { short: 'LU', name: 'Luws', role: 'Founder', year: '2026', logo: '/logos/luws.svg', c1: '#00963A', c2: '#73C594' },
  { short: 'OD', name: 'Onigiri Design Studio', role: 'Senior Design Manager', year: '2024', logo: '/logos/onigiri.svg', c1: '#185656', c2: '#80A2A2' },
  { short: 'LL', name: 'Lippo Life', role: 'UI/UX Manager', year: '2022', logo: '/logos/lippolife.svg', c1: '#C81A21', c2: '#E18185' },
  { short: 'KS', name: 'Kitani Studio', role: 'Co-Founder & Design Consultant', year: '2020', logo: '/logos/kitani.svg', c1: '#13CB73', c2: '#8B6FFF' },
  { short: 'M', name: 'Mola', role: 'Section Head UX Designer', year: '2018', logo: '/logos/mola.svg', c1: '#084679', c2: '#7799B5' },
  { short: 'Mo', name: 'Moselo', role: 'UI/UX Designer', year: '2017', logo: '/logos/moselo.svg', c1: '#7A3C9F', c2: '#B694CA' },
  { short: 'Ol', name: 'Olride', role: 'Digital Designer', year: '2016', logo: '/logos/olride.svg', c1: '#FD7612', c2: '#FDB47D' },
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
  { short: 'Db', name: 'Dribbble', value: 12, suffix: 'K', label: 'followers', url: 'https://dribbble.com/ghoniyyumaulidi', c1: '#EA4C89', c2: '#F7A1C4' },
  { short: 'U8', name: 'UI8', value: 20, suffix: '+', label: 'products published', url: '', c1: '#7C5CFF', c2: '#4D9BFF' }, // TODO: UI8 profile link
  { short: 'Up', name: 'Upwork', value: 14, suffix: '', label: 'jobs completed', url: UPWORK, c1: '#14A800', c2: '#9BE15D' },
  { short: 'Me', name: 'Medium', value: 2, suffix: '', label: 'topics written', url: 'https://medium.com/@ghoniyyumaulidi', c1: '#FFFFFF', c2: '#6B6B6B' },
  { short: 'Be', name: 'Behance', value: 1, suffix: '', label: 'badge earned', url: '', c1: '#1769FF', c2: '#7FB2FF' }, // TODO: Behance profile link
  { short: 'LU', name: 'Luws', value: 3, suffix: '', label: 'products launched', url: 'https://luws.site', c1: '#00963A', c2: '#73C594' },
];

// About: the two moving rows of client brands. Add `logo` (white SVG in /public/logos) to show a logo instead of the name.
export const CLIENT_LABEL = '50+ projects delivered';
export const CLIENTS_ROW_1 = Array.from({ length: 8 }, (_, i) => ({ name: `[Client brand ${i + 1}]`, logo: '' }));
export const CLIENTS_ROW_2 = Array.from({ length: 8 }, (_, i) => ({ name: `[Client brand ${i + 9}]`, logo: '' }));

// About: Things I Love. Words wrapped in *stars* show in white.
export const LOVE_TEXT = [
  '[What you do after work. One or two sentences, with the *key words in white*, e.g. a sport, a creative habit, a show you love.]',
  '[A second line: a ride, a place, a favourite colour.]',
  '[A third line: something people would not guess about you.]',
];
// Collage pieces: PNG cut-outs in /public/love. left/top/width/height are % of the collage box, r is rotation.
export const LOVE_PIECES = [
  { label: 'Portrait photo', src: '', left: 34, top: 4, width: 30, height: 44, r: -2 },
  { label: 'Old photo, PNG', src: '', left: 76, top: 6, width: 28, height: 28, r: 3 },
  { label: 'App icon', src: '', left: 4, top: 22, width: 20, height: 15, r: -8 },
  { label: 'Sticker cut-out, PNG', src: '', left: -8, top: 42, width: 34, height: 30, r: -4 },
  { label: 'Object photo', src: '', left: 36, top: 46, width: 28, height: 22, r: 6 },
  { label: 'Hobby photo', src: '', left: 66, top: 40, width: 28, height: 30, r: -3 },
  { label: 'Desk setup photo', src: '', left: 2, top: 70, width: 36, height: 30, r: -6 },
  { label: 'Ride photo', src: '', left: 40, top: 70, width: 22, height: 26, r: 4 },
  { label: 'Gym photo', src: '', left: 63, top: 72, width: 24, height: 24, r: -2 },
  { label: 'Icon', src: '', left: 86, top: 36, width: 12, height: 11, r: 8 },
];

// About: Kind Words. Paste real reviews only.
export const TESTIMONIALS = Array.from({ length: 6 }, (_, i) => ({
  quote: `[Real client review ${i + 1}. Paste the full text from Upwork or Dribbble; long reviews are fine, the card grows with them.]`,
  name: '[Client Name]',
  role: '[Role, Company] · Upwork',
  photo: '',
}));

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
export const ABOUT_MEDIA = { portrait: '', meetVideo: '', meetPoster: '', zoom: '' };
