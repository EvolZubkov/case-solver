import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { Trophy, Frown, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface ResultOverlayProps {
  result: "win" | "loss" | "active";
  onRestart: () => void;
}

export function ResultOverlay({ result, onRestart }: ResultOverlayProps) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (result === "win") {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  }, [result]);

  if (result === "active") return null;

  const isWin = result === "win";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md w-full bg-background rounded-3xl p-8 shadow-2xl text-center border-4 border-white/20"
      >
        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${isWin ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          {isWin ? <Trophy className="w-12 h-12" /> : <Frown className="w-12 h-12" />}
        </div>

        <h2 className="font-display text-4xl font-black mb-2 text-foreground">
          {isWin ? "You are Clever!" : "Total Disaster!"}
        </h2>
        
        <p className="text-muted-foreground mb-8 text-lg font-body">
          {isWin 
            ? "You solved every case with perfect logic. The world is safe thanks to you." 
            : "You ran out of solution cards! It seems this case was too much to handle."}
        </p>

        <div className="space-y-3">
          <Button 
            onClick={onRestart} 
            size="lg" 
            className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all rounded-xl"
          >
            <RefreshCw className="mr-2 w-5 h-5" />
            Play Again
          </Button>
          
          <Button 
            onClick={() => setLocation("/")} 
            variant="ghost" 
            size="lg"
            className="w-full h-14 rounded-xl hover:bg-muted"
          >
            <Home className="mr-2 w-5 h-5" />
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
