# 🍔 Hamburguesería‑Mar --- Sitio Web Responsive

Proyecto de sitio web para restaurante, compuesto por **cuatro páginas**
separadas (Home, Promociones, Reservas y Sobre Nosotros), un **hoja de
estilos global** y un **script** para gestionar el formulario de
reservas. El código está orientado a **accesibilidad, rendimiento y
diseño responsive** (PC, tablets y móviles).

------------------------------------------------------------------------

## 1) ¿De qué trata la página?

-   **Objetivo**: presentar el menú principal de hamburguesas, mostrar
    promociones, permitir **reservas** mediante un formulario y ofrecer
    información de contacto/redes/ubicación.
-   **Diseño**: estética oscura (dark), con acentos en #948979 y
    detalles en #22D4FD; tipografías sans‑serif legibles.
-   **Responsive**: en pantallas grandes, las tarjetas de productos
    muestran **imagen a la izquierda** y **texto a la derecha**; en
    móviles, la imagen pasa **arriba** y el contenido **debajo**
    ocupando todo el ancho.

------------------------------------------------------------------------

## 2) Estructura de carpetas

    /raiz-del-proyecto
    ├─ /home
    │   └─ index.html            # Página de inicio (catálogo)
    ├─ /promociones
    │   └─ index.html            # Combos y precios
    ├─ /reservas
    │   └─ index.html            # Formulario (Formspree)
    ├─ /sobrenos
    │   └─ index.html            # Redes, horarios y mapa
    ├─ /imgenes                  # (sic) carpeta de imágenes y videos
    ├─ style.css                 # Estilos globales y media queries
    └─ app.js                    # Lógica de envío de reservas

> **Nota**: la carpeta de assets se llama **`imgenes`** (sin "a").
> Mantén ese nombre o actualiza las rutas en el HTML si decides
> cambiarlo a `imagenes`.

------------------------------------------------------------------------

## 3) Navegación y rutas relativas

Cada página contiene el mismo menú y se enlaza con rutas relativas:

``` html
<nav class="header__nav">
  <a class="botones__menu" href="../home/index.html">Home</a>
  <a class="botones__menu" href="../promociones/index.html">Promociones</a>
  <a class="botones__menu" href="../reservas/index.html">Reservas</a>
  <a class="botones__menu" href="../sobrenos/index.html">Sobre Nosotros</a>
</nav>
```

-   Si abres **/home/index.html**, los enlaces funcionarán hacia las
    demás carpetas.
-   Para **GitHub Pages**, coloca una **página raíz** (`index.html` en
    la raíz) que redirija a `/home/index.html`:

``` html
<!doctype html>
<meta http-equiv="refresh" content="0; url=./home/index.html" />
```

------------------------------------------------------------------------

## 4) Home (catálogo de productos)

**Ruta**: `/home/index.html`

**Secciones clave**: - `header.header` → navegación principal. -
`section.hero` → video de fondo con `<video class="video__fondo">`. -
`main.catalogo > section.catalogo__productos` → listado de **tarjetas de
producto**.

**Tarjeta de producto** (estructura):

``` html
<div class="producto">
  <img src="../imgenes/hambur-clasica.jpeg" alt="Hamburguesa clásica" class="producto__imagen">
  <div class="producto__info">
    <h3 class="producto__nombre">HAMBURGUESA CLÁSICA</h3>
    <ul class="producto__ingredientes">
      <li>Pan artesanal</li>
      <li>Carne 150g</li>
      <li>Tocineta</li>
      <li>Queso cheddar</li>
      <li>Vegetales</li>
      <li>Salsa de la casa</li>
    </ul>
    <p class="producto__precio">$ 25.000</p>
  </div>
</div>
```

**Comportamiento responsive**: - **Desktop**:
`.producto { flex-direction: row; }` (imagen izquierda, texto
derecha). - **Móvil**:
`@media (max-width: 768px) { .producto { flex-direction: column; } }`
(imagen arriba, texto abajo) y
`.producto__imagen { width: 100%; height: auto; }`.

------------------------------------------------------------------------

## 5) Promociones

**Ruta**: `/promociones/index.html`

Estructura similar a Home, pero con **combos por día**. Cada combo usa
la misma tarjeta (`.producto`) para mantener consistencia visual.

Buenas prácticas aplicadas: - Precios destacados con
`.producto__precio`. - Lista de contenidos del combo en
`.producto__ingredientes`. - Imágenes optimizadas (usa
`object-fit: cover` en `.producto__imagen`).

------------------------------------------------------------------------

## 6) Reservas (formulario + imagen de fondo)

**Ruta**: `/reservas/index.html`

**Partes clave**: - Fondo con imagen fija: `.hero__vino > .imagen__vino`
(posición `fixed` y `object-fit: cover`). - Formulario
`#form-reserva.form__reserva` con campos requeridos: nombre, correo,
teléfono, fecha, hora y número de personas. - Envío a **Formspree**:

``` html
<form id="form-reserva" class="form__reserva" action="https://formspree.io/f/xvgbvovn" method="POST">
  <!-- inputs ... -->
  <button type="submit" class="btn__reserva">Reservar</button>
</form>
<div id="mensaje-confirmacion" class="mensaje__reserva"></div>
```

**JavaScript (app.js)**: gestiona el envío asíncrono y muestra mensajes
de confirmación/errores.

``` js
const form = document.getElementById("form-reserva");
const mensaje = document.getElementById("mensaje-confirmacion");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const response = await fetch(form.action, { method: form.method, body: data, headers: { 'Accept': 'application/json' } });
  mensaje.textContent = response.ok
    ? "✅ ¡Tu reserva fue enviada con éxito! Te contactaremos pronto."
    : "❌ Hubo un error al enviar la reserva. Intenta de nuevo.";
  mensaje.style.display = "block";
  if (response.ok) form.reset();
});
```

**Accesibilidad**: - Cada `label` está asociado a su `input` mediante
`for`/`id`. - Inputs con `required` y límites (`min`/`max` en personas).

------------------------------------------------------------------------

## 7) Sobre Nosotros (redes, horarios y mapa)

**Ruta**: `/sobrenos/index.html`

**Bloques**: - **Redes sociales**: `.redes__sociales` con enlaces
`.botones__redes` e íconos. - **Horarios**: lista simple
`.producto__ingredientes` reutilizada para consistencia tipográfica. -
**Ubicación**: `<iframe class="mapa">` con Google Maps embebido y
estilos responsive (ancho 100%, altura adaptable).

------------------------------------------------------------------------

## 8) style.css --- Sistema de estilos

**Aspectos clave**: - **Reset** con `box-sizing: border-box` y
márgenes/paddings a 0. - **Paleta**: fondo #0F0F0F; texto #f6f6f6;
acento #948979; resalte #22D4FD en focos/hover. - **Layout** con Flexbox
en tarjetas y cabecera. - **Imágenes** con `object-fit: cover` y bordes
redondeados. - **Tipografía**: familias sans‑serif legibles para texto y
serif para títulos (`.producto__nombre`, `.botones__menu`). -
**Estados**: `:hover` en botones y `:focus` en inputs.

**Responsive (media queries)**: - `@media (max-width: 1024px)` → ajustes
para tablets (padding y anchos fluidos). - `@media (max-width: 768px)` →
móviles (tarjetas en columna, imágenes 100%, textos a la izquierda, menú
compacto y footer en columna).

------------------------------------------------------------------------

## 9) Footer dinámico

**Estructura** en tres columnas (Contacto \| Enlaces \| Redes) y una
franja inferior de copyright. En móvil, se apila en columna y centra
ítems. Efectos `hover` en enlaces e íconos.

Clases clave: `.footer`, `.footer__col`, `.footer__redes`,
`.footer__copy`.

------------------------------------------------------------------------

## 10) Accesibilidad y SEO básicos

-   **Texto alternativo** (`alt`) en todas las imágenes.
-   **Jerarquía semántica**: `header`, `main`, `section`, `footer`.
-   **Metadatos**: `lang` correcto en `<html>`, `meta viewport` para
    móviles.
-   **Contraste**: colores elegidos para buena legibilidad en tema
    oscuro.

------------------------------------------------------------------------

## 11) Rendimiento y buenas prácticas

-   **Optimiza** imágenes (usa formatos comprimidos y dimensiones reales
    de uso).
-   **Evita** `white-space: nowrap;` en títulos extensos para no romper
    en móvil.
-   **Reutiliza** componentes (misma tarjeta `.producto` en Home y
    Promociones).
-   **Carga** el script (`app.js`) al final del `body` para no bloquear
    renderizado.

------------------------------------------------------------------------

## 12) Cómo ejecutar el proyecto

1.  Clona el repositorio.
2.  Abre `home/index.html` en tu navegador.
3.  Comprueba la navegación entre páginas.
4.  (Opcional) Sirve el proyecto con un servidor local para evitar
    bloqueos de rutas relativas en algunos navegadores.

**Sugerencia**: con VS Code, usa la extensión *Live Server*.

------------------------------------------------------------------------

## 13) Despliegue en GitHub Pages

1.  Ve a **Settings → Pages**.
2.  Elige la rama (por ejemplo, `main`) y **root** del repositorio.
3.  Asegúrate de tener un `index.html` en la raíz que redirija a
    `/home/index.html` (ver sección 3).
4.  Guarda y espera la publicación.

------------------------------------------------------------------------

## 14) Personalización rápida

-   **Colores**: cambia los valores en `style.css` para ajustar paleta.
-   **Tipografías**: puedes incluir Google Fonts en `<head>` si
    necesitas una familia específica.
-   **Rutas**: si renombres `imgenes` a `imagenes`, actualiza **todas**
    las referencias en HTML y CSS.

------------------------------------------------------------------------

## 15) Solución de problemas (FAQ)

-   **El video de fondo tapa el contenido** → verifica `z-index: -1` en
    `.video__fondo` y que el contenido tenga `position: relative` (o sin
    stacking context conflictivo).
-   **El texto se ve cortado en móvil** → revisa y elimina
    `white-space: nowrap;` en títulos/listas salvo que sea
    imprescindible.
-   **El formulario no envía** → confirma la URL de Formspree (`action`)
    y que no haya bloqueadores de contenido; prueba en incógnito.
-   **Las imágenes se ven estiradas** → usa `object-fit: cover` y define
    **solo el ancho** en móvil (`height: auto`).

------------------------------------------------------------------------

## 16) Roadmap

-   Animaciones de entrada para las tarjetas de productos.
-   Validación adicional en cliente para reservas (horarios válidos,
    formato de teléfono, etc.).
-   Persistencia de estado (mensaje de reserva) entre recargas.
-   Internacionalización (`lang` dinámico) y mejoras SEO (Open Graph,
    meta descripción).

------------------------------------------------------------------------

## 17) Licencia

Este proyecto es de uso educativo y puede ser reutilizado con
atribución.

------------------------------------------------------------------------

**Autor:** Kevin Guerrero\
**Proyecto:** Hamburguesería‑Mar\
**Contacto:** *(agrega tu correo / redes aquí)*
