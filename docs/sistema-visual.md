# Sistema visual de La Mesada

La idea es una mesada: ponés lo que tenés en casa y las recetas se ordenan por lo que te falta. El color fuerte, los dibujos y el movimiento están ahí; todo lo demás es tranquilo.

El muestrario con los componentes reales y sus estados está en `/sistema` y solo existe en desarrollo (`npm run dev`).

## Colores (`tailwind.config.js`)

| Nombre | Valor | Uso |
|---|---|---|
| `azul` | `#1d43c6` | La mesada, la barra y el modo cocina |
| `noche` | `#0f2473` | Controles sobre el azul |
| `yema` | `#ffcf33` | La acción principal. Una por pantalla |
| `azulejo` | `#e6ecfb` | Superficie suave y espacios que están cargando |
| `tinta` / `gris` | `#10163a` / `#4b5275` | Texto principal y secundario |
| `niebla` | `#dfe6ff` | Texto secundario sobre azul |
| `verde` / `rojo` | `#0b6b3a` / `#b3182d` | Lo tenés / errores y borrar |

Ningún estado depende solo del color: "Falta" y "Lo tenés" siempre están escritos.

## Letra y espacios

- Una sola familia, Gabarito, servida desde el sitio. De mayor a menor: `portada`, `titulo`, `destacado`, `seccion`, `pieza`, `guia`, `cuerpo`, `nota`, `minima`.
- `orilla` es el margen lateral de todas las pantallas. Radio `control` (12 px) para lo que se toca y `foto` (16 px) para imágenes y paneles.
- Todo lo que se toca mide 44 px o más. En el modo cocina, los botones principales miden 76 px.

## Componentes

| Componente | Para qué | Estados |
|---|---|---|
| `Boton` | Acciones y enlaces con forma de botón (`to`) | normal, `cargando`, deshabilitado |
| `CampoTexto`, `AreaTexto`, `Selector` | Formularios, con etiqueta siempre visible | ayuda, error, deshabilitado |
| `MensajeError` | Dice qué pasó y deja reintentar | |
| `EstadoVacio` | Qué falta y cómo seguir. `principal` si es toda la pantalla | |
| `Dibujo` | Ingrediente del archivo `public/ingredientes.svg` | el frasco cubre a los que no tienen dibujo |
| `Logo` | Un libro abierto que también es un huevo frito. El mismo dibujo está en `public/favicon.svg` | |
| `Icono` | Trazo de `src/utils/iconos.js`. Va siempre con su texto; `Boton` lo recibe en `icono` | `relleno` |
| `AvatarUsuario` | Foto de la persona, en la barra, el menú, el perfil y los comentarios | la inicial si no hay foto o no abre |
| `FotoReceta` | Foto, o los ingredientes si no hay foto o no abre | |
| `FilaReceta`, `PiezaReceta` | Receta en la portada y en el listado | |
| `Pagina` | Título, texto y acción de las pantallas con cuenta | |
| `Dialogo`, `Confirmar` | Ventanas. `Confirmar` pregunta antes de borrar | trabajando, error |
| `ElegirFoto` | Elegir y achicar una foto antes de subirla | preparando, error |
| `Barras` | Gráfico de una sola serie, con el valor escrito y una lista para lector de pantalla | |
| `ModoCocina` | Un paso por pantalla, con temporizadores | |

## Reglas

- **Movimiento:** solo muestra adónde fue un ingrediente. Con "reducir movimiento" no hay animación.
- **Teclado:** al cambiar de pantalla, el foco va al título. Al mover un ingrediente, el foco lo sigue. Al cerrar una ventana, vuelve adonde estaba.
- **Textos:** de vos, sin signos de exclamación ni detalles técnicos. El botón dice lo que hace y el aviso repite el mismo verbo.
- **Íconos:** ayudan a encontrar una acción o un dato, nunca reemplazan al texto. Van en acciones, menú y datos de la receta; no en títulos ni párrafos.
- **Ingredientes:** sal, aceite, agua y condimentos se dan por contados. Lo que no se reconoce cuenta como faltante, para que "Tenés todo" siempre sea verdad.

## Sumar un ingrediente con dibujo

1. Agregá un `<symbol>` a `public/ingredientes.svg`.
2. Sumalo a `DESPENSA` en `src/utils/despensa.js`, con sus otros nombres.
3. Sumá un caso en `test/despensa.test.js`.
