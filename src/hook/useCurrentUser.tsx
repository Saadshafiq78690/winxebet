"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

const useCurrentUser = () => {
  const session = useSession();
  const [userData, setUserData] = useState<any>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // When session changes, update the user data
    try {
      if (session.status === "authenticated" && session.data?.user) {
        setUserData(session.data.user);
        setError(null);
      } else if (session.status === "unauthenticated") {
        setUserData(null);
        setError(null);
      } else if (session.status === "loading") {
        // Do nothing while loading
      } else {
        // Handle potential error state
        console.warn("Session in unknown state:", session);
        setUserData(null);
      }
    } catch (err: any) {
      console.error("Error in useCurrentUser:", err);
      setError(err);
    }
  }, [session.status, session.data]);

  // Return user data if available
  return userData;
};

export default useCurrentUser;
