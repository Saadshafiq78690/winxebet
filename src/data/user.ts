import { auth } from "@/auth";
import { db } from "@/lib/db";

export const findUserById = async (id: string) => {
  return await db.user.findUnique({ where: { id } });
};

export const findUserByPhone = async (phone: string) => {
  return await db.user.findUnique({ where: { phone } });
};

export const findUserByPlayerId = async (playerId: string) => {
  return await db.user.findUnique({ where: { playerId } });
};

export const findUserByReferId = async (referId: string) => {
  return await db.user.findUnique({ where: { referId } });
};

export const findCurrentUser = async () => {
  try {
  const session = await auth();
  console.log("session ", session);
    
    if (!session?.user?.id) {
      return null;
    }
    
    try {
      // Get user with wallet information
      const user = await db.user.findUnique({
        where: { id: session.user.id },
        include: { wallet: true }
      });
      
      return user;
    } catch (dbError) {
      // If database query fails, return basic user info from session
      console.error("Database error in findCurrentUser:", dbError);
      
      // Return a minimal user object with data from the session
      // This allows the app to continue functioning even with DB issues
      return {
        id: session.user.id,
        playerId: (session.user as any).playerId || null,
        name: session.user.name || "User",
        // Add minimal wallet info to prevent errors
        wallet: {
          balance: "0",
          currency: "BDT"
        }
      };
    }
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};
