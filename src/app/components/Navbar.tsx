import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl tracking-wider">ATELIER</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#collections" className="hover:text-gray-600 transition-colors">Collections</a>
            <a href="#about" className="hover:text-gray-600 transition-colors">About</a>
            <a href="#designs" className="hover:text-gray-600 transition-colors">Designs</a>
            <a href="#contact" className="hover:text-gray-600 transition-colors">Contact</a>
            <Button variant="default">Shop Now</Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#collections" className="hover:text-gray-600 transition-colors">Collections</a>
            <a href="#about" className="hover:text-gray-600 transition-colors">About</a>
            <a href="#designs" className="hover:text-gray-600 transition-colors">Designs</a>
            <a href="#contact" className="hover:text-gray-600 transition-colors">Contact</a>
            <Button variant="default" className="w-full">Shop Now</Button>
          </div>
        )}
      </div>
    </nav>
  );
}
