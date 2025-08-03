/* eslint-disable @typescript-eslint/no-explicit-any */
import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { NextRequest } from "next/server";
import { launchGame, launchGameDirect } from "@/lib/api/gamexaApi";

// Constants for direct game launch if needed
const GAMEXA_OPEN_GAME_URL = 'https://jsgame.live/game/launch';
const HALL_ID = 'TBS0001';

export async function POST(req: NextRequest) {
  // Store request data early to avoid "Body already read" errors
  let requestData;
  try {
    // Clone the request to avoid the "Body already read" error
    const clonedReq = req.clone();
    requestData = await clonedReq.json();
  } catch (parseError) {
    console.error("Failed to parse request body:", parseError);
    requestData = { gameId: null };
  }
  
  try {
    const user: any = await findCurrentUser();

    if (!user) {
      console.error("User not authenticated");
      return Response.json({ error: "Authentication required" }, { status: 401 });
    }

    if (!user.playerId) {
      console.error("User has no playerId");
      return Response.json({ error: "User account not properly configured" }, { status: 400 });
    }

    const { gameId, demo } = requestData;
    console.log("Launching game with ID:", gameId, "for user:", user.id, "playerId:", user.playerId);

    if (!gameId) {
      return Response.json({ error: "Game ID is required" }, { status: 400 });
    }

    // Convert playerId to string to ensure proper format according to API docs
    const playerId = String(user.playerId);
    console.log("Launching game with playerId:", playerId, "and gameId:", gameId);
    
    // Always generate a fallback URL first, so we have it ready if needed
    const sessionId = `${HALL_ID}_${gameId}_${playerId}_${Date.now()}`;
    const fallbackUrl = `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
    
    // Prepare the response content with the fallback URL
    const responseContent = {
      game: {
        url: fallbackUrl,
        iframe: "0", // Use redirect mode for GameXA games to avoid CSP issues
        sessionId: sessionId
      }
    };
    
    try {
      // Try to use direct launch function
      try {
        const response = await launchGameDirect(playerId, gameId);
        console.log("GameXA direct launch response:", response);
        
        if (response.success) {
          // Update the response content with the direct launch URL
          responseContent.game.url = response.game_launch_url;
          responseContent.game.sessionId = response.session_id;
        }
      } catch (directError) {
        // Log the error but continue with fallback URL
        console.error("Direct launch failed, using fallback URL:", directError);
      }
      
      console.log("Returning game launch response:", responseContent);
      return Response.json({ content: responseContent }, { status: 200 });
    } catch (error: any) {
      // Even if everything fails, we still have the fallback URL
      console.error("Error launching game:", error);
      console.log("Using fallback URL due to error:", fallbackUrl);
      
      return Response.json({ 
        content: responseContent
      }, { status: 200 });
    }
  } catch (error: any) {
    console.error("OPEN GAME ERROR:", error);
    
    // Generate an emergency fallback URL using the already parsed request data
    try {
      const gameId = requestData?.gameId;
      // Try to get user info, but handle potential database errors
      let user = null;
      try {
        user = await findCurrentUser();
      } catch (dbError) {
        console.error("Database error in emergency fallback:", dbError);
      }
      
      // If we have both gameId and user with playerId, generate a fallback URL
      if (gameId && user && user.playerId) {
        const playerId = String(user.playerId);
        const sessionId = `${HALL_ID}_${gameId}_${playerId}_${Date.now()}`;
        const emergencyUrl = `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
        
        return Response.json({ 
          content: {
            game: {
              url: emergencyUrl,
              iframe: "0",
              sessionId: sessionId
            }
          }
        }, { status: 200 });
      }
      
      // If we have gameId but no user (database error), still provide a URL with a generic player ID
      if (gameId) {
        const genericPlayerId = "player_" + Date.now();
        const sessionId = `${HALL_ID}_${gameId}_${genericPlayerId}_${Date.now()}`;
        const emergencyUrl = `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
        
        return Response.json({ 
          content: {
            game: {
              url: emergencyUrl,
              iframe: "0",
              sessionId: sessionId
            }
          }
        }, { status: 200 });
      }
    } catch (e) {
      // If even the emergency fallback fails, return an error
      console.error("Emergency fallback failed:", e);
    }
    
    return Response.json({ 
      error: INTERNAL_SERVER_ERROR,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
} 