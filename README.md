# dairis.space

Sitio web de **Dairis Zambrano**, Orientadora Familiar Integral, Coach de Vida y Facilitadora Gestáltica.

Una sola página con su presentación, servicios (orientación familiar integral, coaching de vida y Gestalt), talleres para organizaciones e instituciones, forma de trabajo y contacto por WhatsApp y correo. Producción: <https://dairis.space/>

## Tecnología

- Angular 21 con SSR y prerenderizado (`@angular/ssr`)
- Traducciones con `@ngx-translate` (español e inglés; el idioma se elige según el navegador)
- Service worker para uso como PWA
- pnpm como gestor de paquetes

## Puesta en marcha

Requisitos: Node.js 22 o superior y pnpm.

```bash
pnpm install
pnpm start
```

El servidor de desarrollo queda en <http://localhost:4200/> y se recarga al guardar cambios.

## Scripts

| Comando | Qué hace |
|---|---|
| `pnpm start` | Servidor de desarrollo |
| `pnpm build` | Compila para producción en `dist/dairis-space/` (navegador, servidor y rutas prerenderizadas) |
| `pnpm serve:ssr:dairis-space` | Sirve la versión compilada con SSR (ejecutar después de `pnpm build`) |
| `pnpm test` | Pruebas unitarias con Karma |

## Estructura

```
src/
├── index.html                  # Metadatos (SEO, Open Graph) y Google Analytics
├── styles.scss                 # Variables globales de color y tipografía
├── app/                        # Módulo raíz, rutas y configuración de idioma
├── pages/
│   ├── main-card/              # Página principal (diseño "Calma")
│   └── foros/                  # Recursos de foros (/foros/:id), datos en forots.ts
└── assets/
    ├── i18n/                   # Textos: es.json y en.json
    ├── images/                 # Fotografías (dai2.webp es la del inicio)
    ├── icons/                  # Favicon e íconos de la PWA
    └── foros/                  # Imágenes y audios de cada foro
```

## Cómo editar contenidos

- **Textos:** todos están en `src/assets/i18n/es.json` y `en.json`. Cada clave debe existir en ambos archivos.
- **Contacto:** el número de WhatsApp y el correo están en `src/pages/main-card/main-card.component.ts`. Los mensajes que se abren ya escritos en WhatsApp son las claves `WA_MSG_PERSONAL` y `WA_MSG_ORG`.
- **Colores y tipografías:** variables en `src/styles.scss` (morado `#7B42A8`, crema `#FAF7F2`, terracota `#C4876A`; Lora para títulos y DM Sans para texto).
- **Foto de la portada:** `src/assets/images/dai2.webp`.
- **Nuevo foro:** agregar una entrada en `src/pages/foros/forots.ts` y sus archivos en `src/assets/foros/`.

## Despliegue

El proyecto está vinculado a Firebase (`.firebaserc`, proyecto `dairis-space`).

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/jyacot/dairis.space)
