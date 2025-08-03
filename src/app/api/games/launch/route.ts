/* eslint-disable @typescript-eslint/no-explicit-any */
import { findCurrentUser } from "@/data/user";
import { INTERNAL_SERVER_ERROR } from "@/error";
import { NextRequest } from "next/server";
import { GAMEXA_CONFIG, GAMEXA_HEADERS } from "@/lib/constants/gamexa";

// Helper function to create a player in the GameXA system
async function createPlayer(user: any) {
  try {
    const playerId = String(user.playerId);
    const username = `player_${playerId}`;
    const playerName = user.name || `Player_${playerId}`;
    // Always use IDR currency for GameXA players since it's the most supported currency
    const currency = "IDR";
    const email = user.email || `player_${playerId}@example.com`;
    const phone = user.phone || `+${playerId}`;
    
    console.log(`Creating player in GameXA system with username: ${username}, Name: ${playerName}, Currency: ${currency}`);
    
    // Create player data with all required fields according to API docs
    const playerData = {
      username: username,
      email: email,
      password: `secure_${playerId}`,
      full_name: playerName,
      phone: phone,
      currency: currency
    };
    
    console.log("Player creation data:", playerData);
    
    const response = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/players`, {
      method: 'POST',
      headers: {
        ...GAMEXA_HEADERS,
        'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
      },
      body: JSON.stringify(playerData)
    });
    
    console.log("Player creation API response status:", response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Player creation failed: Status ${response.status}`, errorText);
      
      // If the player already exists, that's fine - we need to get the player ID
      if (response.status === 400 && errorText.includes("already exists")) {
        console.log("Player already exists, fetching player data to get numeric ID");
        
        // Try to get the player by searching for them
        try {
          const searchResponse = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/players?search=${username}&limit=1`, {
            method: 'GET',
            headers: {
              ...GAMEXA_HEADERS,
              'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
            }
          });
          
          if (searchResponse.ok) {
            const searchData = await searchResponse.json();
            if (searchData.players && searchData.players.length > 0) {
              const existingPlayer = searchData.players[0];
              console.log("Found existing player:", existingPlayer);
              
              // Check if player has unsupported currency and create new player with IDR
              if (existingPlayer.currency !== 'IDR') {
                console.log(`Player has ${existingPlayer.currency} currency, creating new player with IDR currency...`);
                
                // Create a new player with IDR currency
                const newUsername = `${username}_idr`;
                const newPlayerData = {
                  username: newUsername,
                  email: `${playerId}_idr@example.com`,
                  password: `secure_${playerId}_idr`,
                  full_name: playerName,
                  phone: phone,
                  currency: "IDR"
                };
                
                try {
                  const newPlayerResponse = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/players`, {
                    method: 'POST',
                    headers: {
                      ...GAMEXA_HEADERS,
                      'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
                    },
                    body: JSON.stringify(newPlayerData)
                  });
                  
                  if (newPlayerResponse.ok) {
                    const newPlayerResult = await newPlayerResponse.json();
                    console.log("Created new IDR player:", newPlayerResult);
                    return { 
                      success: true, 
                      username: newUsername, 
                      playerId, 
                      numericPlayerId: newPlayerResult.player ? newPlayerResult.player.id : playerId
                    };
                  } else {
                    console.log("Failed to create new IDR player, using existing BDT player");
                  }
                } catch (newPlayerError) {
                  console.error("Error creating new IDR player:", newPlayerError);
                }
              }
              
              return { 
                success: true, 
                username, 
                playerId, 
                numericPlayerId: existingPlayer.id // Return the numeric ID from GameXA
              };
            }
          }
        } catch (searchError) {
          console.error("Error searching for existing player:", searchError);
        }
        
        // Fallback if search fails
        return { success: true, username, playerId, numericPlayerId: playerId };
      }
      
      return { success: false };
    }
    
    const responseData = await response.json();
    console.log("Player creation successful:", responseData);
    
    // Extract the numeric player ID from the response
    const numericPlayerId = responseData.player ? responseData.player.id : playerId;
    
    return { 
      success: true, 
      username, 
      playerId, 
      numericPlayerId: numericPlayerId 
    };
  } catch (error) {
    console.error("Error creating player:", error);
    return { success: false };
  }
}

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
    
    try {
      // First, ensure the player exists in the GameXA system
      console.log("Ensuring player exists in GameXA system...");
      const playerResult = await createPlayer(user);
      
      if (!playerResult.success) {
        throw new Error("Failed to create or verify player in GameXA system");
      }
      
      // Use the numeric player_id for the game launch (as per API docs)
      const numericPlayerId = playerResult.numericPlayerId || playerResult.playerId;
      
      // Make direct API call to GameXA using bearer token authentication
      console.log("Making API call to GameXA with:", {
        player_id: numericPlayerId, // Using numeric player_id as per API docs
        game_uid: gameId
      });
      
      const response = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/games/launch`, {
        method: 'POST',
        headers: {
          ...GAMEXA_HEADERS,
          'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
        },
        body: JSON.stringify({
          player_id: parseInt(numericPlayerId), // Ensure it's a number as per API docs
          game_uid: gameId
        })
      });
      
      console.log("API response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`GameXA API request failed: Status ${response.status}`, errorText);
        
        // Try to parse error as JSON if possible
        try {
          const errorJson = JSON.parse(errorText);
          throw new Error(errorJson.message || `Failed with status ${response.status}`);
        } catch (e) {
          throw new Error(`Failed with status ${response.status}: ${errorText}`);
        }
      }
      
      const responseData = await response.json();
      console.log("GameXA API response:", responseData);
      
      if (!responseData.success) {
        throw new Error(responseData.message || "Failed to launch game");
      }
      
      // Prepare the response content
      const responseContent = {
        game: {
          url: responseData.game_launch_url,
          iframe: "0", // Use redirect mode for GameXA games to avoid CSP issues
          sessionId: responseData.session_id
        }
      };
      
      console.log("Returning game launch response:", responseContent);
      return Response.json({ content: responseContent }, { status: 200 });
      
    } catch (error: any) {
      console.error("GAME LAUNCH API ERROR:", error);
      
      // If the API call fails, try to generate a fallback URL using the old method
      console.log("Generating fallback URL...");
      
      // Use the jsgame.live URL with the session parameter as fallback
      const timestamp = Date.now();
      const fallbackSessionId = `${GAMEXA_CONFIG.HALL_ID}_${gameId}_${playerId}_${timestamp}`;
      const fallbackUrl = `${GAMEXA_CONFIG.OPEN_GAME_URL}?session=${encodeURIComponent(fallbackSessionId)}`;
      
      const responseContent = {
        game: {
          url: fallbackUrl,
          iframe: "0",
          sessionId: fallbackSessionId
        }
      };
      
      console.log("Using fallback URL:", fallbackUrl);
      return Response.json({ content: responseContent }, { status: 200 });
    }
    
  } catch (error: any) {
    console.error("GAME LAUNCH ERROR:", error);
    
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
        const timestamp = Date.now();
        const sessionId = `${GAMEXA_CONFIG.HALL_ID}_${gameId}_${playerId}_${timestamp}`;
        const emergencyUrl = `${GAMEXA_CONFIG.OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
        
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
        const timestamp = Date.now();
        const sessionId = `${GAMEXA_CONFIG.HALL_ID}_${gameId}_${genericPlayerId}_${timestamp}`;
        const emergencyUrl = `${GAMEXA_CONFIG.OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
        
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