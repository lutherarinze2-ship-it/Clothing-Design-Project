import { Button } from "@/app/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1715541448446-3369e1cc0ee9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBzdHVkaW98ZW58MXx8fHwxNzY4OTc5NTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')"
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-5xl md:text-7xl mb-6 text-center max-w-4xl">
          Redefining Fashion Through Design
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-center max-w-2xl opacity-90">
          Where creativity meets craftsmanship. Discover our latest collections.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Button size="lg" className="bg-white text-black hover:bg-gray-100">
            Explore Collections
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
            Our Story
          </Button>
        </div>
      </div>
    </div>
  );
}
