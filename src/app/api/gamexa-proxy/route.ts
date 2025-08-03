import { NextRequest } from 'next/server';
import { GAMEXA_CONFIG, GAMEXA_HEADERS } from "@/lib/constants/gamexa";

let authToken: string | null = null;
let lastAuthTime: number = 0;
const TOKEN_EXPIRY = 3600000; // 1 hour in milliseconds

// Helper function to authenticate and get a token
async function authenticateGameXA() {
  try {
    console.log('Authenticating with GameXA API...');
    
    const loginResponse = await fetch(`${GAMEXA_CONFIG.BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: GAMEXA_HEADERS,
      body: JSON.stringify({
        agent_code: GAMEXA_CONFIG.AGENT_CODE,
        password: GAMEXA_CONFIG.PASSWORD
      })
    });

    if (!loginResponse.ok) {
      const errorText = await loginResponse.text();
      console.error(`GameXA Authentication failed: Status ${loginResponse.status}`, errorText);
      throw new Error(`Authentication failed with status ${loginResponse.status}: ${errorText}`);
    }

    const data = await loginResponse.json();
    console.log('Authentication response:', data);
    
    if (data && data.token) {
      authToken = data.token;
      lastAuthTime = Date.now();
      console.log('GameXA Authentication successful');
      return data.token;
    } else {
      console.error('No token in response:', data);
      throw new Error('No token received from GameXA API');
    }
  } catch (error) {
    console.error('GameXA Authentication error:', error);
    throw error;
  }
}

// Check if token is expired and needs refresh
function isTokenExpired() {
  return !authToken || (Date.now() - lastAuthTime > TOKEN_EXPIRY);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint, method = 'POST', data, params = {} } = body;
    
    console.log(`GameXA Proxy Request: ${endpoint} (${method})`);
    console.log('Request data:', JSON.stringify(data, null, 2));
    
    // If we don't have a token yet or token is expired, authenticate first
    if (isTokenExpired() && !endpoint.includes('/auth/login')) {
      console.log('Token expired or not present, authenticating...');
      await authenticateGameXA();
    }
    
    // Special handling for game launch endpoint
    if (endpoint === '/api/games/launch') {
      return handleGameLaunch(data);
    }
    
    // Build the full URL
    const url = new URL(`${GAMEXA_CONFIG.BASE_URL}${endpoint}`);
    
    // Add query parameters if any
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value as string);
      }
    });

    // Set up headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Origin': 'https://gamexaglobal.com',
      'Referer': 'https://gamexaglobal.com/'
    };
    
    // Add authorization header if token exists
    if (authToken && !endpoint.includes('/auth/login')) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    console.log(`Making ${method} request to ${url.toString()}`);
    console.log('With headers:', headers);
    
    // Make the request to GameXA API
    const response = await fetch(url.toString(), {
      method,
      headers,
      body: method !== 'GET' ? JSON.stringify(data) : undefined,
    });

    // If unauthorized and not a login request, try to re-authenticate and retry
    if (response.status === 401 && !endpoint.includes('/auth/login')) {
      console.log('Token expired, re-authenticating...');
      await authenticateGameXA();
      
      // Retry the request with new token
      headers['Authorization'] = `Bearer ${authToken}`;
      
      const retryResponse = await fetch(url.toString(), {
        method,
        headers,
        body: method !== 'GET' ? JSON.stringify(data) : undefined,
      });
      
      if (!retryResponse.ok) {
        let errorText = '';
        try {
          errorText = await retryResponse.text();
          // Try to parse as JSON to get more detailed error
          try {
            const errorJson = JSON.parse(errorText);
            console.error(`GameXA API retry failed: Status ${retryResponse.status}`, errorJson);
            return Response.json(
              { 
                success: false,
                error: `Request failed with status ${retryResponse.status}`,
                message: errorJson.message || errorText,
                details: errorJson
              },
              { status: retryResponse.status }
            );
          } catch (e) {
            // Not JSON, use as is
        console.error(`GameXA API retry failed: Status ${retryResponse.status}`, errorText);
          }
        } catch (e) {
          console.error('Failed to read error response body');
        }
        
        return Response.json(
          { 
            success: false,
            error: `Request failed with status ${retryResponse.status}`,
            message: errorText
          },
          { status: retryResponse.status }
        );
      }
      
      const retryData = await retryResponse.json();
      console.log(`Retry request successful: ${endpoint}`);
      console.log('Response data:', retryData);
      return Response.json(retryData, { status: retryResponse.status });
    }

    if (!response.ok) {
      let errorText = '';
      try {
        errorText = await response.text();
        // Try to parse as JSON to get more detailed error
        try {
          const errorJson = JSON.parse(errorText);
          console.error(`GameXA API request failed: Status ${response.status}`, errorJson);
          return Response.json(
            { 
              success: false,
              error: `Request failed with status ${response.status}`,
              message: errorJson.message || errorText,
              details: errorJson
            },
            { status: response.status }
          );
        } catch (e) {
          // Not JSON, use as is
      console.error(`GameXA API request failed: Status ${response.status}`, errorText);
        }
      } catch (e) {
        console.error('Failed to read error response body');
      }
      
      return Response.json(
        { 
          success: false,
          error: `Request failed with status ${response.status}`,
          message: errorText
        },
        { status: response.status }
      );
    }

    const responseData = await response.json();
    console.log(`Response from ${endpoint}:`, responseData);
    
    // Store token if it's a login response
    if (endpoint.includes('/auth/login') && responseData.token) {
      authToken = responseData.token;
      lastAuthTime = Date.now();
    }

    // Return the response
    console.log(`Request successful: ${endpoint}`);
    return Response.json(responseData, {
      status: response.status,
    });
  } catch (error: any) {
    console.error('GameXA Proxy Error:', error);
    return Response.json(
      { 
        success: false,
        error: error.message || 'An error occurred while processing your request',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

// Special handler for game launch requests
async function handleGameLaunch(data: any) {
  try {
    console.log('Game launch request details:', data);
    
    if (!data || !data.player_id || !data.game_uid) {
      return Response.json({
        success: false,
        error: 'Missing required parameters for game launch',
        message: 'Player ID and Game UID are required'
      }, { status: 400 });
    }
    
    // Ensure player_id is a string
    const playerId = String(data.player_id);
    const gameUid = data.game_uid;
    
    console.log(`Launching game ${gameUid} for player ${playerId}`);
    
    try {
      // Construct the game launch URL according to the API documentation
      // Format from API docs: https://jsgame.live/game/launch?session=abc123
      const launchUrl = new URL(GAMEXA_CONFIG.OPEN_GAME_URL);
      
      // Generate a session parameter based on hall_id, game_code, and player_account
      // This is a simplified approach - in production, you'd generate this according to the API specs
      const sessionId = `${GAMEXA_CONFIG.HALL_ID}_${gameUid}_${playerId}_${Date.now()}`;
      launchUrl.searchParams.append('session', sessionId);
      
      console.log('Generated game launch URL:', launchUrl.toString());
      
      // Return the response in the expected format
      return Response.json({
        success: true,
        game_launch_url: launchUrl.toString(),
        session_id: sessionId
      }, { status: 200 });
    } catch (urlError: any) {
      console.error('URL construction error:', urlError);
      
      // Fallback to direct string construction if URL constructor fails
      const fallbackUrl = `${GAMEXA_CONFIG.OPEN_GAME_URL}?session=${encodeURIComponent(`${GAMEXA_CONFIG.HALL_ID}_${gameUid}_${playerId}_${Date.now()}`)}`;
      console.log('Using fallback URL construction:', fallbackUrl);
      
      return Response.json({
        success: true,
        game_launch_url: fallbackUrl,
        session_id: `${GAMEXA_CONFIG.HALL_ID}_${gameUid}_${playerId}_${Date.now()}`
      }, { status: 200 });
    }
  } catch (error: any) {
    console.error('Game launch error:', error);
    return Response.json({
      success: false,
      error: error.message || 'Failed to launch game',
      message: 'An error occurred while generating the game URL'
    }, { status: 500 });
  }
} 