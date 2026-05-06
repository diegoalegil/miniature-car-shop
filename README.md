# Eugenio & Diego — Tienda WooCommerce Premium

> **"No vendemos juguetes."**
> Una boutique online de miniaturas de coches para coleccionistas adultos, construida sobre WordPress, WooCommerce y Elementor con un sistema de diseño oscuro completamente personalizado, 13 módulos JavaScript de interacción y 3 extensiones PHP sobre WooCommerce.

**Tienda en producción →** [live-eugenio-and-diego-shop.pantheonsite.io](https://live-eugenio-and-diego-shop.pantheonsite.io)

[![Vista del tema](wp-content/themes/eugenio-diego/screenshot.png)](https://live-eugenio-and-diego-shop.pantheonsite.io)

---

## Descripción del proyecto

Eugenio & Diego es una tienda WooCommerce en producción concebida como una **experiencia de boutique premium** para coleccionistas adultos de miniaturas de coches. El objetivo desde el primer día fue que no pareciera una plantilla: desde la pantalla de carga cinematográfica hasta los botones magnéticos y el easter egg oculto tras una secuencia de teclado.

La tienda gestiona un catálogo de **96 productos** repartidos en 14 categorías, con 6 productos variables, 11 en oferta y una taxonomía completa de marcas, etiquetas y atributos. Cada interacción —añadir al carrito, filtrar productos, navegar la cuenta— ha sido personalizada desde cero.

---

## Stack tecnológico

| Capa            | Tecnología                        | Para qué sirve                                                     |
|-----------------|-----------------------------------|--------------------------------------------------------------------|
| Hosting         | Pantheon (dev + live)             | Entornos separados, despliegues basados en Git                     |
| CMS             | WordPress                         | Gestión de contenido, routing, sistema de hooks                    |
| Tema base       | Astra                             | Base ligera; este tema es un child theme de Astra                  |
| Maquetador      | Elementor Free                    | Home, landing y páginas personalizadas con contenedores Flexbox    |
| eCommerce       | WooCommerce                       | Catálogo, carrito, checkout, cuenta, pedidos                       |
| Filtros         | YITH WooCommerce Ajax Filter      | Filtrado en vivo por categoría, color, escala y marca              |
| Cuenta regresiva| HurryTimer                        | Contador real en la "Oferta del Mes"                               |
| Código custom   | WPCode + Code Snippets            | Inyección de PHP/JS/HTML sin tocar archivos de plantilla           |
| Formularios     | WPForms                           | Login, registro y contacto con estilos unificados                  |
| Tipografía      | Montserrat (Google Fonts)         | Única familia tipográfica en todo el sitio, pesos 400–900          |

---

## Estructura del repositorio

Este repositorio contiene el **child theme Eugenio & Diego**: todo lo que hace que la tienda se vea y se comporte diferente a una instalación estándar de Astra + WooCommerce.

```
wp-content/themes/eugenio-diego/
├── style.css                          # Cabecera de registro del theme (requerido por WordPress)
├── functions.php                      # Setup del child theme, enqueue de assets e includes
├── index.php                          # Plantilla de fallback
│
├── assets/
│   ├── css/
│   │   ├── main.css                   # Sistema de diseño — 3.500+ líneas, 50 secciones
│   │   └── fixes.css                  # Overrides de contenedores Elementor y polish final
│   │
│   └── js/
│       ├── page-loader.js             # Pantalla de carga cinematográfica
│       ├── cursor.js                  # Cursor SVG personalizado con glow rojo
│       ├── magnetic.js                # Efecto magnético con interpolación LERP en botones
│       ├── scroll-progress.js         # Barra de progreso de scroll fijada arriba
│       ├── scroll-reveal.js           # Animaciones de entrada con IntersectionObserver
│       ├── particle-field.js          # Campo de partículas canvas — 4 secciones de la home (rojo/azul/verde/dorado)
│       ├── home-features-cta.js       # Inyecta features bar + CTA "Encuentra tu próxima joya" en home
│       ├── cart-drawer.js             # Panel de carrito deslizante lateral
│       ├── quick-view.js              # Modal de vista rápida de producto
│       ├── quiz.js                    # Quiz "¿Qué coche eres?" con cupón al final
│       ├── social-notifications.js    # Toasts de prueba social en tiempo real
│       ├── skeleton-loaders.js        # Skeletons animados mientras filtran los productos
│       ├── confetti-cart.js           # Explosión de confetti al añadir al carrito
│       └── easter-egg.js             # Escribe "ferrari" → Modo Turbo + cupón secreto
│
└── inc/
    └── woocommerce/
        ├── stock-badge.php            # Badge de urgencia de stock en producto individual
        ├── cart-handler.php           # Vista "MI GARAJE" cuando el carrito tiene items
        └── garage-endpoint.php        # Endpoint /mi-cuenta/garaje/ con los productos comprados
```

---

## Sistema de diseño

Todos los tokens visuales están definidos como variables CSS en `assets/css/main.css` y se usan de forma consistente en las 50 secciones del archivo.

### Paleta de colores

| Token                | Valor                        | Uso principal                          |
|----------------------|------------------------------|----------------------------------------|
| `--primary`          | `#b30000`                    | Botones, bordes, acentos               |
| `--primary-hover`    | `#ff1a1a`                    | Hover, glows, neón                     |
| `--primary-dark`     | `#8f0000`                    | Estados activos / pulsados             |
| `--bg-dark`          | `#0a0a0a`                    | Fondo general del sitio                |
| `--bg-card`          | `#111111`                    | Cards, modales, drawer                 |
| `--bg-input`         | `#1a1a1a`                    | Inputs, selects                        |
| `--text-light`       | `#ffffff`                    | Títulos                                |
| `--text-secondary`   | `rgba(255,255,255,0.75)`     | Texto de cuerpo                        |
| `--text-muted`       | `rgba(255,255,255,0.5)`      | Metadatos, etiquetas                   |

### Tipografía

Familia única: **Montserrat** — pesos 400, 500, 600, 700, 800 y 900.

- Titulares: letter-spacing apretado (`-0.02em` a `-0.03em`) para look editorial
- Eyebrows y CTAs: letter-spacing amplio (`0.10em` a `0.18em`) para look premium

### Patrones de componentes

| Componente           | Tratamiento visual                                                              |
|----------------------|---------------------------------------------------------------------------------|
| Botones primarios    | `border-radius: 40px`, gradiente rojo, efecto shimmer al hover                  |
| Botón hero           | Anillo cónico rotatorio con máscara CSS animada                                 |
| Cards de producto    | Fondo gradiente oscuro, hover: glow + `translateY` + entrada en cascada         |
| Transiciones sección | `radial-gradient` múltiples (rojo → azul → verde → dorado)                     |
| Cabecera home        | Transparente sobre fondo oscuro, enlace activo subrayado en rojo                |
| Cabecera internas    | Sólida `#0a0a0a`, hover en rojo                                                 |

---

## Módulos PHP — explicación detallada

Cada archivo PHP en `inc/woocommerce/` extiende WooCommerce mediante hooks nativos de WordPress, sin modificar archivos del plugin ni del tema padre. Esto garantiza que las personalizaciones sobrevivan actualizaciones.

---

### `inc/woocommerce/stock-badge.php` — Badge de urgencia de stock

**Qué hace:**
Se engancha al hook `woocommerce_before_add_to_cart_form` para leer el stock real del producto (o la suma de variaciones en productos variables) y renderizar un badge animado antes del botón de compra. Sustituye completamente el indicador de stock por defecto de WooCommerce y de Astra.

**Por qué se creó:**
El indicador nativo de WooCommerce es texto plano sin ningún tratamiento visual. En una boutique premium, el stock bajo es una señal de exclusividad y urgencia que influye directamente en la decisión de compra. Se diseñaron tres niveles de urgencia con colores y animaciones distintas:

- **Crítico** (`≤ 5 unidades`): fondo rojo semitransparente, texto blanco, glow rojo pulsante — máxima urgencia visual.
- **Bajo** (`≤ 15 unidades`): borde naranja, texto naranja — aviso moderado.
- **Sin stock**: badge gris, sin animación, dot apagado.
- **Stock normal** (`> 15 unidades`): no se muestra nada — no se genera ruido innecesario.

El punto pulsante (`.ed-stock__dot`) usa `animation: edDotPulse` para simular un indicador de estado en tiempo real, como los que se ven en paneles de monitorización. Toda la animación respeta `prefers-reduced-motion`.

---

### `inc/woocommerce/cart-handler.php` — Vista "MI GARAJE" con carrito real

**Qué hace:**
Se detecta si la página actual es el carrito (`is_cart()`) y si el carrito tiene productos. Si es así:

1. Se inyecta CSS en `wp_head` que oculta el layout de Elementor construido para el carrito vacío.
2. Se inyecta en `wp_footer` un bloque HTML con el shortcode `[woocommerce_cart]` dentro de un wrapper con branding propio, con encabezado "MI GARAJE", una línea de luz roja en la parte superior y un título con animación shimmer rojo-blanco.
3. Un pequeño script inline recoloca ese bloque dentro de `#primary` antes de que el usuario lo vea.

**Por qué se creó:**
Elementor gestiona el carrito como una página visual diseñada para el estado vacío ("Tu garaje está vacío"). Cuando el usuario añade productos, WooCommerce necesita mostrar su tabla de carrito nativa, pero Elementor sigue renderizando su layout encima. Sin este snippet, los dos layouts colisionan.

La solución elegida evita duplicar la lógica de WooCommerce: simplemente oculta el Elementor y deja que el shortcode oficial funcione dentro de un wrapper que respeta el sistema de diseño del sitio. El título "MI GARAJE" reemplaza el genérico "Tu carrito" para mantener coherencia con el naming del proyecto (garaje virtual, drawer "Tu Garaje", endpoint `/mi-cuenta/garaje/`).

---

### `inc/woocommerce/garage-endpoint.php` — Endpoint "Mi Garaje" en cuenta

**Qué hace:**
Registra un nuevo endpoint de WooCommerce (`/mi-cuenta/garaje/`) que aparece en el menú de navegación de "Mi Cuenta" y muestra una página con todos los productos que el usuario ha comprado. Cada producto se presenta como una card con imagen, categoría, nombre, fecha de compra y cantidad (si compró más de una unidad del mismo modelo). Los pedidos con estado `completed` o `processing` se tienen en cuenta.

Se usan tres hooks:

- `add_rewrite_endpoint` — registra la ruta en el sistema de URLs de WordPress.
- `woocommerce_account_menu_items` — inyecta "Mi Garaje" en el menú de la cuenta tras "Escritorio".
- `woocommerce_account_garaje_endpoint` — renderiza el contenido HTML del endpoint.

**Por qué se creó:**
WooCommerce solo ofrece nativo el historial de pedidos, que muestra fechas y referencias pero no una vista visual de los productos. Para un coleccionista, ver una galería de los coches que ha comprado —como si fuera su garaje real— aporta valor emocional y refuerza la identidad de marca. El título shimmer "MI GARAJE", el conteo de modelos y las cards con efecto hover son consistentes con el resto del sistema de diseño. El estado vacío tiene su propio diseño con CTA a la tienda para incentivar la primera compra.

---

## Módulos JavaScript — explicación detallada

Todos los módulos JS están escritos en ES5 puro (sin dependencias externas salvo jQuery para los hooks de WooCommerce y `canvas-confetti` para los efectos de partículas). Cada módulo se ejecuta dentro de una IIFE para no contaminar el scope global. Todos comprueban `prefers-reduced-motion` antes de ejecutar animaciones.

---

### `page-loader.js` — Pantalla de carga cinematográfica

**Qué hace:**
Muestra una pantalla de carga sobre el contenido mientras la página no ha terminado de cargar. Incluye un anillo SVG giratorio, el logo "E&D", un contador de porcentaje que avanza con una curva de interpolación suave, y el texto "Preparando tu garaje". Al completarse la carga, dos cortinas (`top` / `bottom`) se separan revelando el sitio. La carga mínima garantizada es de 2,2 segundos aunque la página cargue antes, para que la animación sea legible.

**Por qué se creó:**
El objetivo fue que la primera impresión del sitio fuera una experiencia de marca, no una carga de página genérica. Las marcas de coches premium (Pagani, McLaren) usan este tipo de entradas cinematográficas. El modo de aparición configurable (`always`, `once-session`, `cooldown:N`, `fresh-only`) permite ajustar cuándo se muestra según el contexto.

---

### `cursor.js` — Cursor SVG personalizado con glow rojo

**Qué hace:**
Reemplaza el cursor del sistema operativo por una flecha SVG blanca con borde rojo y sombra. Tres estados diferenciados: normal, hover en enlace/botón (flecha más grande, glow más intenso) y hover en campo de texto (flecha desaparece, aparece barra I-beam roja). Se detectan los cambios de estado con `mouseover`/`mouseout` sobre selectores específicos de botones WooCommerce y Elementor.

**Por qué se creó:**
Un cursor personalizado es una de las señas de identidad de sitios web de lujo. Refuerza la coherencia visual de la marca (el rojo del glow es `#ff1a1a`, el mismo que los botones) y hace que la experiencia de navegación se sienta diferente desde el primer movimiento. Se desactiva completamente en dispositivos táctiles mediante `(hover: none)` y en navegadores sin soporte de puntero fino (`pointer: coarse`).

---

### `magnetic.js` — Efecto magnético en botones

**Qué hace:**
Hace que el contenido interior de los botones se desplace levemente siguiendo al cursor cuando el ratón está encima. Usa interpolación lineal (LERP con factor 0.18) para que el movimiento sea fluido. Al salir del botón, el contenido vuelve a su posición original con un resorte suave. Se aplica a todos los botones de Elementor, WooCommerce y botones específicos del tema.

**Por qué se creó:**
El efecto magnético es una técnica clásica de interfaces premium que da la sensación de que los elementos "llaman" al cursor. Refuerza la percepción de que el sitio tiene un nivel de detalle por encima de lo habitual. Se implementó con LERP en lugar de CSS transitions para que la respuesta sea inmediata al movimiento del ratón y suave al abandonarlo. Se desactiva en dispositivos sin hover y con `prefers-reduced-motion`.

---

### `scroll-progress.js` — Barra de progreso de scroll

**Qué hace:**
Barra fijada en la parte superior del viewport que se rellena de izquierda a derecha según el porcentaje de scroll de la página. Usa `transform: scaleX()` (acelerado por GPU) en lugar de `width` para evitar reflows. Incluye una cabeza luminosa pulsante en el extremo derecho. Aparece solo cuando hay suficiente contenido para hacer scroll y desaparece cuando se vuelve al inicio.

**Por qué se creó:**
En páginas largas como la home o la tienda con muchos productos, el usuario no tiene contexto visual de cuánto contenido queda. La barra de progreso es un elemento funcional que también actúa como elemento de marca (rojo brillante con glow). El uso de `transform` en lugar de `width` fue una decisión técnica deliberada para garantizar 60fps en páginas con muchos elementos animados.

---

### `scroll-reveal.js` — Animaciones de entrada al hacer scroll

**Qué hace:**
Detecta automáticamente widgets de Elementor (headings, imágenes, botones, icon-boxes, etc.) y contenedores específicos del tema, y les añade el atributo `data-reveal`. Un `IntersectionObserver` vigila cuándo cada elemento entra en el viewport y le añade la clase `is-visible`, disparando la transición CSS de `opacity: 0 + translateY(40px)` a visible. Los elementos hermanos reciben un `transition-delay` escalonado de 90ms para crear un efecto de cascada.

**Por qué se creó:**
Las animaciones de entrada son uno de los elementos que más diferencian visualmente un sitio premium de uno estático. Se optó por `IntersectionObserver` en lugar de soluciones basadas en scroll porque es más eficiente (no ejecuta código en cada pixel de scroll). La lista de exclusiones explícitas (header, footer, marquee, filtros YITH) evita que elementos que siempre deben ser visibles queden ocultos por error.

---

### `particle-field.js` — Campo de partículas en las 4 secciones de la home

**Qué hace:**
Recorre las 4 secciones principales de la home (`#hero`, `#sec1`, `#sec2`, `#sec3`) y monta sobre cada una un canvas con partículas que suben en bucle. Cada sección tiene **su propio color**: rojo en el hero, azul en Súper Deportivos (01), verde en Todoterrenos (02) y dorado en Exclusivos (03). Las partículas se renderizan con `shadowBlur` para un halo suave, tienen ciclo de vida con fade-in/fade-out y respawnan por la parte inferior. Se usa `requestAnimationFrame` y un único listener de `resize` con debounce.

**Por qué se creó:**
La home tenía un hero estático sin movimiento ambiental. Pintar partículas con el color de cada categoría refuerza el código cromático del sitio (rojo = velocidad, azul = pista, verde = aventura, dorado = lujo) y da profundidad visual sin pesar. Se desactiva con `prefers-reduced-motion`.

---

### `home-features-cta.js` — Features bar + CTA "Encuentra tu próxima joya"

**Qué hace:**
Sólo en `body.home`, inyecta dos bloques al final del contenedor de Elementor: (1) una **barra de 4 features** con iconos SVG inline (Productos 100% originales · Envío seguro · Ediciones limitadas · Atención personalizada) y (2) la **CTA final** "ENCUENTRA TU PRÓXIMA JOYA" con párrafo descriptivo y botón rojo "Ir a la tienda →".

**Por qué se creó:**
La maqueta de referencia tenía estos dos bloques debajo de las 3 tarjetas de categorías y faltaba reproducirlos. En vez de modificar la página de Elementor (donde el cliente puede tocar contenido), se hace via JS para mantener los bloques bajo control de código y poder editarlos junto con el resto del tema. Los estilos viven en `main.css` (sección 50) usando los tokens del sistema.

---

### `cart-drawer.js` — Panel de carrito deslizante lateral

**Qué hace:**
Crea un panel (`<aside>`) que se desliza desde el lado derecho de la pantalla al añadir un producto al carrito, sin redirigir al usuario a la página de carrito. Intercepta el evento nativo de WooCommerce `added_to_cart` y también el click en el icono del carrito del header. Al abrirse, hace `fetch` al endpoint de fragmentos de WooCommerce para obtener los datos del carrito actualizados, luego hace `fetch` a `/cart/` y parsea el HTML para extraer los items con imagen, nombre, cantidad y precio. Permite eliminar items directamente desde el panel.

**Por qué se creó:**
Redirigir al carrito cada vez que se añade un producto es una de las mayores fricciones en el flujo de compra de un eCommerce. El carrito lateral permite al usuario ver lo que ha añadido, comprobar el total y decidir si seguir comprando o ir a pagar, sin perder el contexto de la página en la que estaba. Es una práctica estándar en tiendas premium. Se implementó sin plugins para tener control total sobre el diseño y el comportamiento.

---

### `quick-view.js` — Modal de vista rápida de producto

**Qué hace:**
Inyecta un botón con icono de ojo en cada card de producto del loop de WooCommerce. Al hacer click, abre un modal centrado que hace `fetch` a la URL del producto individual, parsea el HTML de respuesta con `DOMParser` y extrae el título, precio, descripción corta, imagen principal y categorías. El modal tiene dos acciones: "Añadir al carrito" (directamente desde el modal) y "Ver detalles" (ir a la página completa del producto).

**Por qué se creó:**
El quick view reduce el número de clics necesarios para que un usuario decida si un producto le interesa. En un catálogo de 96 productos, navegar a cada ficha individual para ver el precio y descripción es costoso. El modal permite hacer esa evaluación rápida sin salir del catálogo, lo que mejora la tasa de exploración del catálogo y, potencialmente, las conversiones. Se usa `MutationObserver` para que los botones de ojo se inyecten también en los productos cargados por AJAX (filtros YITH).

---

### `quiz.js` — Quiz "¿Qué coche eres?"

**Qué hace:**
Botón flotante fijo en la esquina inferior derecha que abre un modal con 3 preguntas de opción múltiple. Cada opción suma un punto a una de cuatro categorías: `italian`, `german`, `british`, `todoterreno`. Al terminar las tres preguntas, se calcula qué categoría tiene más puntos y se muestra el resultado (FERRARI / PORSCHE / ROLLS-ROYCE / G-WAGON) con descripción personalizada, un cupón de descuento del 15% y un CTA que lleva a la búsqueda de esa marca en la tienda. Las barras de progreso del modal se actualizan en tiempo real.

**Por qué se creó:**
El quiz es un mecanismo de engagement que cumple varios objetivos a la vez: entretiene al usuario, le presenta una identidad de marca con la que puede identificarse, y termina entregando un cupón que incentiva la conversión. Los cupones generados (`PASION15`, `PRECISION15`, `LUJO15`, `FUERZA15`) son reales y están creados en WooCommerce.

---

### `social-notifications.js` — Notificaciones de actividad social

**Qué hace:**
Muestra periódicamente un toast en la esquina inferior izquierda con el mensaje "[Nombre] de [Ciudad] compró [Producto]", usando la imagen real del producto obtenida de la API de WooCommerce Store (`/wp-json/wc/store/v1/products`). Los nombres y ciudades son aleatorios de listas predefinidas. El intervalo entre notificaciones es de 18 a 40 segundos para no resultar agresivo. Si la API no devuelve productos, tiene tres productos de fallback codificados.

**Por qué se creó:**
La prueba social es uno de los principios más sólidos de persuasión en eCommerce. Ver que otras personas están comprando reduce la incertidumbre del usuario y valida su decisión de compra. Se implementó con imágenes reales de los productos (no iconos genéricos) para que la notificación sea creíble y visualmente consistente con el catálogo.

---

### `skeleton-loaders.js` — Skeleton loaders durante filtrado AJAX

**Qué hace:**
Escucha los eventos de YITH Ajax Filter (`yith_wcan_ajax_filter_start`, `yith_wcan_changed_filters`) y, en cuanto el usuario aplica un filtro, reemplaza las cards de producto con rectángulos pulsantes del mismo tamaño (imagen cuadrada, línea de categoría, línea de título, línea de precio). Los skeletons desaparecen automáticamente cuando YITH inserta los productos reales.

**Por qué se creó:**
Sin este módulo, al aplicar un filtro el grid de productos queda en blanco durante el tiempo que tarda la petición AJAX en resolverse. Ese vacío visual es desorientador y da la impresión de que algo ha fallado. Los skeleton loaders son la solución estándar de la industria: mantienen el layout estable y comunican que el contenido está cargando, eliminando la ansiedad del usuario durante la espera.

---

### `confetti-cart.js` — Confetti al añadir al carrito

**Qué hace:**
Intercepta los eventos de WooCommerce `added_to_cart` y también los clicks directos en botones de añadir al carrito. Al detectarlos, dispara tres ráfagas de confetti (izquierda, derecha y centro) con colores de la paleta del sitio: rojo oscuro, rojo vivo, blanco y variantes. Usa la librería `canvas-confetti` (cargada desde CDN).

**Por qué se creó:**
Añadir un producto al carrito es el momento de mayor intención de compra en toda la sesión. Ese momento merece un feedback positivo que lo celebre. El confetti actúa como microinteracción de recompensa: hace que añadir al carrito se sienta satisfactorio y memorable. Los colores rojo y blanco son los del sistema de diseño, por lo que el confetti es coherente con la identidad de la tienda.

---

### `easter-egg.js` — Easter egg secreto "FERRARI"

**Qué hace:**
Escucha las pulsaciones de teclado en cualquier página y va acumulando los caracteres en un buffer de 7 caracteres. Cuando el buffer coincide exactamente con `"ferrari"`, activa el **Modo Turbo**: un flash radial rojo cubre la pantalla un instante, las cards de producto reciben bordes y glows rojos extra (clase `turbo-mode` en el body), y se muestra un modal con animación de aparición que revela el cupón secreto `FERRARI20` con un 20% de descuento, más un CTA que lleva a la búsqueda de Ferraris en la tienda. Si hay confetti disponible, se dispara una explosión al abrirse el modal.

**Por qué se creó:**
El easter egg tiene dos propósitos. El primero es puro: el sitio se dirige a coleccionistas apasionados, y una recompensa secreta para quien escribe "ferrari" en el teclado es exactamente el tipo de detalle que ese perfil de usuario valora y comparte. El segundo es funcional: el cupón `FERRARI20` es real en WooCommerce y puede rastrearse para medir cuántos usuarios lo descubrieron y lo usaron.

---

## Catálogo de productos

| Categoría           | Productos aprox. |
|---------------------|------------------|
| Superdeportivos     | 30+              |
| Deportivos          | 14+              |
| Especiales          | 12+              |
| Compactos           | 10+              |
| Clásicos            | 8                |
| Eléctricos          | 7                |
| Familiares          | 7                |
| Todoterreno         | 6                |
| Servicios Públicos  | 5                |
| Competición         | 4                |
| Industriales        | 2                |

---

## Instalación como child theme

> Requisitos: WordPress 6.4+, WooCommerce 8+, tema Astra activo.

1. Subir la carpeta `wp-content/themes/eugenio-diego/` a la instalación de WordPress.
2. En **Apariencia → Temas**, activar **Eugenio & Diego**.
3. Instalar y activar los plugins recomendados:
   - WooCommerce
   - Astra (tema padre)
   - Elementor Free
   - YITH WooCommerce Ajax Product Filter
   - HurryTimer
   - WPForms Lite
4. Importar las plantillas de Elementor o reconstruir las páginas usando los tokens del sistema de diseño definidos en `assets/css/main.css`.
5. Configurar la tienda: categorías, atributos (`pa_color`, `pa_escala`, `pa_acabado`, `pa_talla`), marcas y cupones de WooCommerce (`PASION15`, `PRECISION15`, `LUJO15`, `FUERZA15`, `FERRARI20`).

---

## Soporte de navegadores

| Navegador            | Soporte |
|----------------------|---------|
| Chrome 90+           | ✅ Completo |
| Firefox 88+          | ✅ Completo |
| Safari 15+           | ✅ Completo |
| Edge 90+             | ✅ Completo |
| Móvil (iOS/Android)  | ✅ Responsive — cursor, magnético y partículas desactivados en táctil |

---

## Accesibilidad

Todas las animaciones respetan `prefers-reduced-motion`: el loader no se muestra, las partículas no se renderizan, el scroll-reveal aplica sin transición y el confetti/easter-egg no se ejecutan. Los efectos exclusivos de desktop (cursor, magnético) están condicionados por `(hover: none)` para no activarse en táctil.

---

## Autoría

**Diego** — diseño, desarrollo, catálogo de 96 productos, copy y los 13 módulos de interacción JS.

> Construido como una tienda real en producción. Cada botón tiene un destino, cada animación tiene un propósito y nada es decorativo sin ser funcional.

---

*"No es una tienda. Es una colección. Y esto es solo el principio."*
