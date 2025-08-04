import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navItems = [
    { id: 'hero', label: 'Start' },
    { id: 'about', label: 'O nas' },
    { id: 'services', label: 'Usługi' },
    { id: 'gallery', label: 'Galeria' },
    { id: 'contact', label: 'Kontakt' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-warm-beige/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-charcoal" style={{ fontFamily: 'Lora, serif' }}>
              M&M Studio
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-charcoal hover:text-soft-gold px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Booksy Button */}
          <div className="hidden md:block">
            <Button
              onClick={handleBookingClick}
              className="soft-gold hover:bg-[hsl(40,35%,65%)] text-white font-bold px-6 py-2 rounded-full btn-primary-enhanced transition-all duration-300"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Booksy
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-soft-gold inline-flex items-center justify-center p-2 rounded-md transition-colors duration-200"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -10 }}
        transition={{ duration: 0.2 }}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-b border-warm-beige/20">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-charcoal hover:text-soft-gold block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 pb-2">
            <Button
              onClick={handleBookingClick}
              className="soft-gold hover:bg-[hsl(40,35%,65%)] text-white font-bold px-6 py-2 rounded-full btn-primary-enhanced transition-all duration-300 w-full"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Umów wizytę - Booksy
            </Button>
          </div>
        </div>
      </motion.div>
    </nav>
  );
}