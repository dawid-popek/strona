import { Button } from "@/components/ui/button";
import { Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxOpen]);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Wnętrze salonu M&M Studio"
    },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Efekt koloryzacji włosów"
    },
    {
      src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Stylizacja włosów w trakcie"
    },
    {
      src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Recepcja salonu"
    },
    {
      src: "https://images.unsplash.com/photo-1610932029099-4b9c6775a4e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Efekt stylizacji kręconych włosów"
    },
    {
      src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Przestrzeń robocza salonu"
    }
  ];

  return (
    <>
      <section id="gallery" className="py-12 sm:py-20 warm-beige section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16 animate-on-scroll"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          ref={ref}
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6" style={{ fontFamily: 'Lora, serif' }}>
            Galeria
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Zajrzyj do naszego studia i zobacz efekty naszej pracy - każda metamorfoza to nasza pasja
          </p>
        </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="animate-on-scroll"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="rounded-xl shadow-lg w-full h-64 object-cover gallery-image"
                />
              </motion.div>
            ))}
          </div>

        <motion.div 
          className="text-center mt-12 animate-on-scroll"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-charcoal/70 mb-6">Chcesz zobaczyć więcej naszych prac?</p>
            <Button
              onClick={handleBookingClick}
              variant="outline"
              className="bg-white text-soft-gold border-soft-gold hover:shadow-lg btn-primary-enhanced transition-all duration-300 px-6 py-3 rounded-full"
            >
              <Images className="mr-2 h-4 w-4" />
              Sprawdź nasz profil
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <div className={`lightbox-overlay ${lightboxOpen ? 'active' : ''}`} onClick={closeLightbox}>
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <X />
          </button>
          <button className="lightbox-nav lightbox-prev" onClick={prevImage}>
            <ChevronLeft />
          </button>
          <img 
            src={galleryImages[currentImageIndex]?.src}
            alt={galleryImages[currentImageIndex]?.alt}
            className="lightbox-image"
          />
          <button className="lightbox-nav lightbox-next" onClick={nextImage}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </>
  );
}
