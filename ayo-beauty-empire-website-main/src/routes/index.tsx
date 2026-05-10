import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { WhyUs } from "@/components/site/WhyUs";
import { Testimonials } from "@/components/site/Testimonials";
import { Booking } from "@/components/site/Booking";
import { Location } from "@/components/site/Location";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AYO Beauty Empire — Premium Beauty Salon in Kubwa, Abuja" },
      {
        name: "description",
        content:
          "Premium beauty salon in Kubwa, Abuja offering lash extensions, acrylic nails, braids, frontal installation, dreadlocks, piercing and makeup. Book your appointment today.",
      },
      { name: "keywords", content: "beauty salon Kubwa Abuja, lash extensions Kubwa Abuja, acrylic nails Kubwa Abuja, braids salon Kubwa Abuja, frontal installation Abuja, makeup artist Abuja" },
      { property: "og:title", content: "AYO Beauty Empire — Premium Beauty Salon in Kubwa, Abuja" },
      { property: "og:description", content: "Lashes, nails, braids, frontals & glam. Premium beauty in Kubwa, Abuja." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Services />
      <Gallery />
      <WhyUs />
      <Testimonials />
      <Booking />
      <Location />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BeautySalon",
            name: "AYO Beauty Empire",
            image: "",
            address: { "@type": "PostalAddress", addressLocality: "Kubwa", addressRegion: "Abuja", addressCountry: "NG" },
            url: "https://ayobeautyempire.com",
            telephone: "+2348000000000",
            priceRange: "₦₦",
            openingHours: "Mo-Sa 09:00-20:00",
          }),
        }}
      />
    </main>
  );
}
