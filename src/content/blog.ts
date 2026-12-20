export const topics=[
  ['Analytics','Analytics','▥'],
  ['Inteligencia artificial','Artificial intelligence','✳'],
  ['Estrategia de datos','Data strategy','▦'],
  ['Visualización de datos','Data visualization','◉'],
  ['Aprendizaje y formación','Learning and training','⌁'],
  ['Datos y negocio','Data and business','↗'],
];

// Add published posts here with localized titles, URLs and ISO dates.
export type BlogPost = { title: Record<'es'|'en',string>; href: Record<'es'|'en',string>; date: string; symbol: string };
export const posts: BlogPost[] = [];
export const latestPosts = () => [...posts].sort((a,b)=>b.date.localeCompare(a.date));
