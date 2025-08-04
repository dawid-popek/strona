import BooksyButton from "@/components/booksy-button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      >
        <div className="absolute inset-0 bg-white/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto">
        <motion.h1 
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal mb-6"
          style={{ fontFamily: 'Lora, serif' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          M&M Studio<br />
          <span className="text-soft-gold">Mariola Iskrzyńska</span>
        </motion.h1>
        
        <motion.p 
          className="text-xl sm:text-2xl text-charcoal mb-8 font-light hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Twoje włosy w dobrych rękach
        </motion.p>
        
        <motion.p 
          className="text-base sm:text-lg text-charcoal/80 mb-10 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Profesjonalny salon fryzjerski w Zgierzu, gdzie każda wizyta to wyjątkowe doświadczenie pełne relaksu i profesjonalnej opieki nad Twoimi włosami.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <BooksyButton size="lg" />
        </motion.div>
      </div>
    </section>
  );
}
