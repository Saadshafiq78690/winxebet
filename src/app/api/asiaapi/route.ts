import { NextResponse } from 'next/server';

export async function GET() {
  // Return empty game list structure that matches the expected format
  return NextResponse.json({
    success: true,
    gamesList: {
      // Empty provider lists
      evolution: [],
      microgaming: [],
      NetEnt: [],
      pgsoft: [],
      playngo: [],
      red_tiger: [],
      sport_betting: []
    }
  });
} 