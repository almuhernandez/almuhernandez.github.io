import type { Locale } from './i18n';

type NavigationLink={label:string;href:string;variant?:'service'};
type NavigationItem=NavigationLink|{label:string;children:NavigationLink[]};
export const navigation:Record<Locale,NavigationItem[]>={
  es:[{label:'Inicio',href:'/es/'},{label:'Soluciones',href:'/es/servicios/'},{label:'Mi Viaje',href:'/es/sobre-mi/'},{label:'Blog',href:'/es/blog/'},{label:'¿Hablamos?',href:'/es/#hablemos'}],
  en:[{label:'Home',href:'/'},{label:'Solutions',href:'/services/'},{label:'My Journey',href:'/about/'},{label:'Blog',href:'/blog/'},{label:"Shall we talk?",href:'/#hablemos'}],
};

const pairs:[string,string][]=[['/consulting/','/es/consultoria/'],['/training/','/es/formacion/'],['/consulting/case-studies/','/es/consultoria/casos-de-uso/'],['/','/es/'],['/about/','/es/sobre-mi/'],['/experience/','/es/experiencia/'],['/projects/','/es/proyectos/'],['/teaching/','/es/docencia/'],['/contact/','/es/contacto/'],['/services/','/es/servicios/'],['/students/','/es/estudiantes/'],['/resources/','/es/recursos/'],['/blog/','/es/blog/'],['/cv/','/es/cv/']];
export const alternatePath=(path:string,target:Locale)=>{
  const legacyToCanonical:Record<string,string>={'/sobre-mi/':'/es/sobre-mi/','/experiencia/':'/es/experiencia/','/docencia/':'/es/docencia/','/contacto/':'/es/contacto/','/servicios/':'/es/servicios/','/estudiantes/':'/es/estudiantes/'};
  path=path.endsWith('/')?path:path+'/';
  path=legacyToCanonical[path]??path;
  for(const[en,es]of pairs){
    if(path===en||path===es)return target==='en'?en:es;
    if(en==='/projects/'&&(path.startsWith('/projects/')||path.startsWith('/es/proyectos/'))){const slug=path.split('/').filter(Boolean).at(-1);return `${target==='en'?'/projects/':'/es/proyectos/'}${slug}/`;}
  }
  return target==='en'?'/':'/es/';
};
export const sharedUi={es:{navigationLabel:'Navegación principal',legalLabel:'Información legal',legalNotice:'Aviso legal',privacy:'Privacidad',languageLabel:'Idioma',spanishOnly:'Disponible en español'},en:{navigationLabel:'Primary navigation',legalLabel:'Legal information',legalNotice:'Legal notice',privacy:'Privacy',languageLabel:'Language',spanishOnly:'Available in Spanish'}} as const;
