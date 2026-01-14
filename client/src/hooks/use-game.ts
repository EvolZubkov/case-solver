import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Game, GameState } from "@shared/schema";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

// Fetch game state
export function useGame(id: number) {
  return useQuery({
    queryKey: [api.game.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.game.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) throw new Error("Game not found");
      if (!res.ok) throw new Error("Failed to fetch game");
      return api.game.get.responses[200].parse(await res.json());
    },
    enabled: !!id && !isNaN(id),
  });
}

// Start a new game
export function useStartGame() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.game.start.path, {
        method: api.game.start.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to start game");
      return api.game.start.responses[200].parse(await res.json());
    },
    onSuccess: (game) => {
      setLocation(`/game/${game.id}`);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not start the game. Please try again.",
        variant: "destructive",
      });
    },
  });
}

// Make a move
export function useGameMove() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ gameId, cardId }: { gameId: number; cardId: number }) => {
      const payload = { gameId, cardId };
      const validated = api.game.move.input.parse(payload);
      
      const res = await fetch(api.game.move.path, {
        method: api.game.move.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Game or card not found");
        throw new Error("Failed to make move");
      }
      
      return api.game.move.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      // Optimistically update the game state
      queryClient.setQueryData([api.game.get.path, data.game.id], data.game);
      
      // Show feedback based on success/failure of the matching logic
      // Note: The move itself was successful (API call), but the logic might say "Wrong card"
      // In this app design, the API returns { success: boolean, game, message }
      // where success indicates if the card matched the case.
      
      if (!data.success) {
        toast({
          title: "Wrong Answer!",
          description: data.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Correct!",
          description: "Well done, that's the right solution.",
          className: "bg-green-600 text-white border-none",
        });
      }
    },
    onError: (err) => {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    },
  });
}
