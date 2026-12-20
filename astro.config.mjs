// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Configurado para GitHub Pages con dominio propio: https://fundacionfreinet.org.ar/
export default defineConfig({
  site: 'https://fundacionfreinet.org.ar',
  // Direcciones cortas, fáciles de tipear o dictar. Las de Formación (/cursos, /concursos,
  // /webinarios, /dictados) están en src/pages/[seccion].astro y mantienen la URL corta.
  redirects: {
    '/quienes-somos': '/institucional/#quienes-somos',
    '/autoridades': '/institucional/#autoridades',
    '/alianzas': '/institucional/#alianzas-y-convenios',
    '/consultoria': '/asesoramiento/#servicio-de-consultoria',
    '/conferencias': '/asesoramiento/#conferencias-en-escuelas',
    '/publicaciones': '/editorial/#publicaciones',
    '/autores': '/editorial/#convertite-en-autor',
    '/noticias': '/novedades/#noticias',
    '/calendario': '/novedades/#proximas-convocatorias',
    '/redes': '/novedades/#redes-sociales',
    '/consultas': '/contacto/',
    '/campus': 'https://cursosfreinet.moodlecloud.com',
  },
});
