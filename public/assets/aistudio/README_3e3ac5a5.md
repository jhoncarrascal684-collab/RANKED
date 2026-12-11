# RANKED — Tienda de recargas Free Fire

Tienda virtual profesional para la venta de diamantes de Free Fire. Pedidos preparados por WhatsApp con confirmación manual; sin pagos simulados ni recargas automáticas.

> Nota: el proyecto se creó en una carpeta independiente para no sobrescribir el prototipo ORBIA que ya existía en la raíz del workspace.

## Tecnologías

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Lucide Icons
- Asistente flotante con avatar de imagen (`RankedAssistant`)
- Fontsource Oxanium / Manrope (tipografías autoalojadas)
- Vitest

## Ejecutar

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualizar el build |
| `npm run test` | Verificar precios, mensaje y validaciones |
| `npm run lint` | Linter |

## Configuración pendiente

Los únicos datos que faltan son los reales de cobro. Los espacios ya están preparados en la sección **Métodos de pago**:

- PayPal
- Nequi

No se inventaron cuentas, números ni enlaces de pago. Al confirmar el pedido por WhatsApp se coordina la información real.

## Precio de la promoción

El brief contenía dos cifras para la promoción de 6.000 diamantes: `$150.000 COP` en la descripción de la sección y `$140.000 COP` en la verificación final. Se implementó inicialmente `$140.000 COP` y, por confirmación posterior del usuario, se cambió a **$150.000 COP**. El valor está centralizado en `src/data/store.ts` (`promotion.price`); el catálogo, el hero, el asistente, el checkout y el mensaje de WhatsApp lo leen de ahí.

## WhatsApp

Número: `3017721148`

Enlace base: `https://wa.me/573017721148`

El mensaje se genera con nombre/apodo, ID de jugador, paquete, precio y total. La plantilla está en `src/lib/whatsapp.ts`.

## Asistente flotante

El antiguo guía 3D “Ranko” fue reemplazado por `src/components/RankedAssistant.tsx`: un widget con avatar de imagen (`public/images/ranked-avatar.png`), burbuja de bienvenida y chat con tres accesos —comprar diamantes, guía de compra y WhatsApp— más la promoción vigente tomada de `src/data/store.ts`.

Se carga de forma diferida, responde a `Escape`, devuelve el foco al avatar al cerrarse y respeta `prefers-reduced-motion`. El botón de WhatsApp quedó a la izquierda para no superponerse con el asistente.

## Logo

El logotipo SVG anterior (`Logo.tsx`) fue reemplazado por `src/components/RankedLogo.tsx`, que usa `public/images/ranked-logo.png` con el glow rojo propio de la marca. Está presente en el header y el footer. El archivo original adjunto pesaba 3,4 MB; se optimizó a 600×548 px (~708 KB) conservando transparencia. El componente acepta `width` y un `onClick` opcional (en ese caso se vuelve enfocable y responde a `Enter`/`Espacio`).

## Hero

El hero SVG anterior fue reemplazado por `src/components/RankedHero.tsx` y `src/components/RankedHero.css`. Usa un fondo propio (`public/images/ranked-hero.png`, degradado oscuro con glow rojo) y el personaje recortado del arte adjunto (`public/images/ranked-character.png`, con transparencia). La captura adjunta no se usó de fondo porque contiene interfaz y texto incrustados.

El texto, las features, los botones y la tarjeta de promoción se mantienen, pero los importables vienen de `src/data/store.ts`: la tarjeta muestra `6.000 DIAMANTES` y `$150.000 COP` leyendo `promotion`. El botón principal abre el checkout; el secundario usa el WhatsApp base. Se respeta `prefers-reduced-motion` y las clases están prefijadas con `ranked-` para evitar colisiones.

## SEO y despliegue

- Metaetiquetas y Open Graph configuradas en `index.html`.
- Imagen de portada: `public/og-cover.png`.
- Favicon: `public/favicon.svg`.
- Antes de publicar, reemplaza el `og:image` relativo por la URL absoluta definitiva y agrega la URL canónica del dominio final.

## Aviso legal

RANKED es un servicio independiente y no representa oficialmente a Garena. Free Fire y Garena son marcas de sus respectivos propietarios.
