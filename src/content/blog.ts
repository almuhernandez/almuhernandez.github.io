export const categories = [
 {slug:'datos-ia',title:{es:'Datos, tecnología e IA',en:'Data, technology & AI'},symbol:'✳'},
 {slug:'consultoria-negocio',title:{es:'Datos y negocio',en:'Data & business'},symbol:'◈'},
 {slug:'aprendizaje',title:{es:'Aprender para aplicar',en:'Learning to apply'},symbol:'⌁'},
 {slug:'docencia',title:{es:'Vida consciente',en:'Conscious living'},symbol:'▤'},
 {slug:'emprendimiento',title:{es:'Construir tu camino',en:'Finding your own path'},symbol:'↗'},
 {slug:'libros-ideas',title:{es:'Pensar con criterio',en:'Thinking critically'},symbol:'◉'}
] as const;
export type BlogPost = { title: Record<'es'|'en',string>; href: Record<'es'|'en',string>; date: string; symbol: string; category: typeof categories[number]['slug']; featured?: boolean; cover?: string };
export const posts: BlogPost[] = [];
export const latestPosts = () => [...posts].sort((a,b)=>b.date.localeCompare(a.date));
export const featuredPosts = () => latestPosts().filter(p=>p.featured);

// Provisional editorial covers; replace with article-specific artwork before publication.
export const blogMockups = [
{category:'consultoria-negocio',title:{es:'¿Qué merece realmente la pena medir?',en:'What should we really measure?'},cover:'/images/blog-editorial/measure.svg'},
{category:'aprendizaje',title:{es:'Aprender Analytics más allá de las herramientas',en:'Learning analytics beyond the tools'},cover:'/images/blog-editorial/learning.svg'},
{category:'datos-ia',title:{es:'El pensamiento crítico en la era de la IA',en:'The role of critical thinking in the AI era'},cover:'/images/blog-editorial/ai.svg'},
{category:'emprendimiento',title:{es:'Hay muchos caminos para llegar al mismo sitio',en:'Many paths lead to the same destination'},cover:'/images/blog-editorial/customers.svg'},
{category:'libros-ideas',title:{es:'Hacer espacio para la curiosidad',en:'Making room for curiosity'},cover:'/images/blog-editorial/curiosity.svg'},
{category:'docencia',title:{es:'El modelo de los 3 círculos',en:'The three circles model'},cover:'/images/blog-editorial/teaching.svg'}
] as const;
