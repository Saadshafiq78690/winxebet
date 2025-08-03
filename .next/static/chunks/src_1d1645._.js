(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_1d1645._.js", {

"[project]/src/lib/features/apiSlice.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "apiSlice": (()=>apiSlice)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/@reduxjs/toolkit/dist/query/rtk-query.modern.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$react$2f$rtk$2d$query$2d$react$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_import__("[project]/node_modules/@reduxjs/toolkit/dist/query/react/rtk-query-react.modern.mjs [app-client] (ecmascript) <locals>");
;
const baseQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchBaseQuery"])({
    baseUrl: "/"
});
const apiSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$react$2f$rtk$2d$query$2d$react$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createApi"])({
    reducerPath: "api",
    baseQuery: baseQuery,
    tagTypes: [
        "deposit",
        "card",
        "withdraw",
        "invitationReward",
        "signinReward"
    ],
    endpoints: ()=>({})
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/api/gamexaApi.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "getAllGames": (()=>getAllGames),
    "getGameProviders": (()=>getGameProviders),
    "getGamesByProvider": (()=>getGamesByProvider),
    "launchGame": (()=>launchGame),
    "loginToGameXA": (()=>loginToGameXA)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const BASE_URL = 'https://api.gamexaglobal.com';
let token = null;
const loginToGameXA = async ()=>{
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${BASE_URL}/api/auth/login`, {
            agent_code: "AG1753460066476M195",
            password: "12345abcd"
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        token = response.data.token;
        return response.data;
    } catch (error) {
        console.error("GameXA login error:", error);
        throw error;
    }
};
const getGameProviders = async ()=>{
    if (!token) {
        await loginToGameXA();
    }
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${BASE_URL}/api/games/providers`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching game providers:", error);
        throw error;
    }
};
const getAllGames = async (params = {})=>{
    if (!token) {
        await loginToGameXA();
    }
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${BASE_URL}/api/games`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            params: {
                limit: 1000,
                status: 'active',
                ...params
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching games:", error);
        throw error;
    }
};
const getGamesByProvider = async (providerCode)=>{
    if (!token) {
        await loginToGameXA();
    }
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`${BASE_URL}/api/games/provider/${providerCode}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            params: {
                limit: 100,
                status: 'active'
            }
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching games for provider ${providerCode}:`, error);
        throw error;
    }
};
const launchGame = async (playerId, gameUid)=>{
    if (!token) {
        await loginToGameXA();
    }
    try {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post(`${BASE_URL}/api/games/launch`, {
            player_id: playerId,
            game_uid: gameUid
        }, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error launching game:", error);
        throw error;
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/features/gamexaSlice.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__),
    "fetchAllGames": (()=>fetchAllGames),
    "fetchGameProviders": (()=>fetchGameProviders),
    "fetchGamesByProvider": (()=>fetchGamesByProvider),
    "filterGamesByType": (()=>filterGamesByType),
    "searchGames": (()=>searchGames),
    "setSelectedProvider": (()=>setSelectedProvider)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$gamexaApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/api/gamexaApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_import__("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
;
const initialState = {
    games: [],
    providers: [],
    filteredGames: [],
    selectedProvider: null,
    loading: false,
    error: null
};
const fetchAllGames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('gamexa/fetchAllGames', async (_, { rejectWithValue })=>{
    try {
        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$gamexaApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllGames"])();
        return response.games;
    } catch (error) {
        return rejectWithValue(error.message || 'Failed to fetch games');
    }
});
const fetchGameProviders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('gamexa/fetchGameProviders', async (_, { rejectWithValue })=>{
    try {
        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$gamexaApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGameProviders"])();
        return response.providers;
    } catch (error) {
        return rejectWithValue(error.message || 'Failed to fetch providers');
    }
});
const fetchGamesByProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('gamexa/fetchGamesByProvider', async (providerCode, { rejectWithValue })=>{
    try {
        const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2f$gamexaApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGamesByProvider"])(providerCode);
        return {
            games: response.games,
            providerCode
        };
    } catch (error) {
        return rejectWithValue(error.message || `Failed to fetch games for provider ${providerCode}`);
    }
});
// Create slice
const gamexaSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'gamexa',
    initialState,
    reducers: {
        setSelectedProvider: (state, action)=>{
            state.selectedProvider = action.payload;
            if (action.payload === null) {
                state.filteredGames = state.games;
            } else {
                state.filteredGames = state.games.filter((game)=>game.provider_code === action.payload);
            }
        },
        filterGamesByType: (state, action)=>{
            const gameType = action.payload;
            if (!gameType) {
                state.filteredGames = state.selectedProvider ? state.games.filter((game)=>game.provider_code === state.selectedProvider) : state.games;
            } else {
                state.filteredGames = state.games.filter((game)=>{
                    const providerMatch = state.selectedProvider ? game.provider_code === state.selectedProvider : true;
                    return game.game_type === gameType && providerMatch;
                });
            }
        },
        searchGames: (state, action)=>{
            const searchTerm = action.payload.toLowerCase();
            if (!searchTerm) {
                state.filteredGames = state.selectedProvider ? state.games.filter((game)=>game.provider_code === state.selectedProvider) : state.games;
            } else {
                state.filteredGames = state.games.filter((game)=>{
                    const providerMatch = state.selectedProvider ? game.provider_code === state.selectedProvider : true;
                    return game.game_name.toLowerCase().includes(searchTerm) && providerMatch;
                });
            }
        }
    },
    extraReducers: (builder)=>{
        builder// Handle fetchAllGames
        .addCase(fetchAllGames.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchAllGames.fulfilled, (state, action)=>{
            state.loading = false;
            state.games = action.payload;
            state.filteredGames = action.payload;
        }).addCase(fetchAllGames.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        })// Handle fetchGameProviders
        .addCase(fetchGameProviders.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchGameProviders.fulfilled, (state, action)=>{
            state.loading = false;
            state.providers = action.payload;
        }).addCase(fetchGameProviders.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        })// Handle fetchGamesByProvider
        .addCase(fetchGamesByProvider.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchGamesByProvider.fulfilled, (state, action)=>{
            state.loading = false;
            state.selectedProvider = action.payload.providerCode;
            state.filteredGames = action.payload.games;
        }).addCase(fetchGamesByProvider.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });
    }
});
const { setSelectedProvider, filterGamesByType, searchGames } = gamexaSlice.actions;
const __TURBOPACK__default__export__ = gamexaSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/store.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "makeStore": (()=>makeStore)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/features/apiSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$gamexaSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/features/gamexaSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_import__("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/@reduxjs/toolkit/dist/query/rtk-query.modern.mjs [app-client] (ecmascript)");
;
;
;
;
const makeStore = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            [__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiSlice"].reducerPath]: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiSlice"].reducer,
            gamexa: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$gamexaSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
        },
        middleware: (getDefaultMiddleware)=>getDefaultMiddleware().concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiSlice"].middleware)
    });
};
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setupListeners"])(makeStore().dispatch);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/StoreProvider.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>StoreProvider)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
function StoreProvider({ children }) {
    _s();
    const storeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    if (!storeRef.current) {
        // Create the store instance the first time this renders
        storeRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStore"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: storeRef.current,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/app/StoreProvider.tsx",
        lineNumber: 18,
        columnNumber: 10
    }, this);
}
_s(StoreProvider, "EtiU7pDwGhTDZwMnrKEqZbxjqXE=");
_c = StoreProvider;
var _c;
__turbopack_refresh__.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/sonner.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "Toaster": (()=>Toaster)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
const Toaster = ({ ...props })=>{
    _s();
    const { theme = "system" } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sonner.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
};
_s(Toaster, "EriOrahfenYKDCErPq+L6926Dw4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Toaster;
;
var _c;
__turbopack_refresh__.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/features/gamesApiSlice.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "useFetchGamesListQuery": (()=>useFetchGamesListQuery),
    "useOpenGameMutation": (()=>useOpenGameMutation)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/features/apiSlice.ts [app-client] (ecmascript)");
;
const depositApiSlice = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$apiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiSlice"].injectEndpoints({
    endpoints: (builder)=>({
            fetchGamesList: builder.query({
                query: ()=>({
                        url: "api/asiaapi",
                        method: "GET"
                    })
            }),
            openGame: builder.mutation({
                query: (body)=>({
                        url: `api/open-game`,
                        method: "POST",
                        body: body
                    })
            })
        })
});
const { useFetchGamesListQuery, useOpenGameMutation } = depositApiSlice;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/types/game/index.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "Categories": (()=>Categories),
    "Title": (()=>Title)
});
var Categories = /*#__PURE__*/ function(Categories) {
    Categories["FastGames"] = "fast_games";
    Categories["LiveDealers"] = "live_dealers";
    Categories["Slots"] = "slots";
    Categories["Sport"] = "sport";
    Categories["Arcade"] = "arcade";
    Categories["Card"] = "card";
    Categories["Lottery"] = "lottery";
    Categories["Roulette"] = "roulette";
    Categories["VideoPoker"] = "video_poker";
    return Categories;
}({});
var Title = /*#__PURE__*/ function(Title) {
    Title["Evolution"] = "evolution";
    Title["FastGames"] = "fast_games";
    Title["Jili"] = "jili";
    Title["Microgaming"] = "microgaming";
    Title["NetEnt"] = "NetEnt";
    Title["Pgsoft"] = "pgsoft";
    Title["Playngo"] = "playngo";
    Title["RedTiger"] = "red_tiger";
    Title["SportBetting"] = "sport_betting";
    Title["Ainsworth"] = "ainsworth";
    Title["Amatic"] = "amatic";
    Title["AmigoGaming"] = "amigo_gaming";
    Title["Apex"] = "apex";
    Title["Apollo"] = "apollo";
    Title["Aristocrat"] = "aristocrat";
    Title["Bingo"] = "bingo";
    Title["Booming"] = "booming";
    Title["Egaming"] = "egaming";
    Title["Egt"] = "egt";
    Title["Firekirin"] = "firekirin";
    Title["Fish"] = "fish";
    Title["Goldenrace"] = "goldenrace";
    Title["Habanero"] = "habanero";
    Title["Igrosoft"] = "igrosoft";
    Title["Igt"] = "igt";
    Title["Kajot"] = "kajot";
    Title["Keno"] = "keno";
    Title["Mancala"] = "mancala";
    Title["Merkur"] = "merkur";
    Title["Novomatic"] = "novomatic";
    Title["Pragmatic"] = "pragmatic";
    Title["Quickspin"] = "quickspin";
    Title["Roulette"] = "roulette";
    Title["Rubyplay"] = "rubyplay";
    Title["ScientificGames"] = "scientific_games";
    Title["TableGames"] = "table_games";
    Title["Vegas"] = "vegas";
    Title["Wazdan"] = "wazdan";
    Title["Zitro"] = "zitro";
    return Title;
}({});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/lib/store.zustond.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
/* eslint-disable @typescript-eslint/no-explicit-any */ __turbopack_esm__({
    "useCard": (()=>useCard),
    "useGames": (()=>useGames)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$game$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/types/game/index.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
;
;
const useCard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        card: null,
        setCard: (card)=>set((state)=>({
                    ...state,
                    card
                }))
    }));
const useGames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        games: null,
        isLoading: true,
        error: "",
        getGames: (category, name, limit, provider)=>{
            const games = get().games;
            if (!games) return null;
            const allGamesArrays = Object.values(games).flat();
            let flitedGames = allGamesArrays.filter((game)=>{
                if (category === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$game$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Categories"].Slots) {
                    return game.categories === category || game.categories == __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$types$2f$game$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Categories"].FastGames;
                } else {
                    return game.categories === category;
                }
            });
            if (provider && provider !== "all") {
                flitedGames = allGamesArrays.filter((game)=>game.title === provider);
            }
            if (name) {
                const searchLower = name.toLowerCase();
                flitedGames = flitedGames.filter((game)=>game.name.toLowerCase().includes(searchLower));
            }
            if (limit !== undefined && limit > 0) {
                return flitedGames.slice(0, limit);
            }
            return flitedGames;
        },
        getCustomeCategoriesGames: (category, search)=>{
            const games = get().games;
            if (!games) return null;
            const allGamesArrays = Object.values(games).flat();
            let flitedGames;
            if (category == "hot") {
                const gamesId = [
                    "8892",
                    "8891",
                    "8890",
                    "15808",
                    "15814",
                    "15815",
                    "15813",
                    "15810",
                    "15809",
                    "15065",
                    "15056",
                    "15812",
                    "7053",
                    "10269",
                    "9896"
                ];
                flitedGames = allGamesArrays.filter((game)=>gamesId.includes(game.id));
            }
            if (search) {
                const searchLower = search.toLowerCase();
                flitedGames = flitedGames.filter((game)=>game.name.toLowerCase().includes(searchLower));
            }
            return flitedGames;
        },
        getFavoriesGames: (gamesId)=>{
            const games = get().games;
            if (!games) return null;
            const allGamesArrays = Object.values(games).flat();
            const flitedGames = allGamesArrays.filter((game)=>gamesId.includes(game.id));
            return flitedGames;
        },
        setGames: (games)=>set((state)=>({
                    ...state,
                    games
                })),
        setLoading: (isLoading)=>set((state)=>({
                    ...state,
                    isLoading
                })),
        setError: (error)=>set((state)=>({
                    ...state,
                    error
                }))
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/GamesLoader.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
/* eslint-disable react-hooks/exhaustive-deps */ __turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$gamesApiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/features/gamesApiSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$zustond$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/src/lib/store.zustond.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
const GamesLoader = ()=>{
    _s();
    const { data: data, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$gamesApiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetchGamesListQuery"])();
    const { setLoading, setGames } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$zustond$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGames"])({
        "GamesLoader.useGames": (state)=>state
    }["GamesLoader.useGames"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GamesLoader.useEffect": ()=>{
            if (data && !isLoading) {
                setLoading(false);
                setGames(data.gamesList);
            }
        }
    }["GamesLoader.useEffect"], [
        data,
        isLoading
    ]);
    return null;
};
_s(GamesLoader, "lbBBnnEbELygNhpIrNIPRvR0UGM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$features$2f$gamesApiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFetchGamesListQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$zustond$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGames"]
    ];
});
_c = GamesLoader;
const __TURBOPACK__default__export__ = GamesLoader;
var _c;
__turbopack_refresh__.register(_c, "GamesLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/notifications/notification-toaster.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
/* eslint-disable @typescript-eslint/no-explicit-any */ // components/notification-toaster.tsx
__turbopack_esm__({
    "NotificationToaster": (()=>NotificationToaster)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pusher$2d$js$2f$dist$2f$web$2f$pusher$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/pusher-js/dist/web/pusher.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
const iconMap = {
    MONEY: "💲",
    BELL: "🔔",
    TROPHY: "🏆",
    WARNING: "⚠️",
    INFO: "ℹ️",
    default: "🔔"
};
function NotificationToaster({ userId }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotificationToaster.useEffect": ()=>{
            const createContainer = {
                "NotificationToaster.useEffect.createContainer": ()=>{
                    const container = document.createElement("div");
                    container.id = "notification-container";
                    container.className = `
        fixed bottom-4 right-4
        space-y-3
        z-50
        w-full max-w-xs
      `;
                    document.body.appendChild(container);
                    return container;
                }
            }["NotificationToaster.useEffect.createContainer"];
            const pusher = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pusher$2d$js$2f$dist$2f$web$2f$pusher$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](("TURBOPACK compile-time value", "7e03d2def5a250141d34"), {
                cluster: ("TURBOPACK compile-time value", "ap1")
            });
            const channel = pusher.subscribe(`user-${userId}`);
            channel.bind("new-notification", {
                "NotificationToaster.useEffect": (notification)=>{
                    const toastId = `toast-${Date.now()}`;
                    const toastElement = document.createElement("div");
                    toastElement.id = toastId;
                    toastElement.className = `
        notification-toast
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-lg shadow-lg
        px-4
        py-2
        cursor-pointer
        transform transition-all duration-300
        animate-in slide-in-from-right-8
        hover:shadow-xl
        relative
        overflow-hidden
      `;
                    // Add progress bar
                    const progressBar = document.createElement("div");
                    progressBar.className = `
        absolute bottom-0 left-0 right-0 h-1 bg-blue-500/20
        origin-left
        animate-progress
      `;
                    progressBar.style.animationDuration = "5000ms";
                    toastElement.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="text-2xl">
            ${iconMap[notification.icon] || iconMap.default}
          </span>
          <div class="flex-1">
            <h4 class="font-semibold text-gray-900 dark:text-white">
              ${notification.title}
            </h4>
            ${notification.description ? `
              <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
                ${notification.description}
              </p>
            ` : ""}
          </div>
          <button class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <X class="h-4 w-4" />
          </button>
        </div>
      `;
                    toastElement.appendChild(progressBar);
                    // Add close button functionality
                    const closeButton = toastElement.querySelector("button");
                    closeButton?.addEventListener("click", {
                        "NotificationToaster.useEffect": (e)=>{
                            e.stopPropagation();
                            dismissToast(toastElement);
                        }
                    }["NotificationToaster.useEffect"]);
                    // Add click handler
                    toastElement.addEventListener("click", {
                        "NotificationToaster.useEffect": ()=>{
                            router.push("/notifications");
                            dismissToast(toastElement);
                        }
                    }["NotificationToaster.useEffect"]);
                    // Add to container
                    const container = document.getElementById("notification-container") || createContainer();
                    container.prepend(toastElement);
                    // Auto-dismiss after 5 seconds
                    const timeoutId = setTimeout({
                        "NotificationToaster.useEffect.timeoutId": ()=>{
                            dismissToast(toastElement);
                        }
                    }["NotificationToaster.useEffect.timeoutId"], 5000);
                    // Store timeout ID for cleanup
                    toastElement.dataset.timeoutId = timeoutId.toString();
                }
            }["NotificationToaster.useEffect"]);
            const dismissToast = {
                "NotificationToaster.useEffect.dismissToast": (toastElement)=>{
                    toastElement.classList.add("animate-out", "fade-out", "slide-out-to-right-8");
                    toastElement.addEventListener("animationend", {
                        "NotificationToaster.useEffect.dismissToast": ()=>{
                            const timeoutId = toastElement.dataset.timeoutId;
                            if (timeoutId) clearTimeout(parseInt(timeoutId));
                            toastElement.remove();
                        }
                    }["NotificationToaster.useEffect.dismissToast"]);
                }
            }["NotificationToaster.useEffect.dismissToast"];
            return ({
                "NotificationToaster.useEffect": ()=>{
                    channel.unbind_all();
                    channel.unsubscribe();
                    // Clean up any remaining toasts
                    document.getElementById("notification-container")?.remove();
                }
            })["NotificationToaster.useEffect"];
        }
    }["NotificationToaster.useEffect"], [
        userId,
        router
    ]);
    return null;
}
_s(NotificationToaster, "vQduR7x+OPXj6PSmJyFnf+hU7bg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = NotificationToaster;
var _c;
__turbopack_refresh__.register(_c, "NotificationToaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js server component, client modules)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),
}]);

//# sourceMappingURL=src_1d1645._.js.map