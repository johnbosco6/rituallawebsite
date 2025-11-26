"use client"

import { useLocale } from "next-intl"

const content = {
    en: {
        title: "Beauty & Wellness Services Across Poland, France, and USA",
        sections: [
            {
                heading: "Professional Beauty Services in Poland",
                text: "Discover top-rated beauty salons, personal trainers, and wellness centers across Warsaw, Krakow, and other major Polish cities. Ritualla connects you with certified professionals offering hair styling, nail art, massage therapy, and fitness training."
            },
            {
                heading: "Premium Wellness in France",
                text: "Experience luxury beauty and wellness services in Paris, Lyon, and throughout France. From high-end spas to expert personal trainers, find the perfect match for your selfcare routine with Ritualla's trusted network of professionals."
            },
            {
                heading: "Top-Rated Services in the USA",
                text: "Book appointments with leading beauty and fitness professionals across New York, Los Angeles, and major US cities. Whether you need a haircut, facial, massage, or personal training session, Ritualla makes it easy to find and book the best services near you."
            }
        ]
    },
    pl: {
        title: "Usługi Beauty & Wellness w Polsce, Francji i USA",
        sections: [
            {
                heading: "Profesjonalne Usługi Beauty w Polsce",
                text: "Odkryj najlepiej oceniane salony piękności, trenerów personalnych i centra wellness w Warszawie, Krakowie i innych dużych polskich miastach. Ritualla łączy Cię z certyfikowanymi profesjonalistami oferującymi stylizację włosów, manicure, masaże i treningi fitness."
            },
            {
                heading: "Premium Wellness we Francji",
                text: "Doświadcz luksusowych usług beauty i wellness w Paryżu, Lyonie i całej Francji. Od ekskluzywnych spa po ekspertów trenerów personalnych - znajdź idealne dopasowanie dla swojej rutyny selfcare z zaufaną siecią profesjonalistów Ritualla."
            },
            {
                heading: "Najwyżej Oceniane Usługi w USA",
                text: "Rezerwuj wizyty u wiodących profesjonalistów beauty i fitness w Nowym Jorku, Los Angeles i głównych miastach USA. Czy potrzebujesz fryzjera, zabiegu na twarz, masażu czy sesji z trenerem personalnym, Ritualla ułatwia znalezienie i rezerwację najlepszych usług w Twojej okolicy."
            }
        ]
    },
    fr: {
        title: "Services de Beauté & Bien-être en Pologne, France et USA",
        sections: [
            {
                heading: "Services de Beauté Professionnels en Pologne",
                text: "Découvrez les salons de beauté, les entraîneurs personnels et les centres de bien-être les mieux notés à Varsovie, Cracovie et dans d'autres grandes villes polonaises. Ritualla vous met en relation avec des professionnels certifiés proposant coiffure, nail art, massothérapie et entraînement fitness."
            },
            {
                heading: "Bien-être Premium en France",
                text: "Découvrez des services de beauté et de bien-être de luxe à Paris, Lyon et dans toute la France. Des spas haut de gamme aux entraîneurs personnels experts, trouvez la solution parfaite pour votre routine de soins personnels avec le réseau de professionnels de confiance de Ritualla."
            },
            {
                heading: "Services les Mieux Notés aux USA",
                text: "Prenez rendez-vous avec les meilleurs professionnels de la beauté et du fitness à New York, Los Angeles et dans les grandes villes américaines. Que vous ayez besoin d'une coupe de cheveux, d'un soin du visage, d'un massage ou d'une séance d'entraînement personnel, Ritualla facilite la recherche et la réservation des meilleurs services près de chez vous."
            }
        ]
    }
}

export function SEOContent() {
    const locale = useLocale() as 'en' | 'pl' | 'fr'
    const localeContent = content[locale]

    return (
        <section className="py-16 bg-gray-50">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl font-bold text-brand-dark mb-8 text-center">
                    {localeContent.title}
                </h2>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {localeContent.sections.map((section, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="text-xl font-semibold text-brand-dark mb-4">
                                {section.heading}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {section.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
