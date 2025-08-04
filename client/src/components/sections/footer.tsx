import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export default function Footer() {
  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4" style={{ fontFamily: 'Lora, serif' }}>
              M&M Studio
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Profesjonalny salon fryzjerski w Zgierzu, gdzie każda wizyta to wyjątkowe doświadczenie pełne relaksu i profesjonalnej opieki.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Szybkie linki</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection("about")}
                className="block text-gray-300 hover:text-soft-gold transition-colors text-left"
              >
                O nas
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="block text-gray-300 hover:text-soft-gold transition-colors text-left"
              >
                Usługi
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="block text-gray-300 hover:text-soft-gold transition-colors text-left"
              >
                Galeria
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block text-gray-300 hover:text-soft-gold transition-colors text-left"
              >
                Kontakt
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Umów wizytę</h4>
            <p className="text-gray-300 mb-4">Skorzystaj z naszego systemu rezerwacji online</p>
            <Button
              onClick={handleBookingClick}
              className="soft-gold hover:bg-[hsl(40,35%,65%)] text-white font-bold rounded-full btn-primary-enhanced shadow-lg transition-all duration-300"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Booksy
            </Button>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 M&M Studio Mariola Iskrzyńska. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
}
