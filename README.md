This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Reseñas de Farmacia Apotek

La portada enlaza a la ficha de Farmacia Apotek (San Lorenzo 207, Yerba Buena) en Google Maps.
Para mostrar las reseñas en la portada, creá un widget independiente de Google Reviews en Elfsight,
asociado a esa misma ficha. Seleccioná el orden «más recientes primero» y no filtres por puntuación.
Copiá el UUID del código de instalación (solo lo que sigue a elfsight-app-) en la variable
`NEXT_PUBLIC_APOTEK_ELFSIGHT_WIDGET_ID` de Vercel y volvé a compilar. Usá una Preview antes de producción.
Sin un UUID válido, la página solo muestra el enlace a Google y no carga ningún script de Elfsight.
No reutilices el widget de Esencial. Verificá en Preview la ficha, el orden y la carga en móvil.
Elfsight puede tardar hasta 72 horas en mostrar reseñas nuevas.
