import { EstimateSection } from "@/components/estimate-section"
import { PremiumBackButton } from "@/components/premium-back-button"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Back Button */}
      <PremiumBackButton href="/" />

      {/* Hero Section - Added extra padding at the top for header space */}
      <section className="w-full mt-16 pt-24 pb-6 sm:pt-28 md:pt-32 md:pb-10 lg:pt-32 lg:pb-8 bg-gradient-to-b from-black via-primary-900 to-secondary-800 text-gray-300">
        {/* Your content goes here */}
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Start a Free Conversation</h1>
              <p className="max-w-[700px] text-gray-300 md:text-xl/relaxed">
                Have a project in mind? We'd love to hear from you. Fill out the form below and we'll get back to you as
                soon as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <EstimateSection />

      {/* Map Section - Using OpenStreetMap instead of Google Maps */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-lg overflow-hidden h-[400px] w-full border shadow-sm">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.4500%2C28.4500%2C77.5500%2C28.5500&layer=mapnik&marker=28.4963%2C77.5030"
                style={{ border: 0 }}
                title="Nikosta Office Location"
              ></iframe>
              <div className="mt-2 text-center">
                <a
                  href="https://www.openstreetmap.org/?mlat=28.4963&mlon=77.5030#map=13/28.4963/77.5030"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-black underline"
                >
                  View Larger Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
