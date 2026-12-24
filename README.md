# Dominium Makeup

Página de "Próximamente" de **Dominium Makeup**, maquillaje importado en Morelia,
hecha en colaboración con [Estudio Binario Mx](https://estudiobinariomx.com/).

Es una página estática en Cloudflare Workers. No usa base de datos ni necesita compilarse.

## Verla en tu computadora

```bash
npx wrangler@4 dev
```

## Publicar

En Cloudflare, **Workers & Pages > Create > Import a repository**, elige este repositorio:

| Campo | Valor |
| --- | --- |
| Project name | `dominium-makeup` |
| Build command | (vacío) |
| Deploy command | `npx wrangler@4 deploy` |

Cada `push` a `main` se publica solo.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `public/index.html` | Textos, estilos y animaciones |
| `public/img/` | Imágenes |
| `public/og.jpg` | Imagen que aparece al compartir el enlace |
| `worker.js` | Datos para compartir el enlace |
| `wrangler.jsonc` | Configuración de Cloudflare |
