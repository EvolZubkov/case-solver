import { useEffect } from "react";
import { useRoute } from "wouter";
import { useGame, useGameMove, useStartGame } from "@/hooks/use-game";
import { GameCard } from "@/components/GameCard";
import { CaseCard } from "@/components/CaseCard";
import { ResultOverlay } from "@/components/ResultOverlay";
import type { GameState } from "@shared/schema";
import { LayoutDashboard, Layers } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function GamePage() {
  const [match, params] = useRoute("/game/:id");
  const gameId = parseInt(params?.id || "0");
  
  const { data: game, isLoading, error } = useGame(gameId);
  const { mutate: makeMove, isPending: isMoving } = useGameMove();
  const { mutate: restartGame } = useStartGame();

  if (isLoading) return <GameLoading />;
  if (error || !game) return <GameError />;

  const gameState = game.gameState as unknown as GameState;
  const { currentCase, hand, solvedCount, deck } = gameState;
  
  const handleCardClick = (cardId: number) => {
    if (isMoving || game.isOver) return;
    makeMove({ gameId, cardId });
  };

  const result = game.result as "win" | "loss" | undefined;
  const overlayResult = game.isOver ? (result || "loss") : "active";

  return (
    <div className="min-h-screen bg-secondary/30 flex flex-col relative overflow-hidden">
      
      {/* Result Overlay */}
      <ResultOverlay result={overlayResult} onRestart={() => restartGame()} />

      {/* Header / Stats */}
      <header className="px-6 py-4 flex items-center justify-between bg-white/50 backdrop-blur-md border-b sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg shadow-primary/20">
            G
          </div>
          <span className="font-display font-bold text-lg hidden sm:inline-block">Game #{gameId}</span>
        </div>

        <div className="flex gap-4 md:gap-8">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Solved</span>
            <div className="flex items-center gap-1.5 font-display font-bold text-xl text-green-600">
              <LayoutDashboard className="w-5 h-5" />
              {solvedCount}
            </div>
          </div>
          
          <div className="w-px h-10 bg-border" />
          
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Deck</span>
            <div className="flex items-center gap-1.5 font-display font-bold text-xl text-primary">
              <Layers className="w-5 h-5" />
              {deck.length}
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-4 md:p-8 gap-8 md:gap-12">
        
        {/* The Problem (Case) */}
        <div className="flex-1 flex items-center justify-center min-h-[300px]">
          {currentCase ? (
            <CaseCard currentCase={currentCase} />
          ) : (
             <div className="text-center text-muted-foreground animate-pulse">
               Calculating next situation...
             </div>
          )}
        </div>

        {/* The Hand */}
        <div className="relative z-10">
          <div className="absolute -top-12 left-0 right-0 text-center pointer-events-none">
            <span className="bg-foreground text-background px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
              Choose Your Solution
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-6 pb-8 md:pb-12 perspective-1000">
            {hand.map((card, idx) => (
              <div key={card.id} className="relative group">
                <GameCard 
                  index={idx}
                  card={card} 
                  onClick={() => handleCardClick(card.id)}
                  disabled={isMoving || game.isOver}
                />
              </div>
            ))}
            
            {hand.length === 0 && !game.isOver && (
              <div className="text-muted-foreground font-hand text-xl">
                No cards left!
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function GameLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-secondary/30">
      <div className="h-20 bg-white/50 border-b" />
      <div className="flex-1 p-8 flex flex-col items-center justify-center gap-12">
        <Skeleton className="w-full max-w-md h-64 rounded-2xl" />
        <div className="flex gap-4">
          <Skeleton className="w-32 h-48 rounded-xl" />
          <Skeleton className="w-32 h-48 rounded-xl" />
          <Skeleton className="w-32 h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function GameError() {
  const { mutate: restart } = useStartGame();
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-secondary/30">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center space-y-4">
        <h2 className="text-2xl font-bold font-display text-destructive">Game Not Found</h2>
        <p className="text-muted-foreground">We couldn't load this game. It might have ended or expired.</p>
        <Button onClick={() => restart()} className="w-full">Start New Game</Button>
      </div>
    </div>
  );
}
