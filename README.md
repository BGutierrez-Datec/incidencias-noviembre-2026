# Reporte Interactivo de Incidencias y Degradación de Servicios (Noviembre 2026)

Este repositorio aloja la versión web estática interactiva de la auditoría técnica post-mortem sobre los eventos, incidentes de rendimiento y degradación de servicios ocurridos durante Noviembre de 2026 en la infraestructura cloud de DATEC.

## Alcance de la Auditoría
- **EGX-backend-CORE:** Fuga masiva de memoria en sincronización de catálogo con Lucy Commerce, saturación de LOH y 71 desalojos (Evictions) en GKE.
- **DLABS-EGX-backend-ONE:** Anti-patrón de acoplamiento de Referidos v1 dentro de Sales API, vulnerabilidad Fail-Closed (HTTP 503) en checkout y segregación arquitectónica.
- **DLABS-ONBOARDING-backend-AUTH:** Serialización extrema en KYC biométrico (`HeavyPixels = 24M`), presión de GC por allocations de `FaceBox` y falla en Step-Up PIN.
- **DLABS-APP-mobile-FLUTTER:** Falta de idempotencia en cancelación de pagos QR (retención de saldo), caída de cuadros (<25 FPS) por filtros gráficos dinámicos y tormenta de mutaciones concurrentes al carrito.

## Características Técnicas de la Web
- **100% Autocontenido:** Cero dependencias externas o llamadas a CDNs (fuentes del sistema, SVG inline).
- **Línea de Tiempo Interactiva:** Filtrado dinámico por microservicio y nivel de severidad.
- **Telemetría Cuantitativa:** Contraste antes, durante y después del incidente con eventos de Cloud Logging y métricas de Cloud Monitoring.
- **Anonimización Estricta:** Cumplimiento con la directiva de privacidad eliminando nombres de personas y mapeando autorías a roles de equipo.

## Publicación
Desplegado en **GitHub Pages**: [https://bgutierrez-datec.github.io/incidencias-noviembre-2026/](https://bgutierrez-datec.github.io/incidencias-noviembre-2026/)
