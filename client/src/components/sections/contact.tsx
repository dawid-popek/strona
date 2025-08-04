import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, Calendar, ExternalLink, Navigation } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const handleDirectionsClick = () => {
    window.open("https://maps.google.com/search/Zgierz+ul.+Przykładowa+15", "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-12 sm:py-20 bg-white section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 animate-on-scroll"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
            Kontakt
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Skontaktuj się z nami i umów wizytę. Jesteśmy tu, aby zadbać o Twoje włosy
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div 
            className="space-y-8 animate-on-scroll"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="light-gray">
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
                  Informacje kontaktowe
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[hsl(40,30%,70%)]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-soft-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">Adres</h4>
                      <p className="text-charcoal/70">ul. Przykładowa 15<br />95-100 Zgierz</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[hsl(40,30%,70%)]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-soft-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">Telefon</h4>
                      <p className="text-charcoal/70">+48 123 456 789</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[hsl(40,30%,70%)]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-soft-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">Godziny otwarcia</h4>
                      <div className="text-charcoal/70 space-y-1">
                        <p>Poniedziałek - Piątek: 9:00 - 18:00</p>
                        <p>Sobota: 9:00 - 15:00</p>
                        <p>Niedziela: Zamknięte</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[hsl(40,30%,70%)]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-5 w-5 text-soft-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal mb-1">Rezerwacje</h4>
                      <p className="text-charcoal/70 mb-3">Umów wizytę online przez Booksy</p>
                      <Button
                        onClick={handleBookingClick}
                        className="soft-gold hover:bg-[hsl(40,35%,65%)] text-white text-sm font-bold rounded-full btn-primary-enhanced shadow-lg transition-all duration-300"
                        size="sm"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Booksy Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            className="animate-on-scroll"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="light-gray h-full">
              <CardContent className="p-8">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
                  Znajdź nas
                </h3>
                <div className="bg-gray-300 rounded-xl h-80 flex items-center justify-center mb-6">
                  <div className="text-center text-charcoal/60">
                    <MapPin className="h-12 w-12 mx-auto mb-4" />
                    <p className="font-semibold">Mapa Google</p>
                    <p className="text-sm">ul. Przykładowa 15, 95-100 Zgierz</p>
                  </div>
                </div>
                <div className="text-center">
                  <Button
                    onClick={handleDirectionsClick}
                    variant="outline"
                    className="bg-white text-soft-gold border-soft-gold hover:shadow-lg btn-primary-enhanced transition-all duration-300 px-6 py-3 rounded-full"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Pokaż drogę
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
