import { Clerk } from "@clerk/clerk-sdk-node";
// const clerkSecretKey = "sk_test_Qa9etpejCmsplaKo2wsv4csnf6yPjm4MuIqDuY9lnp"
const clerkSecretKey = "sk_test_dAoGDIYHzOTH9AFNer385O0p3HcQpSYJFHj16q1Gjc"


const clerk = new Clerk({
    secretKey: clerkSecretKey,
});

async function revokeInvitations() {
    try {
        let hasMore = true;
        let offset = 0;
        const limit = 100;

        while (hasMore) {
            const response = await clerk.invitations.getInvitationList({
                limit,
                offset,
            });

            const invitations = Array.isArray(response)
                ? response
                : response.data || [];

            if (!Array.isArray(invitations)) {
                throw new Error("Unexpected response format");
            }

            for (const invite of invitations) {
                // ✅ Only revoke ACTIVE invitations
                if (
                    invite.status === "pending" ||
                    invite.status === "rejected"
                ) {
                    try {
                        await clerk.invitations.revokeInvitation(invite.id);
                        console.log(`✅ Revoked (${invite.status}): ${invite.emailAddress}`);
                    } catch (err) {
                        console.log(`⚠️ Failed to revoke: ${invite.emailAddress}`);
                    }
                } else {
                    console.log(`⏭️ Skipped (${invite.status}): ${invite.emailAddress}`);
                }
            }

            hasMore = invitations.length === limit;
            offset += limit;
        }

        console.log("🎉 Done revoking invitations");
    } catch (error) {
        console.error("❌ Error:", error);
    }
}

revokeInvitations();