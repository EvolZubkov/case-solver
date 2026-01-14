import { motion } from "framer-motion";
import type { Card } from "@shared/schema";
import { cn } from "@/lib/utils";

interface GameCardProps {
  card: Card;
  onClick?: () => void;
  disabled?: boolean;
  index?: number;
}

export function GameCard({ card, onClick, disabled, index = 0 }: GameCardProps) {
  return (
    <motion.button
      layoutId={`card-${card.id}`}
      initial={{ opacity: 0, y: 50, rotate: -5 + Math.random() * 10 }}
      animate={{ opacity: 1, y: 0, rotate: (index - 2) * 3 }} // Fan effect
      whileHover={{ 
        y: -30, 
        rotate: 0, 
        scale: 1.05,
        zIndex: 10,
        transition: { duration: 0.2 } 
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative w-36 h-52 md:w-44 md:h-64 rounded-xl p-4 md:p-6",
        "bg-white border-2 border-border shadow-lg",
        "flex flex-col justify-between items-center text-center",
        "cursor-pointer select-none transition-colors",
        "hover:border-primary/50 hover:shadow-primary/10",
        disabled && "opacity-50 cursor-not-allowed grayscale",
      )}
    >
      {/* Decorative top pattern */}
      <div className="absolute top-2 left-2 right-2 h-1 rounded-full bg-gradient-to-r from-primary/20 to-accent/20" />

      <div className="flex-1 flex items-center justify-center">
        <p className="font-hand font-bold text-lg md:text-xl leading-tight text-foreground">
          {card.content}
        </p>
      </div>
      
      {/* Card Tag/Type indicator */}
      <div className="mt-2 text-[10px] md:text-xs font-bold tracking-wider text-muted-foreground uppercase">
        Solution Card
      </div>
      
      {/* Bottom decorative element */}
      <div className="absolute bottom-2 w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] text-primary font-bold">
        {card.id}
      </div>
    </motion.button>
  );
}
