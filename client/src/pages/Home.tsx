import { Button } from "@/components/ui/button";
import { useStartGame } from "@/hooks/use-game";
import { Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { mutate: startGame, isPending } = useStartGame();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-background to-background">
      
      {/* Background decoration */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full text-center space-y-8 z-10"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border shadow-sm text-sm font-semibold text-primary mb-4 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span className="font-display tracking-wide">THE ULTIMATE BRAIN TEASER</span>
          </div>
          
          <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter text-foreground leading-none">
            Case <span className="text-primary">&</span><br/>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Solution</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Match the perfect solution card to the tricky situation. Prove you're a genius, or run out of cards trying.
          </p>
        </div>

        <div className="pt-8">
          <Button 
            onClick={() => startGame()} 
            disabled={isPending}
            className="h-20 px-12 text-2xl rounded-2xl font-black bg-foreground hover:bg-foreground/90 text-white shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
                Loading...
              </span>
            ) : (
              <span className="flex items-center gap-3">
                START GAME
                <Play className="w-6 h-6 fill-current group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </Button>
        </div>
        
        <div className="grid grid-cols-3 gap-4 pt-12 opacity-50">
           {/* Decorative mini-cards */}
           {[1, 2, 3].map((i) => (
             <motion.div 
               key={i}
               initial={{ y: 0 }}
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, delay: i, repeat: Infinity, ease: "easeInOut" }}
               className="h-32 rounded-lg bg-white border-2 border-dashed border-gray-200" 
             />
           ))}
        </div>
      </motion.div>
    </div>
  );
}
