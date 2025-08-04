import { Button } from "@/components/ui/button";
import { Calendar, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface BooksyButtonProps {
  variant?: "primary" | "outline";
  size?: "sm" | "default" | "lg";
  className?: string;
  children?: React.ReactNode;
  showIcon?: boolean;
}

export default function BooksyButton({ 
  variant = "primary", 
  size = "default", 
  className = "", 
  children,
  showIcon = true 
}: BooksyButtonProps) {
  const handleBookingClick = () => {
    window.open("https://booksy.com", "_blank", "noopener,noreferrer");
  };

  const baseClasses = "btn-primary-enhanced font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300";
  
  const variantClasses = {
    primary: "soft-gold hover:bg-[hsl(40,35%,65%)] text-white",
    outline: "bg-white text-soft-gold border-soft-gold hover:shadow-lg border-2"
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-8 py-4 text-base",
    lg: "px-10 py-5 text-lg sm:text-xl"
  };

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Button
        onClick={handleBookingClick}
        variant={variant === "outline" ? "outline" : "default"}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      >
        {showIcon && (variant === "primary" ? 
          <Calendar className="mr-3 h-5 w-5" /> : 
          <ExternalLink className="mr-2 h-4 w-4" />
        )}
        {children || "Umów wizytę przez Booksy"}
      </Button>
    </motion.div>
  );
}