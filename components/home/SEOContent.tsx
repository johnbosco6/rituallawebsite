"use client"

const content = {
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
}

export function SEOContent() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl font-bold text-brand-dark mb-8 text-center">
                    {content.title}
                </h2>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {content.sections.map((section, index) => (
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
