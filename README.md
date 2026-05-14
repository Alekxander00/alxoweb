# Alxo Sistemas

Sitio corporativo en React + Vite para presentar la empresa de forma profesional, responsive y facil de mantener.

## Comandos

```bash
pnpm dev
pnpm build
pnpm lint
pnpm audit
```

Si `pnpm` no esta instalado globalmente en otra maquina, puedes usar:

```bash
corepack pnpm dev
```

## Donde editar el contenido

El contenido principal vive en [src/content/siteContent.js](./src/content/siteContent.js):

- Textos del hero, nosotros, servicios y contacto
- Modulos del aplicativo ASIS
- Lista de clientes
- Datos de oficina, telefonos, correo y sitio web

## Como agregar logos de clientes

1. Copia la imagen en `public/images/clients/`
2. Abre `src/content/siteContent.js`
3. En el arreglo `clients`, cambia `logo: ''` por una ruta como:

```js
logo: '/images/clients/mi-cliente.webp'
```

Si dejas `logo` vacio, la tarjeta muestra un monograma automaticamente.

## Como agregar una imagen de la empresa

En `src/content/siteContent.js`, dentro de `overview.image`, puedes llenar:

```js
image: {
  src: '/images/company/equipo-alxo.jpg',
  alt: 'Equipo de Alxo Sistemas',
  caption: 'Texto corto opcional para la foto.',
}
```

La imagen debe existir en `public/images/company/`.

## Notas de estructura

- No se usan librerias visuales extra; el sitio queda montado solo con React y CSS.
- La pagina esta preparada para seguir creciendo por secciones sin rehacer el layout.
- El diseno usa placeholders seguros donde todavia no hay logos o fotos reales.
