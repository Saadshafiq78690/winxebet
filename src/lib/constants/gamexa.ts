// GameXA API Configuration Constants
export const GAMEXA_CONFIG = {
  BASE_URL: 'https://api.gamexaglobal.com',
  OPEN_GAME_URL: 'https://jsgame.live/game/launch',
  HALL_ID: 'TBS0001',
  AGENT_CODE: 'AG1753460066476M195',
  PASSWORD: '12345abcd',
  // This bearer token should be refreshed periodically or obtained dynamically
  BEARER_TOKEN: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTY5LCJhZ2VudF9jb2RlIjoiQUcxNzUzNDYwMDY2NDc2TTE5NSIsInJvbGUiOiJvcGVyYXRvciIsImlhdCI6MTc1NDE1ODA1N30.LX2o2OdOsZbKqwTQ4aoYJAba89gMrabh-52AGsjaozU"
};

export const GAMEXA_HEADERS = {
  'Content-Type': 'application/json',
  'Origin': 'https://gamexaglobal.com',
  'Referer': 'https://gamexaglobal.com/'
}; 