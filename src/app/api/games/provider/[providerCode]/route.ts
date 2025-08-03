import { NextRequest } from 'next/server';
import { GAMEXA_CONFIG, GAMEXA_HEADERS } from "@/lib/constants/gamexa";

export async function GET(
  request: NextRequest,
  { params }: { params: { providerCode: string } }
) {
  try {
    const providerCode = params.providerCode;
    console.log(`Fetching games for provider: ${providerCode}`);
    
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const limit = searchParams.get('limit') || '100';
    const page = searchParams.get('page') || '1';
    const status = searchParams.get('status') || 'active';
    
    // Build the full URL
    const url = new URL(`${GAMEXA_CONFIG.BASE_URL}/api/games/provider/${providerCode}`);
    
    // Add query parameters
    url.searchParams.append('limit', limit);
    url.searchParams.append('page', page);
    url.searchParams.append('status', status);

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
    console.log(`Response for provider ${providerCode}:`, responseData);

    // Return the response
    console.log(`Request successful for provider: ${providerCode}`);
    return Response.json(responseData, {
      status: response.status,
    });
  } catch (error: any) {
    console.error('Provider Games API Error:', error);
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