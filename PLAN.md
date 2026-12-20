# Plan del Portafolio de Evidencias — Christian Urbina

## Objetivo
Construir un portafolio de evidencias estático en **Astro + Tailwind CSS** desplegado gratuitamente en **GitHub Pages** (`https://chrissart.github.io`).

## Posicionamiento
- **Rol principal**: Cybersecurity Developer · Supply Chain Security & Automation
- **Enfoque**: Seguridad en múltiples capas de la cadena de suministro de software (*Software Supply Chain Security*), automatización y uso de **IA como herramienta multiplicadora** (*humano aumentado*).
- **Idiomas**: Español (`ES`) e Inglés (`EN`) con switch accesible.
- **Privacidad**: Sin datos personales sensibles (sin teléfono) y con evidencias estructuradas como fichas técnicas anonimizadas.

## Arquitectura Modular
```text
src/
├── components/
│   ├── ui/          # Microcomponentes (Button, Badge, TabDivider, ThemeToggle, LangToggle)
│   └── sections/    # Componentes compuestos (SuitcaseCover, FloatingControls, EvidenceCard, TimelineItem, CertCard)
├── layouts/         # PortfolioLayout (contenedor tipo maletín con separadores de colores y transición de hojas)
├── content/
│   └── evidences/   # Hojas de evidencia en Markdown (ES / EN)
├── i18n/            # Diccionarios es.ts y en.ts
└── pages/           # Vistas del portafolio
```

## Etapas
- [x] **Etapa 1**: Crear repo `Chrissart.github.io`, inicializar Astro + Tailwind CSS y guardar `PLAN.md`.
- [ ] **Etapa 2**: Configurar modo claro/oscuro, diccionario `ES/EN`, píldora de controles flotante (auto-retraíble al scrollear) y microcomponentes en `src/components/ui/`.
- [ ] **Etapa 3**: Construir `PortfolioLayout` (portada del maletín, separadores de colores, animación de hojas) y secciones (*Perfil*, *Experiencia*, *Certificaciones*, *Contacto*).
- [ ] **Etapa 4**: Crear 3 plantillas de evidencias en `src/content/evidences/`, configurar GitHub Actions para GitHub Pages y desplegar.
