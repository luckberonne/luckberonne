import { translations } from '../translations';

import CombiGoImg from '../assets/images/CombiGo.png?w=800&quality=75&format=jpeg';
import CombiGoImgWebp from '../assets/images/CombiGo.png?w=800&quality=75&format=webp';
import GentoPassImg from '../assets/images/GentoPass.png?w=800&quality=75&format=jpeg';
import GentoPassImgWebp from '../assets/images/GentoPass.png?w=800&quality=75&format=webp';
import KytameImg from '../assets/images/Kytame.png?w=800&quality=75&format=jpeg';
import KytameImgWebp from '../assets/images/Kytame.png?w=800&quality=75&format=webp';
import NamurImg from '../assets/images/Namur.png?w=800&quality=75&format=jpeg';
import NamurImgWebp from '../assets/images/Namur.png?w=800&quality=75&format=webp';
import TaeGukImg from '../assets/images/TaeGuk.png?w=800&quality=75&format=jpeg';
import TaeGukImgWebp from '../assets/images/TaeGuk.png?w=800&quality=75&format=webp';
import ReciClickImg from '../assets/images/ReciClick.png?w=800&quality=75&format=jpeg';
import ReciClickImgWebp from '../assets/images/ReciClick.png?w=800&quality=75&format=webp';
import KaizenCodeImg from '../assets/images/KaizenCode.png?w=800&quality=75&format=jpeg';
import KaizenCodeImgWebp from '../assets/images/KaizenCode.png?w=800&quality=75&format=webp';
import ControlARImg from '../assets/images/ControlAR.jpg?w=800&quality=75&format=jpeg';
import ControlARImgWebp from '../assets/images/ControlAR.jpg?w=800&quality=75&format=webp';
import CasaMinkaImg from '../assets/images/CasaMinka.png?w=800&quality=75&format=jpeg';
import CasaMinkaImgWebp from '../assets/images/CasaMinka.png?w=800&quality=75&format=webp';
import TotalNewsImg from '../assets/images/TotalNews.png?w=800&quality=75&format=jpeg';
import TotalNewsImgWebp from '../assets/images/TotalNews.png?w=800&quality=75&format=webp';
import DolarHoyImg from '../assets/images/DolarHoy.png?w=800&quality=75&format=jpeg';
import DolarHoyImgWebp from '../assets/images/DolarHoy.png?w=800&quality=75&format=webp';
import FactulabsImg from '../assets/images/Factulabs.png?w=800&quality=75&format=jpeg';
import FactulabsImgWebp from '../assets/images/Factulabs.png?w=800&quality=75&format=webp';
import CodeImg from '../assets/images/Code.png?w=800&quality=75&format=jpeg';
import CodeImgWebp from '../assets/images/Code.png?w=800&quality=75&format=webp';
import EventaImg from '../assets/images/Eventa.png?w=800&quality=75&format=jpeg';
import EventaImgWebp from '../assets/images/Eventa.png?w=800&quality=75&format=webp';
import CVImg from '../assets/images/cv.png?w=800&quality=75&format=jpeg';
import CVImgWebp from '../assets/images/cv.png?w=800&quality=75&format=webp';
import DuckHuntImg from '../assets/images/DuckHunt.png?w=800&quality=75&format=jpeg';
import DuckHuntImgWebp from '../assets/images/DuckHunt.png?w=800&quality=75&format=webp';
import ClippoImg from '../assets/images/Clippo.png?w=800&quality=75&format=jpeg';
import ClippoImgWebp from '../assets/images/Clippo.png?w=800&quality=75&format=webp';
import SoulTravelImg from '../assets/images/SoulTravel.png?w=800&quality=75&format=jpeg';
import SoulTravelImgWebp from '../assets/images/SoulTravel.png?w=800&quality=75&format=webp';
import RadarNormativoImg from '../assets/images/RadarNormativo.png?w=800&quality=75&format=jpeg';
import RadarNormativoImgWebp from '../assets/images/RadarNormativo.png?w=800&quality=75&format=webp';
import HistoricMDImg from '../assets/images/HistoricMD.png?w=800&quality=75&format=jpeg';
import HistoricMDImgWebp from '../assets/images/HistoricMD.png?w=800&quality=75&format=webp';
import HubScrumImg from '../assets/images/HubScrum.png?w=800&quality=75&format=jpeg';
import HubScrumImgWebp from '../assets/images/HubScrum.png?w=800&quality=75&format=webp';
import RewriteItInRustImg from '../assets/images/RewriteItInRust.png?w=800&quality=75&format=jpeg';
import RewriteItInRustImgWebp from '../assets/images/RewriteItInRust.png?w=800&quality=75&format=webp';

type Translation = (typeof translations)['en'];

export type ProjectCategory = 'web' | 'ai' | 'linux' | 'dotnet' | 'other';

export type Project = {
  title: string;
  description: string;
  image: string;
  imageWebp?: string;
  demoUrl?: string;
  githubUrl?: string;
  technologies: string[];
  category: ProjectCategory;
  featured?: boolean;
  unmaintained?: boolean;
};

export const defaultImageUrl =
  'https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=800';

/** Single source of truth for project data — used by the Projects section and the CLI. */
export function getProjects(t: Translation): Project[] {
  return [
    {
      title: 'rewrite-it-in-rust',
      category: 'ai',
      featured: true,
      description:
        t.projectsData[35]?.description ||
        'Skills para agentes de código, plugin de Claude Code y CLI (cargo riir) para migrar un código a Rust de a poco: analiza si conviene, planifica por etapas, busca los crates equivalentes y prueba que el programa nuevo se comporta igual que el viejo. Incluye un servidor MCP.',
      image: RewriteItInRustImg,
      imageWebp: RewriteItInRustImgWebp,
      demoUrl: 'https://luckberonne.github.io/rewrite-it-in-rust/',
      githubUrl: 'https://github.com/luckberonne/rewrite-it-in-rust',
      technologies: ['Rust', 'MCP', 'Agent Skills', 'Claude Code'],
    },
    {
      title: 'observe-llm',
      category: 'ai',
      description:
        t.projectsData[26]?.description ||
        'Sistema de observabilidad para agentes LLM en producción: bucle de auto-corrección con LangGraph, trazado con Langfuse (self-hosted, persistencia local). Stack: LangGraph + Langfuse + FastAPI + Docker.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/observe-llm',
      technologies: ['Python', 'LangGraph', 'Langfuse', 'FastAPI', 'Docker'],
    },
    {
      title: 'HubScrum',
      category: 'web',
      featured: true,
      description:
        t.projectsData[25]?.description ||
        'Hub de herramientas instantáneas para equipos ágiles, sin registro ni correo: Planning Poker, Ruleta de Nombres, Encuesta en Vivo, Tablero de Retro, Temporizador de Daily y Generador de Equipos.',
      image: HubScrumImg,
      imageWebp: HubScrumImgWebp,
      demoUrl: 'https://hubscrum.lucera.dedyn.io/',
      technologies: ['TypeScript', 'React', 'WebSockets', 'Realtime'],
    },
    {
      title: 'HistoricMD',
      category: 'other',
      description:
        t.projectsData[23]?.description ||
        'Extensión de VS Code para ver el historial de cambios de un archivo Markdown o otras extensiones sin usar la terminal, con soporte para Git.',
      image: HistoricMDImg,
      imageWebp: HistoricMDImgWebp,
      demoUrl: 'https://marketplace.visualstudio.com/items?itemName=luckberonne.historicmd',
      githubUrl: 'https://github.com/luckberonne/HistoricMD',
      technologies: ['TypeScript', 'VSCode Extension'],
    },
    {
      title: 'Radar Normativo — Comercio exterior',
      category: 'web',
      featured: true,
      description:
        t.projectsData[16]?.description ||
        'Plataforma para consultar y seguir cambios normativos en comercio exterior, con una experiencia clara y visual para investigadores y profesionales.',
      image: RadarNormativoImg,
      imageWebp: RadarNormativoImgWebp,
      demoUrl: 'https://rnormativo.com.ar/',      
      githubUrl: 'https://github.com/luckberonne/RadarNormativo',
      technologies: ['C#', 'TypeScript', 'CSS', 'HTML', 'Docker', 'Shell', 'PowerShell', 'PostgreSQL'],
    },
    {
      title: 'RuleEngineCLI',
      category: 'dotnet',
      description:
        t.projectsData[17]?.description ||
        'Aplicación de consola profesional diseñada para validar datos de entrada contra un conjunto de reglas de negocio configurables. Implementa Clean Architecture y Domain-Driven Design (DDD), permitiendo cambiar reglas sin modificar el código fuente.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/RuleEngineCLI',
      technologies: ['.NET', 'C#', 'CLI', 'DDD', 'Clean Architecture', 'Rules Engine'],
    },
    {
      title: 'Code Carrusel',
      category: 'web',
      description:
        t.projectsData[24]?.description ||
        'Generador de imágenes profesionales. Diseña slides con código resaltado, branding y exportación en alta resolución listo para LinkedIn.',
      image: CodeImg,
      imageWebp: CodeImgWebp,
      demoUrl: 'https://code-carrusel.vercel.app/',
      githubUrl: '',
      technologies: ['Next.js', 'Vercel', 'Tailwind CSS', 'Exportación HD', 'Branding', 'Slides'],
    },
    {
      title: 'Editor de CV — Lucas Beronne',
      category: 'web',
      description:
        t.projectsData[18]?.description ||
        'Editor de currículum interactivo para crear, personalizar y exportar CVs profesionales con una experiencia moderna y clara.',
      image: CVImg,
      imageWebp: CVImgWebp,
      demoUrl: 'https://cv.lucera.dedyn.io/',
      githubUrl: 'https://github.com/luckberonne/proyecto-cv',
      technologies: ['HTML', 'Python', 'Flask'],
    },
    {
      title: 'DuckHunt',
      category: 'other',
      description:
        t.projectsData[19]?.description ||
        'Duck Hunt casero: el juego se ve en el televisor (una página web) y disparás con la mano usando la cámara de tu celular. Se puede jugar de a uno o de a dos, y para dos hay dos formas: cada uno con su celu (a la vez) o un solo celu que se van pasando por turnos.',
      image: DuckHuntImg,
      imageWebp: DuckHuntImgWebp,
      githubUrl: 'https://github.com/luckberonne/DuckHunt',
      technologies: ['JavaScript', 'Python', 'HTML', 'CSS'],
    },
    {
      title: 'Clippo',
      category: 'web',
      description:
        t.projectsData[20]?.description ||
        'Mascota virtual inteligente para el escritorio de Windows. Una criaturita pixel-art que camina por los bordes de tus pantallas, recuerda lo que le digas, organiza tus tareas y jamás te interrumpe.',
      image: ClippoImg,
      imageWebp: ClippoImgWebp,
      githubUrl: 'https://github.com/luckberonne/Clippo',
      technologies: ['TypeScript', 'React', 'Clipboard', 'Productividad', 'UI'],
    },
    {
      title: 'Eventa — Organizá mejor. Crecé más.',
      category: 'web',
      description:
        t.projectsData[21]?.description ||
        'Plataforma para gestionar eventos, ventas, invitados y logística desde un mismo lugar, con una experiencia clara y profesional.',
      image: EventaImg,
      imageWebp: EventaImgWebp,
      demoUrl: 'https://app.eventa.com.ar/',
      technologies: ['TypeScript', 'HTML', 'CSS', 'PLpgSQL', 'JavaScript', 'Shell', 'Docker'],
    },
    {
      title: 'Soul Travel',
      category: 'web',
      description:
        t.projectsData[22]?.description ||
        'Agencia de viajes y turismo en Paraguay, enfocada en experiencias de viaje, turismo local e internacional y soluciones para recorrer el país y el mundo.',
      image: SoulTravelImg,
      imageWebp: SoulTravelImgWebp,
      demoUrl: 'https://soultravel.com.py/',
      technologies: ['Turismo', 'Landing Page', 'UX', 'Vercel'],
    },
    {
      title: 'MCPrompt',
      category: 'ai',
      description:
        t.projectsData[15]?.description ||
        'MCPrompt es un bibliotecario de chatmodes para Copilot que busca e inserta el chatmode más adecuado según el contexto del código.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/MCPrompt',
      technologies: ['.NET', 'C#', 'MCP', 'VSCode', 'AI', 'ChatModes'],
    },
    {
      title: 'Factulabs',
      category: 'dotnet',
      description:
        t.projectsData[14]?.description ||
        'Factulabs es una aplicación de facturación electrónica desarrollada con .NET MAUI, enfocada principalmente en Windows',
      image: FactulabsImg,
      imageWebp: FactulabsImgWebp,
      githubUrl: 'https://github.com/luckberonne/Factulabs_Release',
      technologies: ['.NET MAUI', '.NET 9', 'SQL LITE', 'Windows', 'Android', 'PDF'],
    },
    {
      title: 'Namur',
      category: 'web',
      description: t.projectsData[3]?.description || 'Landing page para una empresa de productos alimenticios de alta calidad.',
      image: NamurImg,
      imageWebp: NamurImgWebp,
      demoUrl: 'https://www.namur.com.py/',
      githubUrl: '',
      technologies: ['Astro js', 'Vercel'],
    },
    {
      title: 'ReciClick',
      category: 'web',
      description: t.projectsData[1]?.description || 'ReciClick te ayuda a identificar residuos y clasificarlos en el contenedor correcto usando una foto.',
      image: ReciClickImg,
      imageWebp: ReciClickImgWebp,
      demoUrl: 'https://reci-click.vercel.app/',
      technologies: ['Next.js', 'Firebase', 'Vercel', 'Gemini API', 'AI'],
      unmaintained: true,
    },
    {
      title: 'Kytame',
      category: 'dotnet',
      description: t.projectsData[2]?.description || 'Sistema de puntuación para torneos de taekwondo en tiempo real.',
      image: KytameImg,
      imageWebp: KytameImgWebp,
      demoUrl: 'https://kytame.azurewebsites.net/',
      githubUrl: 'https://github.com/luckberonne/Kytame',
      technologies: ['Blazor', 'SignalR', '.NET 8', 'Azure'],
    },
    {
      title: 'CombiGo',
      category: 'web',
      description: t.projectsData[0]?.description || 'CombiGo es una aplicación web full-stack diseñada para una empresa de transporte de media distancia.',
      image: CombiGoImg,
      imageWebp: CombiGoImgWebp,
      demoUrl: 'https://combi-go.vercel.app/',
      technologies: ['Next.js', 'Firebase', 'NoSQL', 'Vercel'],
    },
    {
      title: 'GentoPass',
      category: 'dotnet',
      description: t.projectsData[4]?.description || 'Generador de contraseñas seguras con historial de uso.',
      image: GentoPassImg,
      imageWebp: GentoPassImgWebp,
      demoUrl: 'https://gentopass.azurewebsites.net/',
      githubUrl: 'https://github.com/luckberonne/GentoPass',
      technologies: ['.NET', 'Blazor', 'Azure', 'Docker'],
    },
    {
      title: 'KaizenCode',
      category: 'web',
      description: t.projectsData[5]?.description || 'Landing page para una consultora IT con enfoque en SEO y chatbots.',
      image: KaizenCodeImg,
      imageWebp: KaizenCodeImgWebp,
      demoUrl: 'https://www.kaizencode.com.ar/',
      githubUrl: '',
      technologies: ['Vite js', 'Vercel', 'Tailwind CSS', 'TypeScript', 'Chatbot', 'SEO', 'Gemini'],
      unmaintained: true,
    },
    {
      title: 'ControlAR',
      category: 'dotnet',
      description: t.projectsData[6]?.description || 'Sistema de gestión de stock y ventas con soporte multi-tenant.',
      image: ControlARImg,
      imageWebp: ControlARImgWebp,
      demoUrl: 'https://controlar.azurewebsites.net/',
      githubUrl: '',
      technologies: ['.NET', 'Blazor', 'Azure', 'Docker', 'Multi-tenant', 'SQL Server'],
      unmaintained: true,
    },
    {
      title: 'Tae Guk',
      category: 'web',
      description: t.projectsData[7]?.description || 'Página web para una escuela de taekwondo.',
      image: TaeGukImg,
      imageWebp: TaeGukImgWebp,
      demoUrl: 'https://taeguk.vercel.app/',
      githubUrl: 'https://github.com/luckberonne/TaeGuk',
      technologies: ['Astro js', 'Vercel'],
    },
    {
      title: 'GenReadme',
      category: 'ai',
      description: t.projectsData[8]?.description || 'Herramienta para generar archivos README.md automáticamente con IA.',
      image: defaultImageUrl,
      demoUrl: '',
      githubUrl: 'https://github.com/luckberonne/genreadme',
      technologies: ['TypeScript', 'Gemini API', 'VSCODE Extension', 'Node.js'],
    },
    {
      title: 'Generador de modelos SP',
      category: 'dotnet',
      description: t.projectsData[9]?.description || 'Generador de modelos para proyectos .NET a partir de stored procedures.',
      image: defaultImageUrl,
      demoUrl: '',
      githubUrl: 'https://github.com/luckberonne/GeneradorModelosAPI',
      technologies: ['.NET', 'API REST', 'Swagger'],
    },
    {
      title: 'DolarHoy',
      category: 'web',
      description: t.projectsData[10]?.description || 'Aplicación para consultar el valor del dólar en tiempo real.',
      image: DolarHoyImg,
      imageWebp: DolarHoyImgWebp,
      demoUrl: 'https://dolar-hoy-labs.vercel.app/',
      githubUrl: '',
      technologies: ['Vite js', 'Vercel', 'API REST'],
    },
    {
      title: 'Casa Minka',
      category: 'web',
      description: t.projectsData[11]?.description || 'Museo virtual de cultura japonesa con contenido interactivo.',
      image: CasaMinkaImg,
      imageWebp: CasaMinkaImgWebp,
      demoUrl: 'https://casaminka.vercel.app/',
      githubUrl: '',
      technologies: ['Next.js', 'PostgreSQL', 'Vercel'],
    },
    {
      title: 'TotalNews',
      category: 'web',
      description: t.projectsData[12]?.description || 'Generador de noticias ficticias utilizando inteligencia artificial.',
      image: TotalNewsImg,
      imageWebp: TotalNewsImgWebp,
      demoUrl: 'https://totalnews.vercel.app/',
      githubUrl: 'https://github.com/luckberonne/totalnews',
      technologies: ['Next.js', 'PostgreSQL', 'Gemini API', 'Vercel'],
      unmaintained: true,
    },
    {
      title: 'CapitanKrik',
      category: 'dotnet',
      description: t.projectsData[13]?.description || 'Automatización de tareas de testing para manejo de archivos FTP.',
      image: defaultImageUrl,
      demoUrl: '',
      githubUrl: 'https://github.com/luckberonne/CapitanKrik',
      technologies: ['.NET', 'WPF', 'Windows app', 'Firebase', 'SQL Server'],
    },
    {
      title: 'conductor',
      category: 'ai',
      description:
        t.projectsData[27]?.description ||
        'Orquestador de agentes locales (Claude Code / OpenCode) controlado desde Telegram.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/conductor',
      technologies: ['Python', 'Telegram', 'Claude Code', 'OpenCode'],
    },
    {
      title: 'kde-plasma-widgets',
      category: 'linux',
      description:
        t.projectsData[28]?.description ||
        'Reloj panorámico y monitor del sistema para KDE Plasma 6.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/kde-plasma-widgets',
      technologies: ['QML', 'KDE Plasma 6', 'Plasmoid'],
    },
    {
      title: 'fondo-animado',
      category: 'linux',
      description:
        t.projectsData[29]?.description ||
        'Fondos de escritorio animados para KDE Plasma 6: video, imágenes, escenas con shaders y fondos web con la API de Wallpaper Engine.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/fondo-animado',
      technologies: ['QML', 'KDE Plasma 6', 'Shaders', 'Wallpaper Engine'],
    },
    {
      title: 'giftkeeper',
      category: 'ai',
      description:
        t.projectsData[30]?.description ||
        'Servidor MCP para Alexa+ que recuerda a quiénes les regalás y evita repetir un regalo.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/giftkeeper',
      technologies: ['TypeScript', 'MCP', 'Alexa+'],
    },
    {
      title: 'mini-jev',
      category: 'other',
      description:
        t.projectsData[31]?.description ||
        'Clasificador de comandos de shell de una sola pasada (solo lectura / reversible / destructivo).',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/mini-jev',
      technologies: ['Python', 'CLI', 'Seguridad'],
    },
    {
      title: 'learning-accelerator',
      category: 'ai',
      description:
        t.projectsData[32]?.description ||
        'Acelerador de aprendizaje autónomo 100% local con LangGraph, Langfuse, Ollama, MCP, A2A y DeepEval.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/learning-accelerator',
      technologies: ['Python', 'LangGraph', 'Langfuse', 'Ollama', 'MCP', 'A2A', 'DeepEval'],
    },
    {
      title: 'Makeos',
      category: 'dotnet',
      description:
        t.projectsData[33]?.description ||
        'Servicio web en ASP.NET Core que extrae el texto de archivos PDF con la posición de cada palabra y lo devuelve en JSON.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/Makeos',
      technologies: ['C#', 'ASP.NET Core', 'PDF', 'JSON'],
    },
    {
      title: 'NotiPrice_Worker',
      category: 'dotnet',
      description:
        t.projectsData[34]?.description ||
        'Worker que monitorea precios y procesa notificaciones y alertas de cambios de forma automática.',
      image: defaultImageUrl,
      githubUrl: 'https://github.com/luckberonne/NotiPrice_Worker',
      technologies: ['C#', '.NET', 'Worker'],
    },
  ];
}
