import { clerkClient } from "@clerk/nextjs/server";

/**
 * Enable bypassClientTrust for a given user
 */
export const enableBypassClientTrust = async (userId: string) => {
  try {
    if (!userId) {
      throw new Error("User ID is required");
    }

    const client = await clerkClient(); // ✅ FIX

    const updatedUser = await client.users.updateUser(userId, {
      unsafeMetadata: {
        bypassClientTrust: true,
      },
    });

    return {
      success: true,
      user: updatedUser,
    };
  } catch (error) {
    console.error("Error enabling bypassClientTrust:", error);

    return {
      success: false,
      error,
    };
  }
};