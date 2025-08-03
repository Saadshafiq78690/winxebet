import axios from 'axios';

interface GameXAAuthResponse {
  token: string;
  agent: {
    id: number;
    agent_code: string;
    name: string;
    email: string;
    role: string;
    balance: number;
  };
}

interface GameXAGame {
  id: number;
  game_uid: string;
  game_name: string;
  provider_id: number;
  game_type: string;
  status: string;
  image_url: string;
  min_bet: number;
  max_bet: number;
  rtp: number;
  volatility: string;
  provider_code: string;
  provider_name: string;
  provider_logo: string;
  created_at: string;
  updated_at: string;
}

interface GameXAGamesResponse {
  success: boolean;
  games: GameXAGame[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  filters: {
    search: string | null;
    provider: string | null;
    type: string | null;
    status: string;
  };
}

interface GameXAProviderResponse {
  success: boolean;
  provider: {
    id: number;
    provider_code: string;
    provider_name: string;
    logo_url: string;
  };
  games: GameXAGame[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

interface GameXALaunchResponse {
  success: boolean;
  game_launch_url: string;
  session_id: string;
  message?: string; // Add optional message property for error responses
  error?: string; // Add optional error property for error responses
}

interface AppGameFormat {
  id: string;
  name: string;
  img: string;
  device: string;
  title: string;
  categories: string;
  bm: string;
  demo: string;
  rewriterule: string;
  exitButton: string;
}

// Constants for direct game launch
const GAMEXA_OPEN_GAME_URL = 'https://jsgame.live/game/launch';
const HALL_ID = 'TBS0001';

// Launch game directly without using the proxy
export const launchGameDirect = async (playerId: number | string, gameUid: string): Promise<GameXALaunchResponse> => {
  try {
    console.log(`Directly launching game ${gameUid} for player ${playerId}`);
    
    // Ensure playerId is a string
    const playerIdStr = String(playerId);
    
    // Generate a session parameter based on hall_id, game_code, and player_account
    const sessionId = `${HALL_ID}_${gameUid}_${playerIdStr}_${Date.now()}`;
    const gameUrl = `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
    
    console.log('Generated direct game launch URL:', gameUrl);
    
    // Return the response in the expected format
    return {
      success: true,
      game_launch_url: gameUrl,
      session_id: sessionId
    };
  } catch (error) {
    console.error('Direct Game Launch Error:', error);
    throw error;
  }
};

// Launch game through the new API endpoint
export const launchGame = async (playerId: number | string, gameUid: string): Promise<GameXALaunchResponse> => {
  try {
    console.log(`Launching game ${gameUid} for player ${playerId}`);
    
    // Ensure playerId is a string
    const playerIdStr = String(playerId);
    
    // Try direct launch first as it's more reliable
    try {
      // Call the new API endpoint
      const response = await axios.post('/api/games/launch', {
        gameId: gameUid,
        playerId: playerIdStr
      });
      
      console.log('Game launch response from API:', response.data);
      
      if (!response.data.content || !response.data.content.game || !response.data.content.game.url) {
        throw new Error('Invalid response format from game launch API');
      }
      
      return {
        success: true,
        game_launch_url: response.data.content.game.url,
        session_id: response.data.content.game.sessionId || ''
      };
    } catch (apiError) {
      console.error('API launch failed, using direct launch:', apiError);
      return await launchGameDirect(playerIdStr, gameUid);
    }
  } catch (error) {
    console.error('GameXA Launch Game Error:', error);
    throw error;
  }
};

// Authentication
export const loginToGameXA = async (): Promise<GameXAAuthResponse> => {
  try {
    console.log('Attempting to login to GameXA API...');
    
    // Using the correct agent credentials
    const response = await axios.post('/api/auth/login', {
      agent_code: "AG1753460066476M195",
      password: "12345abcd"
    });
    
    if (!response.data || !response.data.token) {
      console.error('Invalid response from GameXA login:', response.data);
      throw new Error('Invalid response from GameXA login');
    }
    
    console.log('GameXA Login successful, token received');
    return response.data;
  } catch (error) {
    console.error('GameXA Login Error:', error);
    throw error;
  }
};

// Get all games
export const fetchAllGames = async (params = {}): Promise<GameXAGamesResponse> => {
  try {
    const response = await axios.get('/api/games', {
      params: {
      limit: 1000,
      status: 'active',
      ...params
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('GameXA Fetch Games Error:', error);
    throw error;
  }
};

// Get games by provider using the new API endpoint
export const fetchGamesByProvider = async (providerCode: string): Promise<GameXAProviderResponse> => {
  try {
    const response = await axios.get(`/api/games/provider/${providerCode}`, {
      params: {
      limit: 100,
      status: 'active'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error(`GameXA Fetch Provider Games Error (${providerCode}):`, error);
    throw error;
  }
};

// Convert GameXA games to your app's format
export const convertGameXAToAppFormat = (gamexaGames: GameXAGamesResponse): AppGameFormat[] => {
  if (!gamexaGames || !gamexaGames.games) return [];
  
  return gamexaGames.games.map((game: GameXAGame) => {
    // Map game categories based on game_type
    let category;
    switch (game.game_type) {
      case 'slot':
        category = 'slots';
        break;
      case 'table':
      case 'card':
        category = 'live_dealers';
        break;
      case 'lottery':
        category = 'lottery';
        break;
      case 'sports':
        category = 'sport';
        break;
      case 'poker':
      case 'video_poker':
        category = 'video_poker';
        break;
      default:
        category = 'slots';
    }
    
    return {
      id: game.game_uid,
      name: game.game_name,
      img: game.image_url,
      device: 'mobile,desktop', // Assuming all games support both
      title: game.provider_code, // Using provider code as title
      categories: category,
      bm: '0',
      demo: '1', // Assuming demo is available
      rewriterule: '0',
      exitButton: '1'
    };
  });
}; 