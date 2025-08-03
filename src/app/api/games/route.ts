import { NextRequest } from 'next/server';
import { GAMEXA_CONFIG, GAMEXA_HEADERS } from "@/lib/constants/gamexa";

export async function GET(request: NextRequest) {
  try {
    console.log('Fetching all games from GameXA API');
    
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get('limit') || '100';
    const page = searchParams.get('page') || '1';
    const status = searchParams.get('status') || 'active';
    const search = searchParams.get('search') || '';
    const provider = searchParams.get('provider') || '';
    const type = searchParams.get('type') || '';
    
    // Build the full URL
    const url = new URL(`${GAMEXA_CONFIG.BASE_URL}/api/games`);
    
    // Add query parameters
    url.searchParams.append('limit', limit);
    url.searchParams.append('page', page);
    url.searchParams.append('status', status);
    
    if (search) {
      url.searchParams.append('search', search);
    }
    
    if (provider) {
      url.searchParams.append('provider', provider);
    }
    
    if (type) {
      url.searchParams.append('type', type);
    }

    // Set up headers with bearer token
    const headers: Record<string, string> = {
      ...GAMEXA_HEADERS,
      'Authorization': `Bearer ${GAMEXA_CONFIG.BEARER_TOKEN}`,
    };

    console.log(`Making GET request to ${url.toString()}`);
    console.log('With headers:', headers);
    
    // Make the request to GameXA API
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers
    });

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
    console.log(`Response for games list:`, responseData);

    // Return the response
    console.log(`Request successful for games list`);
    return Response.json(responseData, {
      status: response.status,
    });
  } catch (error: any) {
    console.error('Games API Error:', error);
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