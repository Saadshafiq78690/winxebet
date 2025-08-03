import { NextRequest } from 'next/server';
import { findCurrentUser } from "@/data/user";
import { GAMEXA_CONFIG, GAMEXA_HEADERS } from "@/lib/constants/gamexa";

export async function GET(request: NextRequest) {
  try {
    const user: any = await findCurrentUser();
    const { searchParams } = new URL(request.url);
    
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';
    const type = searchParams.get('type') || 'all'; // deposit|withdrawal|bet|win

    if (!user) {
      return Response.json({ error: "Authentication required" }, { status: 401 });
    }

    if (!user.playerId) {
      return Response.json({ error: "User account not properly configured" }, { status: 400 });
    }

    // First try to find the IDR player for this user
    const playerId = String(user.playerId);
    const searchUsername = `player_${playerId}_idr`;
    
    try {
      // Search for IDR player first
      const searchResponse = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/players?search=${searchUsername}&limit=1`, {
        method: 'GET',
        headers: {
          ...GAMEXA_HEADERS,
          'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
        }
      });
      
      let targetPlayerId = null;
      
      if (searchResponse.ok) {
        const searchData = await searchResponse.json();
        if (searchData.players && searchData.players.length > 0) {
          targetPlayerId = searchData.players[0].id;
        }
      }
      
      // If no IDR player found, try original player
      if (!targetPlayerId) {
        const originalSearchResponse = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/players?search=player_${playerId}&limit=1`, {
          method: 'GET',
          headers: {
            ...GAMEXA_HEADERS,
            'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
          }
        });
        
        if (originalSearchResponse.ok) {
          const originalSearchData = await originalSearchResponse.json();
          if (originalSearchData.players && originalSearchData.players.length > 0) {
            targetPlayerId = originalSearchData.players[0].id;
          }
        }
      }
      
      if (!targetPlayerId) {
        return Response.json({ error: "Player not found in GameXA system" }, { status: 404 });
      }

      // Build URL for player transactions
      const url = new URL(`${GAMEXA_CONFIG.BASE_URL}/api/players/${targetPlayerId}/transactions`);
      url.searchParams.append('page', page);
      url.searchParams.append('limit', limit);
      
      if (type !== 'all') {
        url.searchParams.append('type', type);
      }

      // Get player transaction history
      const transactionsResponse = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          ...GAMEXA_HEADERS,
          'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
        }
      });

      if (!transactionsResponse.ok) {
        const errorText = await transactionsResponse.text();
        console.error(`GameXA transactions request failed: Status ${transactionsResponse.status}`, errorText);
        return Response.json({ error: "Failed to fetch transactions from GameXA" }, { status: 500 });
      }

      const transactionsData = await transactionsResponse.json();
      console.log("GameXA transactions response:", transactionsData);

      return Response.json(transactionsData, { status: 200 });

    } catch (error: any) {
      console.error("GameXA transactions error:", error);
      return Response.json({ error: "Failed to fetch transactions" }, { status: 500 });
    }

  } catch (error: any) {
    console.error("Transactions API error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
} 