import { NextRequest } from 'next/server';
import { findCurrentUser } from "@/data/user";

// Update with the correct base URLs based on the environment variables
const GAMEXA_BASE_URL = 'https://api.gamexaglobal.com';
const BEARER_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTY5LCJhZ2VudF9jb2RlIjoiQUcxNzUzNDYwMDY2NDc2TTE5NSIsInJvbGUiOiJvcGVyYXRvciIsImlhdCI6MTc1NDE1ODA1N30.LX2o2OdOsZbKqwTQ4aoYJAba89gMrabh-52AGsjaozU";

export async function POST(request: NextRequest) {
  try {
    // Get the current user
    const user: any = await findCurrentUser();

    if (!user) {
      console.error("User not authenticated");
      return Response.json({ error: "Authentication required" }, { status: 401 });
    }

    // Extract player information from the user
    const playerId = String(user.playerId);
    const playerName = user.name || `Player_${playerId}`;
    const currency = (user.wallet && user.wallet.currency) ? user.wallet.currency : "BDT";
    const email = user.email || `player_${playerId}@example.com`;
    const phone = user.phone || `+${playerId}`;
    
    console.log(`Creating player in GameXA system with ID: ${playerId}, Name: ${playerName}, Currency: ${currency}`);
    
    // Create player data with all required fields according to API docs
    const playerData = {
      username: `player_${playerId}`,
      email: email,
      password: `secure_${playerId}`,
      full_name: playerName,
      phone: phone,
      currency: currency
    };
    
    console.log("Player creation data:", playerData);
    
    // Make API call to create player
    const response = await fetch(`${GAMEXA_BASE_URL}/api/players`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'Origin': 'https://gamexaglobal.com',
        'Referer': 'https://gamexaglobal.com/'
      },
      body: JSON.stringify(playerData)
    });
    
    console.log("API response status:", response.status);
    
    // Handle API response
    if (!response.ok) {
      let errorText = '';
      try {
        errorText = await response.text();
        console.error(`GameXA API request failed: Status ${response.status}`, errorText);
        
        // Check if the error is because the player already exists
        if (response.status === 400 && errorText.includes("already exists")) {
          return Response.json({ 
            success: true,
            message: "Player already exists",
            player_id: playerId
          }, { status: 200 });
        }
        
        // Try to parse error as JSON if possible
        try {
          const errorJson = JSON.parse(errorText);
          return Response.json({
            success: false,
            error: errorJson.message || `Failed with status ${response.status}`,
            details: errorJson
          }, { status: response.status });
        } catch (e) {
          return Response.json({
            success: false,
            error: `Failed with status ${response.status}`,
            message: errorText
          }, { status: response.status });
        }
      } catch (e) {
        return Response.json({
          success: false,
          error: `Failed with status ${response.status}`
        }, { status: response.status });
      }
    }
    
    // Parse successful response
    const responseData = await response.json();
    console.log("Player creation response:", responseData);
    
    return Response.json({
      success: true,
      player: responseData.player || { player_id: playerId }
    }, { status: 200 });
    
  } catch (error: any) {
    console.error("Player creation error:", error);
    return Response.json({
      success: false,
      error: error.message || "Failed to create player",
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
} 