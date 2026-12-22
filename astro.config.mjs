// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Configurado para GitHub Pages con dominio propio: https://fundacionfreinet.org.ar/
export default defineConfig({
  site: 'https://fundacionfreinet.org.ar',
  // Direcciones cortas, fáciles de tipear o dictar. /formacion se redirige desde src/pages/formacion.astro.
  redirects: {
    '/formacion/cursos': '/cursos/',
    '/dictados': '/cursos/#cursos-ya-dictados',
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
