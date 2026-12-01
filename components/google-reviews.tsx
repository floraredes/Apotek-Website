import Script from "next/script"
import { Libre_Baskerville } from "next/font/google"

const baskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", weight: ["700"] })
const apotekMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Farmacia+Apotek&query_place_id=ChIJRdomLjhDIpQRTznkZ8OGqTM"

export default function GoogleReviews() {
  const widgetId = process.env.NEXT_PUBLIC_APOTEK_ELFSIGHT_WIDGET_ID?.trim()
  const hasWidget = !!widgetId && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(widgetId)

  return (
    <section className="bg-white px-4 py-16" aria-labelledby="apotek-reviews-title">
      <div className="mx-auto max-w-5xl text-center">
        <h2 id="apotek-reviews-title" className={`mb-4 text-3xl font-bold text-[#246142] ${baskerville.className}`}>
          Opiniones sobre Farmacia Apotek
        </h2>
        <p className="mb-6">Conocé lo que cuentan quienes nos visitaron en Yerba Buena.</p>
        {hasWidget && (
          <div className="mb-6">
            <Script id="apotek-elfsight" src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
            <div className={`elfsight-app-${widgetId}`} data-elfsight-app-lazy />
          </div>
        )}
        <a
          href={apotekMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md bg-[#246142] px-6 py-3 font-medium text-white hover:bg-[#19492f]"
        >
          Ver reseñas en Google
        </a>
      </div>
    </section>
  )
}
