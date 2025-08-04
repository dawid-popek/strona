import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scissors, Palette, Sparkles, Wand2, Leaf, Crown, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const services = [
    {
      icon: Scissors,
      title: "Strzyżenie Damskie",
      description: "Profesjonalne strzyżenie dopasowane do kształtu Twojej twarzy i stylu życia. Od klasycznych cięć po nowoczesne trendy.",
      price: "od 60 zł",
      featured: false
    },
    {
      icon: Palette,
      title: "Koloryzacja",
      description: "Zmiana koloru, pasemka, balayage, ombre. Używamy najwyższej jakości farb dbających o kondycję włosów.",
      price: "od 120 zł",
      featured: false
    },
    {
      icon: Sparkles,
      title: "Pielęgnacja Włosów",
      description: "Regenerujące zabiegi, maseczki, keratynowe prostowanie. Przywróć włosom zdrowy wygląd i blask.",
      price: "od 80 zł",
      featured: false
    },
    {
      icon: Wand2,
      title: "Stylizacja",
      description: "Eleganckie upięcia na specjalne okazje, codzienne stylizacje, układanie z użyciem profesjonalnych narzędzi.",
      price: "od 50 zł",
      featured: false
    },
    {
      icon: Leaf,
      title: "Konsultacje",
      description: "Profesjonalna analiza włosów, dobór odpowiednich zabiegów i produktów pielęgnacyjnych do domu.",
      price: "od 30 zł",
      featured: false
    },
    {
      icon: Crown,
      title: "Pakiety VIP",
      description: "Kompleksowa pielęgnacja: strzyżenie + koloryzacja + stylizacja + masaż głowy. Pełen relaks i transformacja.",
      price: "od 200 zł",
      featured: true
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-20 bg-white section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 animate-on-scroll"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
            Nasze Usługi
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Oferujemy kompleksowe usługi fryzjerskie dostosowane do Twoich indywidualnych potrzeb i stylu życia
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="animate-on-scroll"
            >
              <Card className={`h-full text-center service-card ${
                service.featured ? 'soft-gold/10 border-2 border-soft-gold/20' : 'light-gray'
              }`}>
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    service.featured ? 'soft-gold' : 'bg-[hsl(40,30%,70%)]/20'
                  }`}>
                    <service.icon className={`h-8 w-8 ${
                      service.featured ? 'text-white' : 'text-soft-gold'
                    }`} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-4" style={{ fontFamily: 'Lora, serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-charcoal/70 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="text-soft-gold font-semibold text-lg">
                    {service.price}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-12 animate-on-scroll"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            onClick={handleBookingClick}
            className="soft-gold hover:bg-[hsl(40,35%,65%)] text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl btn-primary-enhanced transition-all duration-300"
          >
            <Calendar className="mr-3 h-5 w-5" />
            Zarezerwuj termin
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
