module.exports = {

"[externals]/next/dist/compiled/next-server/app-route.runtime.dev.js [external] (next/dist/compiled/next-server/app-route.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/compiled/next-server/app-route.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/src/app/api/gamexa-proxy/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "POST": (()=>POST)
});
// Update with the correct base URLs based on the environment variables
const GAMEXA_BASE_URL = 'https://api.gamexaglobal.com';
// Use string literal for the open game URL to avoid URL constructor issues
// Updated to use the correct URL from the documentation
const GAMEXA_OPEN_GAME_URL = 'https://jsgame.live/game/launch';
const HALL_ID = 'TBS0001';
const HALL_KEY = 'AG1753460066476M195';
let authToken = null;
let lastAuthTime = 0;
const TOKEN_EXPIRY = 3600000; // 1 hour in milliseconds
// Helper function to authenticate and get a token
async function authenticateGameXA() {
    try {
        console.log('Authenticating with GameXA API...');
        const loginResponse = await fetch(`${GAMEXA_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Origin': 'https://gamexaglobal.com',
                'Referer': 'https://gamexaglobal.com/'
            },
            body: JSON.stringify({
                agent_code: HALL_KEY,
                password: "12345abcd"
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
    return !authToken || Date.now() - lastAuthTime > TOKEN_EXPIRY;
}
async function POST(request) {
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
        const url = new URL(`${GAMEXA_BASE_URL}${endpoint}`);
        // Add query parameters if any
        Object.entries(params).forEach(([key, value])=>{
            if (value !== undefined && value !== null) {
                url.searchParams.append(key, value);
            }
        });
        // Set up headers
        const headers = {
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
            body: method !== 'GET' ? JSON.stringify(data) : undefined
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
                body: method !== 'GET' ? JSON.stringify(data) : undefined
            });
            if (!retryResponse.ok) {
                let errorText = '';
                try {
                    errorText = await retryResponse.text();
                    // Try to parse as JSON to get more detailed error
                    try {
                        const errorJson = JSON.parse(errorText);
                        console.error(`GameXA API retry failed: Status ${retryResponse.status}`, errorJson);
                        return Response.json({
                            success: false,
                            error: `Request failed with status ${retryResponse.status}`,
                            message: errorJson.message || errorText,
                            details: errorJson
                        }, {
                            status: retryResponse.status
                        });
                    } catch (e) {
                        // Not JSON, use as is
                        console.error(`GameXA API retry failed: Status ${retryResponse.status}`, errorText);
                    }
                } catch (e) {
                    console.error('Failed to read error response body');
                }
                return Response.json({
                    success: false,
                    error: `Request failed with status ${retryResponse.status}`,
                    message: errorText
                }, {
                    status: retryResponse.status
                });
            }
            const retryData = await retryResponse.json();
            console.log(`Retry request successful: ${endpoint}`);
            console.log('Response data:', retryData);
            return Response.json(retryData, {
                status: retryResponse.status
            });
        }
        if (!response.ok) {
            let errorText = '';
            try {
                errorText = await response.text();
                // Try to parse as JSON to get more detailed error
                try {
                    const errorJson = JSON.parse(errorText);
                    console.error(`GameXA API request failed: Status ${response.status}`, errorJson);
                    return Response.json({
                        success: false,
                        error: `Request failed with status ${response.status}`,
                        message: errorJson.message || errorText,
                        details: errorJson
                    }, {
                        status: response.status
                    });
                } catch (e) {
                    // Not JSON, use as is
                    console.error(`GameXA API request failed: Status ${response.status}`, errorText);
                }
            } catch (e) {
                console.error('Failed to read error response body');
            }
            return Response.json({
                success: false,
                error: `Request failed with status ${response.status}`,
                message: errorText
            }, {
                status: response.status
            });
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
            status: response.status
        });
    } catch (error) {
        console.error('GameXA Proxy Error:', error);
        return Response.json({
            success: false,
            error: error.message || 'An error occurred while processing your request',
            stack: ("TURBOPACK compile-time truthy", 1) ? error.stack : ("TURBOPACK unreachable", undefined)
        }, {
            status: 500
        });
    }
}
// Special handler for game launch requests
async function handleGameLaunch(data) {
    try {
        console.log('Game launch request details:', data);
        if (!data || !data.player_id || !data.game_uid) {
            return Response.json({
                success: false,
                error: 'Missing required parameters for game launch',
                message: 'Player ID and Game UID are required'
            }, {
                status: 400
            });
        }
        // Ensure player_id is a string
        const playerId = String(data.player_id);
        const gameUid = data.game_uid;
        console.log(`Launching game ${gameUid} for player ${playerId}`);
        try {
            // Construct the game launch URL according to the API documentation
            // Format from API docs: https://jsgame.live/game/launch?session=abc123
            const launchUrl = new URL(GAMEXA_OPEN_GAME_URL);
            // Generate a session parameter based on hall_id, game_code, and player_account
            // This is a simplified approach - in production, you'd generate this according to the API specs
            const sessionId = `${HALL_ID}_${gameUid}_${playerId}_${Date.now()}`;
            launchUrl.searchParams.append('session', sessionId);
            console.log('Generated game launch URL:', launchUrl.toString());
            // Return the response in the expected format
            return Response.json({
                success: true,
                game_launch_url: launchUrl.toString(),
                session_id: sessionId
            }, {
                status: 200
            });
        } catch (urlError) {
            console.error('URL construction error:', urlError);
            // Fallback to direct string construction if URL constructor fails
            const fallbackUrl = `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(`${HALL_ID}_${gameUid}_${playerId}_${Date.now()}`)}`;
            console.log('Using fallback URL construction:', fallbackUrl);
            return Response.json({
                success: true,
                game_launch_url: fallbackUrl,
                session_id: `${HALL_ID}_${gameUid}_${playerId}_${Date.now()}`
            }, {
                status: 200
            });
        }
    } catch (error) {
        console.error('Game launch error:', error);
        return Response.json({
            success: false,
            error: error.message || 'Failed to launch game',
            message: 'An error occurred while generating the game URL'
        }, {
            status: 500
        });
    }
}
}}),
"[project]/ (server-utils)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__6f49e7._.js.map