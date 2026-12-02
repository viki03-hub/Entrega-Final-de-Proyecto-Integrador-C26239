# NovaShop — Proyecto Final de E-commerce

Sitio web de e-commerce dinámico e interactivo desarrollado como proyecto final del curso. Consume productos desde una API REST pública, permite gestionar un carrito de compras persistente y cuenta con formulario de contacto integrado con Formspree.

## Características principales

- **HTML5 semántico:** Organización con `<header>`, `<nav>`, `<main>`, `<section>` y `<footer>`, junto con metaetiquetas SEO y atributos de accesibilidad (`alt`, `label`, navegación por teclado y regiones `aria-live`).
- **Estilos y diseño responsivo:** Uso de Bootstrap, Google Fonts, propiedades de fondo (`linear-gradient`), **Flexbox** para las tarjetas de productos, **CSS Grid** para las reseñas y **Media Queries** en la sección de contacto y vistas móviles.
- **Consumo de API REST (`fetch`):** Carga dinámica de productos (imagen, título y precio) desde FakeStore API con manejo de estados y errores.
- **Carrito persistente:** Permite agregar productos, sumar/restar cantidades, eliminar ítems, ver el contador y total en tiempo real, simular la compra y conservar los datos en `localStorage`.
- **Formulario de contacto:** Validación en JavaScript (campos obligatorios y formato de correo) y envío mediante Formspree.

## Demo en vivo

- **URL del proyecto:** `https://TU-USUARIO.github.io/ecommerce-proyecto/` *(o tu enlace de Netlify)*

## Tecnologías utilizadas

- HTML5
- CSS3 (Flexbox, Grid, Media Queries) & Bootstrap 5
- JavaScript (ES6+, Fetch API, DOM, `localStorage`)
- Formspree
