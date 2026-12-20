export const categories = [
 {slug:'datos-ia',title:{es:'Datos e IA',en:'Data & AI'},symbol:'✳'},
 {slug:'consultoria-negocio',title:{es:'Consultoría y negocio',en:'Consulting & business'},symbol:'◈'},
 {slug:'aprendizaje',title:{es:'Aprendizaje',en:'Learning'},symbol:'⌁'},
 {slug:'docencia',title:{es:'Docencia',en:'Teaching'},symbol:'▤'},
 {slug:'emprendimiento',title:{es:'Emprendimiento',en:'Entrepreneurship'},symbol:'↗'},
 {slug:'libros-ideas',title:{es:'Libros e ideas',en:'Books & ideas'},symbol:'◉'}
] as const;
export type BlogPost = { title: Record<'es'|'en',string>; href: Record<'es'|'en',string>; date: string; symbol: string; category: typeof categories[number]['slug']; featured?: boolean; cover?: string };
export const posts: BlogPost[] = [];
export const latestPosts = () => [...posts].sort((a,b)=>b.date.localeCompare(a.date));
export const featuredPosts = () => latestPosts().filter(p=>p.featured);
