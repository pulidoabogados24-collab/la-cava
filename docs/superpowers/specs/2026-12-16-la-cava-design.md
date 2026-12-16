# La Cava Cervecera — Diseño de la página (2026-12-16)

## Intención
Que quien busque cerveza a domicilio en el sector de San Jorge, Catumare, La Rochela y Montecarlo (Villavicencio) encuentre La Cava y haga el pedido por WhatsApp o llamada en segundos. El dueño irá agregando información (catálogo, horarios, etc.) después.

## Objetivos
- Pedido en 1 toque desde el celular (WhatsApp y llamada).
- Identidad del sticker: azul marino #111D2C aprox., amarillo #F5B800 aprox., celeste, tipografía condensada en mayúsculas.
- Carga rápida con datos móviles.
- Aparecer en Google local ("cervecería a domicilio Villavicencio").
- Fácil de ampliar: el contenido vive en un solo archivo de datos.

## No objetivos
- Carrito, pagos o registro de usuarios.
- Directorio de otros negocios.
- Frameworks, animaciones pesadas o 3D.

## Anti-objetivos
- Inventar productos, precios, horarios, reseñas o métricas.
- Muro de verificación de edad molesto.

## Restricciones
- Datos reales: 312 416 8764, 312 374 4034; "Domicilio gratis"; barrios San Jorge, Catumare, La Rochela, Montecarlo.
- Licor: aviso legal en pie de página y aviso discreto de mayoría de edad (venta prohibida a menores; el exceso de alcohol es perjudicial para la salud).

## Enfoques considerados
1. HTML/CSS/JS estático (elegido por mi criterio): más rápido, simple, barato, ideal para SEO y para ampliar editando un archivo.
2. Next.js: más estructura, pero sobra para una página de pedidos.
3. Constructor visual (Lovable/Wix): rápido, pero menos control y propiedad del código.

## Diseño
Una sola página, mobile-first: hero con logo + "Domicilio gratis" + botones "Pedir por WhatsApp" y "Llamar"; franja de cobertura con los 4 barrios; catálogo y horarios con marcadores PLACEHOLDER hasta tener datos; cierre con contacto y aviso legal; botón flotante de WhatsApp. SEO local + datos estructurados (LiquorStore/LocalBusiness) sin inventar dirección ni horarios. Contenido editable en `data/negocio.json` (o bloque equivalente).

## Entrega
Repositorio nuevo en GitHub (cuenta del usuario) y despliegue en Vercel conectado al repo.

## Decisiones mías (no confirmadas)
Stack estático; nombre del repo `la-cava-cervecera`; colores tomados a ojo de la imagen; WhatsApp con mensaje prellenado.

## Pendiente del dueño (después)
Catálogo y precios, horarios, dirección o zona exacta, redes sociales, dominio propio.
