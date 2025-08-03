/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useFetchGamesListQuery } from "@/lib/features/gamesApiSlice";
import { useGames } from "@/lib/store.zustond";
import { useEffect, useState } from "react";
import { fetchAllGames, convertGameXAToAppFormat } from "@/lib/api/gamexaApi";
import { Categories, GamesList } from "@/types/game";

const GamesLoader = () => {
  const { data: data, isLoading, error: apiError } = useFetchGamesListQuery();
  const [gamexaGames, setGamexaGames] = useState<any>(null);
  const [gamexaLoading, setGamexaLoading] = useState(true);
  const [gamexaError, setGamexaError] = useState<any>(null);

  const { setLoading, setGames } = useGames((state) => state);

  // Fetch games from GameXA API
  useEffect(() => {
    const getGamexaGames = async () => {
      try {
        console.log("Fetching GameXA games...");
        const gamesData = await fetchAllGames();
        console.log(`GameXA games fetched successfully: ${gamesData.games?.length || 0} games`);
        setGamexaGames(gamesData);
        setGamexaError(null);
      } catch (error) {
        console.error("Error fetching GameXA games:", error);
        setGamexaError(error);
      } finally {
        setGamexaLoading(false);
      }
    };

    getGamexaGames();
  }, []);

  // Combine games from both APIs or use just GameXA games if original API fails
  useEffect(() => {
    // If GameXA games are loaded
    if (gamexaGames && !gamexaLoading && !gamexaError) {
      try {
        // Convert GameXA games to app format
        const formattedGamexaGames = convertGameXAToAppFormat(gamexaGames);
        console.log(`Converted ${formattedGamexaGames.length} GameXA games to app format`);
        
        // Create provider categories from GameXA games
        const providerGames: Record<string, any[]> = {};
        
        formattedGamexaGames.forEach(game => {
          const provider = game.title;
          if (!providerGames[provider]) {
            providerGames[provider] = [];
          }
          providerGames[provider].push(game);
        });
        
        // Log category counts for debugging
        Object.keys(providerGames).forEach(provider => {
          console.log(`Provider ${provider}: ${providerGames[provider].length} games`);
        });
        
        // If original API data is available, combine them
        if (data && !isLoading) {
          const combinedGames: GamesList = {
            ...data.gamesList,
            ...providerGames
          };
          
          console.log("Setting combined games:", Object.keys(combinedGames).length, "providers");
          setLoading(false);
          setGames(combinedGames);
        } 
        // If original API failed but we have GameXA games, use only GameXA games
        else if (apiError || (!data && !isLoading)) {
          console.log("Original API failed, using only GameXA games:", Object.keys(providerGames).length, "providers");
          setLoading(false);
          setGames(providerGames as unknown as GamesList);
        }
      } catch (error) {
        console.error("Error processing GameXA games:", error);
      }
    }
    // If original API data is available but no GameXA games
    else if (data && !isLoading) {
      console.log("Setting only original API games");
      setLoading(false);
      setGames(data.gamesList);
    }
    // If both APIs failed
    else if ((apiError || (!data && !isLoading)) && (gamexaError || (!gamexaGames && !gamexaLoading))) {
      console.log("Both APIs failed, setting empty games list");
      console.error("Original API error:", apiError);
      console.error("GameXA API error:", gamexaError);
      setLoading(false);
      setGames({} as GamesList);
    }
  }, [data, isLoading, apiError, gamexaGames, gamexaLoading, gamexaError]);

  return null;
};

export default GamesLoader;
