import { launchGame } from "../api/gamexaApi";
import { useOpenGameMutation } from "./gamesApiSlice";

// Helper to check if a game ID is from GameXA API
export const isGameXAGame = (gameId: string): boolean => {
  // Since we're now using GameXA API for all games, always return true
  return true;
};

// Function to launch a game from either API
export const launchGameFromAnyAPI = async (
  gameId: string, 
  playerId: number | string,
  openGameMutation: ReturnType<typeof useOpenGameMutation>[0]
) => {
  try {
    console.log(`Attempting to launch game ${gameId} for player ${playerId}`);
    
    // Try to launch the game using the open-game API
    const response = await openGameMutation({ gameId, demo: "0" }).unwrap();
    
    console.log("API response:", response);
    
    // Check if response and content exist before returning
    if (response && response.content) {
      // If content doesn't have the expected structure, create a standard structure
      if (!response.content.game || !response.content.game.url) {
        console.log("Response missing game or URL, attempting to normalize structure");
        // Create a standard structure for the response
        return {
          content: {
            game: {
              url: typeof response.content === 'object' && 'url' in response.content 
                ? (response.content as any).url 
                : "",
              iframe: "1",
              sessionId: typeof response.content === 'object' && 'token' in response.content
                ? (response.content as any).token 
                : ""
            }
          }
        };
      }
      return response;
    } else {
      throw new Error('Invalid response structure from game API');
    }
  } catch (error: any) {
    console.error('Error launching game:', error);
    
    // Provide more detailed error information
    let errorMessage = "Failed to launch game";
    
    if (error.data) {
      if (error.data.error) {
        errorMessage = error.data.error;
      }
      if (error.data.details) {
        console.error("Error details:", error.data.details);
    }
    }
    
    if (error.message) {
      errorMessage = error.message;
    }
    
    // Throw a more informative error
    throw new Error(errorMessage);
  }
}; 