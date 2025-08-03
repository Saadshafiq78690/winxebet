"use client";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import GameOpeningLoader from "@/components/loader/GameOpeningLoader";
import useGetCurrentUser from "@/hook/useCurrentUser";
import { launchGameFromAnyAPI } from "@/lib/features/gameService";
import { useOpenGameMutation } from "@/lib/features/gamesApiSlice";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

// Constants for direct game launch if needed
const GAMEXA_OPEN_GAME_URL = 'https://jsgame.live/game/launch';
const HALL_ID = 'TBS0001';
const REDIRECT_TIMEOUT = 2000; // 2 seconds

// Add a function to generate a fallback URL directly in the client
const generateFallbackUrl = (gameId: string, playerId?: string | null) => {
  const sessionId = `${HALL_ID}_${gameId}_${playerId || 'anonymous_' + Date.now()}_${Date.now()}`;
  return `${GAMEXA_OPEN_GAME_URL}?session=${encodeURIComponent(sessionId)}`;
};

const Play = () => {
  const [openGame, { isLoading }] = useOpenGameMutation();
  const [isIframeLoading, setIsLoading] = useState(true);
  const gameId = useSearchParams().get("gameId") || "";
  const user: any = useGetCurrentUser();
  const router = useRouter();

  const [iframe, setIframe] = useState("");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("Game is not available");
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 3; // Increased retries

  // Track if we need to redirect instead of using iframe
  const [redirectMode, setRedirectMode] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState("");
  
  // Track if the redirect has been attempted
  const [redirectAttempted, setRedirectAttempted] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    if (!user) {
      console.log("User not authenticated, redirecting to login");
      setError(true);
      setErrorMessage("Please log in to play games");
      
      // Add a small delay before redirecting to show the error message
      const redirectTimer = setTimeout(() => {
        router.push("/login");
      }, 2000);
      
      return () => clearTimeout(redirectTimer);
    }

    // Check if we have a valid game ID
    if (!gameId) {
      setError(true);
      setErrorMessage("Invalid game selection");
      return;
    }

    console.log("Launching game with ID:", gameId, "for user:", user.id, "playerId:", user.playerId);

    const launchGame = async () => {
      try {
        // Make sure we're using the playerId from the user object, not the user.id
        const playerId = user?.playerId || user?.id;
        console.log(`Attempting to launch game with playerId: ${playerId}`);
        
        // Always generate a fallback URL in case API calls fail
        const fallbackUrl = generateFallbackUrl(gameId, playerId);
        
        try {
          const res = await launchGameFromAnyAPI(gameId, playerId, openGame);
          
          if (res && res.content && res.content.game) {
            // Get the game URL
            const url = res.content.game.url || fallbackUrl;
            
            console.log("Game URL:", url);
            console.log("Full response:", res);
            
            // For GameXA games, always use redirect mode
            setRedirectMode(true);
            setRedirectUrl(url);
            
            // Redirect after a short delay to show loading screen
            if (!redirectAttempted) {
              setRedirectAttempted(true);
              setTimeout(() => {
                try {
                  window.location.href = url;
                } catch (redirectError) {
                  console.error("Redirect error:", redirectError);
                  // If redirect fails, open in new tab
                  window.open(url, '_blank');
                }
              }, REDIRECT_TIMEOUT);
            }
          } else {
            throw new Error("Invalid response format from game API");
          }
        } catch (apiError: any) {
          console.error("API error:", apiError);
          
          // Use fallback URL if API call fails
          console.log("Using fallback URL due to API error");
          setRedirectMode(true);
          setRedirectUrl(fallbackUrl);
          
          // Redirect after a short delay to show loading screen
          if (!redirectAttempted) {
            setRedirectAttempted(true);
            setTimeout(() => {
              try {
                window.location.href = fallbackUrl;
              } catch (redirectError) {
                console.error("Redirect error:", redirectError);
                // If redirect fails, open in new tab
                window.open(fallbackUrl, '_blank');
              }
            }, REDIRECT_TIMEOUT);
          }
        }
      } catch (error: any) {
        console.error("Open game error:", error);
        
        // If all else fails, try one last direct fallback
        if (!redirectAttempted) {
          const lastResortUrl = generateFallbackUrl(gameId);
          console.log("Using last resort fallback URL:", lastResortUrl);
          
          setRedirectMode(true);
          setRedirectUrl(lastResortUrl);
          setRedirectAttempted(true);
          
          setTimeout(() => {
            try {
              window.location.href = lastResortUrl;
            } catch (redirectError) {
              console.error("Last resort redirect error:", redirectError);
              window.open(lastResortUrl, '_blank');
            }
          }, REDIRECT_TIMEOUT);
          return;
        }
        
        // Check for specific error messages
        let errorMsg = error.message || "Failed to launch game. Please try again.";
        
        // Handle error 00 specifically
        if (errorMsg.includes("00") || errorMsg.includes("error 00")) {
          errorMsg = "Game launch failed (Error 00). This may be due to an issue with your player account. Please contact support.";
        }
        
        // Handle URL errors specifically
        if (errorMsg.includes("URL") || errorMsg.includes("url")) {
          errorMsg = "Failed to construct game URL. Please try again or contact support.";
        }
        
        // Handle connection errors
        if (errorMsg.includes("ECONNRESET") || errorMsg.includes("aborted") || 
            errorMsg.includes("network") || errorMsg.includes("timeout")) {
          errorMsg = "Connection error. Please check your internet connection and try again.";
        }
        
        // Handle database errors
        if (errorMsg.includes("database") || errorMsg.includes("prisma") || 
            errorMsg.includes("DB") || errorMsg.includes("connection")) {
          errorMsg = "Server connection issue. Please try again later.";
        }
        
        // If we haven't reached max retries, try again
        if (retryCount < MAX_RETRIES) {
          console.log(`Retrying game launch (attempt ${retryCount + 1} of ${MAX_RETRIES})...`);
          setRetryCount(retryCount + 1);
          // Try again after a short delay
          setTimeout(launchGame, 1500); // Increased delay between retries
        } else {
          setError(true);
          setErrorMessage(errorMsg);
        }
      }
    };

    launchGame();
  }, [gameId, user, router, openGame, retryCount]);

  // Handle iframe load errors
  const handleIframeError = () => {
    console.log("Iframe load error, switching to redirect mode");
    if (iframe && !redirectMode) {
      setRedirectMode(true);
      setRedirectUrl(iframe);
      window.location.href = iframe;
    }
  };

  const handleRetry = () => {
    setError(false);
    setIsLoading(true);
    setRetryCount(0); // Reset retry count
    setRedirectAttempted(false); // Reset redirect attempt flag
  };

  const handleManualRedirect = () => {
    if (redirectUrl) {
      try {
        window.location.href = redirectUrl;
      } catch (redirectError) {
        console.error("Manual redirect error:", redirectError);
        // If redirect fails, open in new tab
        window.open(redirectUrl, '_blank');
      }
    }
  };

  return (
    <div>
      {(isLoading || isIframeLoading) && !error && !redirectMode && <GameOpeningLoader />}
      
      {redirectMode && !error && (
        <div className="w-full h-screen flex flex-col items-center justify-center">
          <GameOpeningLoader />
          <p className="text-white mt-4">Redirecting to game...</p>
          <button 
            onClick={handleManualRedirect}
            className="mt-4 bg-[#006165] text-white px-4 py-2 rounded-md"
          >
            Click here if not redirected automatically
          </button>
        </div>
      )}
      
      {!isLoading && !error && iframe && !redirectMode && (
        <div className="w-full h-screen ">
          <iframe
            src={iframe}
            className="w-full h-full border-0 rounded-b-lg"
            onLoad={() => setIsLoading(false)}
            onError={handleIframeError}
            allowFullScreen
          />
        </div>
      )}
      
      {!isLoading && error && (
        <div className="w-full h-screen bg-[#006165] flex justify-center items-center">
          <div className="w-[280px] md:w-[320px] lg:w-[350px] bg-white overflow-hidden rounded-xl">
            <div className="h-[70%] w-full bg-red-500 px-8 py-2">
              <h3 className="text-2xl font-semibold text-white">Error</h3>

              <p className="text-sm font-normal text-white tracking-wide">
                {errorMessage}
              </p>
            </div>

            <div className="flex justify-between items-end pb-4 pr-4 pl-4">
              <button 
                onClick={handleRetry}
                className="mt-4 bg-[#006165] text-white px-4 py-2 rounded-md"
              >
                Try Again
              </button>
              <Link href="/" className="mt-4">
                <SecondaryButton>Go Home</SecondaryButton>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Play;
