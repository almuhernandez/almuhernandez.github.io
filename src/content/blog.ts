export const categories = [
 {slug:'libros-ideas',title:{es:'Pensar con criterio',en:'Thinking critically'},symbol:'◉'},
 {slug:'aprendizaje',title:{es:'Aprender para aplicar',en:'Learning to apply'},symbol:'⌁'},
 {slug:'emprendimiento',title:{es:'Construir tu camino',en:'Finding your own path'},symbol:'↗'},
 {slug:'datos-ia',title:{es:'Datos, IA y negocio',en:'Data, AI & Business'},symbol:'✳'},
 {slug:'docencia',title:{es:'Vida consciente',en:'Conscious living'},symbol:'▤'}
] as const;
export type BlogPost = { title: Record<'es'|'en',string>; href: Record<'es'|'en',string>; date: string; symbol: string; category: typeof categories[number]['slug']; featured?: boolean; cover?: string; subtitle?: Partial<Record<'es'|'en',string>> };
export const posts: BlogPost[] = [{"title":{"es":"El modelo de los 3 círculos","en":"El modelo de los 3 círculos"},"subtitle":{"es":"No todo depende de ti, pero tampoco todo está fuera de tu alcance."},"href":{"es":"/es/blog/el-modelo-de-los-3-circulos/","en":"/es/blog/el-modelo-de-los-3-circulos/"},"date":"2026-04-28","symbol":"⌁","category":"aprendizaje","featured":true,"cover":"/images/be-water/el-modelo-de-los-3-circulos/portada-concentrica-v2.svg"}];
export const latestPosts = () => [...posts].sort((a,b)=>b.date.localeCompare(a.date));
export const featuredPosts = () => latestPosts().filter(p=>p.featured);

// Provisional editorial covers; replace with article-specific artwork before publication.
export const blogMockups = [
{category:'datos-ia',title:{es:'¿Qué merece realmente la pena medir?',en:'What should we really measure?'},cover:'/images/blog-editorial/measure.svg'},
{category:'aprendizaje',title:{es:'Aprender Analytics más allá de las herramientas',en:'Learning analytics beyond the tools'},cover:'/images/blog-editorial/learning.svg'},
{category:'datos-ia',title:{es:'El pensamiento crítico en la era de la IA',en:'The role of critical thinking in the AI era'},cover:'/images/blog-editorial/ai.svg'},
{category:'emprendimiento',title:{es:'Hay muchos caminos para llegar al mismo sitio',en:'Many paths lead to the same destination'},cover:'/images/blog-editorial/customers.svg'},
{category:'libros-ideas',title:{es:'Hacer espacio para la curiosidad',en:'Making room for curiosity'},cover:'/images/blog-editorial/curiosity.svg'},
{category:'docencia',title:{es:'Artículo en preparación',en:'Article in preparation'},cover:'/images/blog-editorial/teaching.svg'}
] as const;
