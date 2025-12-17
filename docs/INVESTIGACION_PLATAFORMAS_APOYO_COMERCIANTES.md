# Investigación de plataformas y casos similares

Objetivo: identificar referencias de plataformas que movilizan apoyo ciudadano o articulan denuncias para problemas locales (comercio, espacio público, servicios) que sirvan de inspiración para la página/app de ASOTINTAL.

## Referentes en Colombia

- Gobierno Abierto Bogotá (participacion.gobiernoabiertobogota.gov.co): portal oficial de participación y presupuestos participativos; permite postular ideas y votar proyectos comunitarios (fuente: OGP CO0089 y portal de participación).
- Bogotá Abierta / Portal Bogotá Participa: vitrinas de ideación ciudadana; usados para propuestas barriales y foros (fuente: SDP y Secretaría General PDFs).
- Estándar Open311 en iniciativas locales: guías de datos abiertos de Bogotá y manuales de gobierno abierto destacan Open311 para integrar reportes ciudadanos con entidades (fuente: guías de estandarización y manuales open government).
- Plataformas de peticiones públicas: Change.org y Avaaz tienen campañas sobre comercio informal y espacio público en Colombia; útiles para medir firmas y narrativas.

## Referentes internacionales

- FixMyStreet (mysociety.org) y derivados (Zuri Wie Neu en Zúrich, Jarokelo.hu en Hungría): software libre para reportar problemas urbanos georreferenciados; envía el reporte directo a la autoridad competente.
- Decide Madrid: plataforma de participación ciudadana que permite propuestas, debates y votación; requiere umbral de apoyos (~1% del censo) para elevar propuestas al ayuntamiento.
- Open311 (open311.org): estándar de API usado por ciudades (Sacramento, Montevideo, Bogotá) para canalizar reportes y dar trazabilidad pública.
- Plataformas de peticiones/adhesión: Change.org, Avaaz (global) para campañas y recolección de firmas; Gofundme/Donadora para recaudo solidario de negocios locales.
- Directorios “compra local” y apps de barrio (Nextdoor, Neighborly, Yelp Local Campaigns): conectan vecinos con comercios, permiten reseñas y alertas hiperlocales.

## Patrones útiles para la solución

- Recolección de apoyos con umbrales: Decide Madrid y Change.org muestran el avance en tiempo real y fijan metas claras de firmas.
- Georreferenciación y trazabilidad: FixMyStreet/Open311 publican mapa, estado del caso y respuestas de la entidad; fortalece transparencia.
- Canales mixtos (web + móvil ligero): versiones PWA para uso en zonas con conectividad limitada.
- Gobernanza y datos: publicar estadísticas (número de apoyos, tiempos de respuesta, entidades contactadas) aumenta confianza y prensa.
- Integración con redes y correo: difundir cada nueva petición o hito en listas de correo y canales sociales para ampliar alcance.

## Recomendaciones iniciales para ASOTINTAL

- Híbrido “petición + reporte”: módulo de firmas para la audiencia pública y módulo de reportes georreferenciados (basado en Open311) para casos de visitas técnicas o reclasificación de usos.
- Página de caso central: problema explicado con evidencia (PDFs ya convertidos), indicadores de apoyo y línea de tiempo de gestiones ante DANE, Superservicios, SDP y Alcaldía.
- Transparencia de estado: tablero simple con estados (enviado, en trámite, respondido) y documentos asociados.
- Accesibilidad y offline ligero: diseño PWA y carga rápida; formulario mínimo (nombre, correo opcional) para sumar apoyos sin fricción.
- Exportar y compartir: botón de descargar dossier en PDF/MD y compartir por WhatsApp/Correo para voceros barriales.
