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

// Provisional editorial covers; replace with article-specific artwork before publication.
export const blogMockups = [
{category:'consultoria-negocio',title:{es:'¿Qué merece realmente la pena medir?',en:'What should we really measure?'},cover:'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=960&q=80'},
{category:'aprendizaje',title:{es:'Aprender Analytics más allá de las herramientas',en:'Learning analytics beyond the tools'},cover:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=960&q=80'},
{category:'datos-ia',title:{es:'El pensamiento crítico en la era de la IA',en:'The role of critical thinking in the AI era'},cover:'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=960&q=80'},
{category:'emprendimiento',title:{es:'Lo que los datos nos cuentan sobre nuestros clientes',en:'What data can tell us about our customers'},cover:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=960&q=80'},
{category:'libros-ideas',title:{es:'Hacer espacio para la curiosidad',en:'Making room for curiosity'},cover:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=960&q=80'},
{category:'docencia',title:{es:'Aprender haciendo: del aula al mundo profesional',en:'Learning by doing: from classroom to workplace'},cover:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=960&q=80'}
] as const;
