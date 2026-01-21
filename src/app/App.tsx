import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { CollectionCard } from "@/app/components/CollectionCard";
import { About } from "@/app/components/About";
import { Gallery } from "@/app/components/Gallery";
import { Footer } from "@/app/components/Footer";

export default function App() {
  const collections = [
    {
      title: "Spring/Summer 2026",
      description: "Light, breezy designs perfect for the warmer seasons",
      imageUrl: "https://images.unsplash.com/photo-1604644401890-0bd678c83788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzY4OTEwNTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Urban Essentials",
      description: "Timeless pieces for the modern city lifestyle",
      imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbnxlbnwxfHx8fDE3Njg5NjY5ODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Limited Edition",
      description: "Exclusive designs crafted in small quantities",
      imageUrl: "https://images.unsplash.com/photo-1553544260-f87e671974ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDF8fHx8MTc2ODkxNTI3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      <section id="collections" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Our Collections</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our carefully curated collections designed for the modern individual
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <CollectionCard
                key={index}
                title={collection.title}
                description={collection.description}
                imageUrl={collection.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <About />
      </section>

      <section id="designs">
        <Gallery />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}
