import { Button } from "@/components/ui/button";
import { UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  return (
    <section id="about" className="py-12 sm:py-20 warm-beige section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center" ref={ref}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="animate-on-scroll"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
              O nas
            </h2>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              <p className="text-lg">
                Witamy w M&M Studio! Jestem Mariola Iskrzyńska, pasjonatka fryzjerstwa z wieloletnim doświadczeniem w branży beauty. Mój salon to miejsce, gdzie profesjonalizm spotyka się z osobistym podejściem do każdego klienta.
              </p>
              <p>
                Wierzę, że piękne włosy to podstawa dobrego samopoczucia. Dlatego w moim studio każda wizyta to nie tylko profesjonalna stylizacja, ale także chwila relaksu w przyjaznej atmosferze. Wykorzystuję najwyższej jakości kosmetyki i najnowsze techniki, aby zapewnić Państwu najlepsze rezultaty.
              </p>
              <p>
                Nasze wnętrze zostało zaprojektowane z myślą o komforcie i spokoju - jasne kolory, naturalne materiały i dbałość o każdy detal tworzą przestrzeń, w której możesz się zrelaksować i cieszyć profesjonalną opieką.
              </p>
            </div>
            <div className="mt-8">
              <Button
                onClick={handleBookingClick}
                variant="outline"
                className="bg-white text-soft-gold border-soft-gold hover:shadow-lg btn-primary-enhanced transition-all duration-300 px-6 py-3 rounded-full"
              >
                <UserCheck className="mr-2 h-4 w-4" />
                Poznaj mnie bliżej
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="animate-on-scroll"
          >
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Mariola Iskrzyńska pracująca w salonie" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
