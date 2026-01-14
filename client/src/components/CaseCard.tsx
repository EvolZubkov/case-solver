import { motion, AnimatePresence } from "framer-motion";
import type { Case } from "@shared/schema";
import { AlertCircle } from "lucide-react";

interface CaseCardProps {
  currentCase: Case | null;
}

export function CaseCard({ currentCase }: CaseCardProps) {
  if (!currentCase) return null;

  return (
    <div className="perspective-1000 w-full max-w-md mx-auto h-48 md:h-64 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCase.id}
          initial={{ opacity: 0, rotateX: 90 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: -90 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="w-full h-full rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 md:p-8 shadow-2xl shadow-black/20 border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden">
            
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
            
            {/* Icon Header */}
            <div className="bg-white/10 p-3 rounded-full mb-4 backdrop-blur-sm shadow-inner">
              <AlertCircle className="w-6 h-6 md:w-8 md:h-8 text-yellow-400" />
            </div>

            <h3 className="font-display text-sm uppercase tracking-widest text-yellow-400/80 mb-2">Current Situation</h3>
            
            <p className="font-display font-bold text-xl md:text-3xl leading-snug relative z-10 text-shadow-sm">
              "{currentCase.content}"
            </p>

            <div className="absolute bottom-4 right-4 text-xs text-white/30 font-mono">
              CASE #{currentCase.id}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
