export const site = {
  name: 'AbhiTheNullPointer',
  author: 'Abhinandan Kumar',
  role: 'Full Stack Developer',
  description: 'Abhinandan Kumar (AbhiTheNullPointer) is a full stack developer who builds Android apps, websites and the backends behind them.',
  github: 'https://github.com/AbhiTheNullPointer',
  instagram: 'https://www.instagram.com/abhithenullpointer/',

  // Both stay null until they really exist; everything that uses them is then left out.
  // Google Play works after the first app is published:
  // https://play.google.com/store/apps/developer?id=AbhiTheNullPointer
  googlePlay: null as string | null,
  email: null as string | null,
};

export const nav = [
  { href: '/apps/', label: 'Apps' },
  { href: '/websites/', label: 'Websites' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
];

export const about = {
  lead: "I'm a full stack developer, known online as AbhiTheNullPointer. I build complete products: the Android app, the website and the backend behind them.",
  text: [
    'As a solo developer, I take a project from the first idea to the release: the design, the code and the deployment. That way every part fits together, and I know how each one works.',
    'Some of my work is open source, so anyone can read it and use it. Other projects are closed source.',
    'I also keep learning about cybersecurity and secure app development, because software should be safe as well as useful.',
  ],
};

export const work = [
  {
    icon: 'phone',
    title: 'Android apps',
    text: 'Native apps made in Android Studio, for phones and tablets.',
    skills: ['Java', 'Android'],
  },
  {
    icon: 'globe',
    title: 'Websites',
    text: 'Fast, responsive sites that work on every screen.',
    skills: ['JavaScript', 'React'],
  },
  {
    icon: 'terminal',
    title: 'Backends',
    text: 'APIs and databases that apps and websites rely on.',
    skills: ['Python', 'Flask', 'FastAPI', 'MongoDB', 'Redis'],
  },
  {
    icon: 'code',
    title: 'Systems and tools',
    text: 'The languages and tools under the surface.',
    skills: ['C/C++', 'Docker', 'Linux'],
  },
] as const;

export const nullPointer = {
  text: [
    'In programming, a null pointer is a pointer that does not point to anything yet. In C you can simply write it as 0. It is the starting value, before there is anything to point to.',
    'I started the same way: from null, from zero. Every project I build begins there too, with an empty file and an idea. Then I write the code, and the pointer finally has somewhere to point.',
    'Every Java developer also knows the NullPointerException. For me the name is a reminder to stay curious, check my work and learn from every crash.',
  ],
  // Code and its comment
  code: [
    ['int *abhi = NULL;', '       // start from zero'],
    ['', ''],
    ['while (learning) {', ''],
    ['    abhi = build(idea);', ' // point to something new'],
    ['}', ''],
  ],
};
