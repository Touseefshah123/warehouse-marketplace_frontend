import { Clerk } from "@clerk/clerk-sdk-node";
const clerkSecretKey = "sk_test_Qa9etpejCmsplaKo2wsv4csnf6yPjm4MuIqDuY9lnp"
const clerkSecretKeyTouseef = "sk_test_dAoGDIYHzOTH9AFNer385O0p3HcQpSYJFHj16q1Gjc"
const clerkSecretKeySahad = "sk_test_Qa9etpejCmsplaKo2wsv4csnf6yPjm4MuIqDuY9lnp"
const clerkSecretKeyDefault = "sk_test_dAoGDIYHzOTH9AFNer385O0p3HcQpSYJFHj16q1Gjc"

const clerk = new Clerk({ secretKey: clerkSecretKey });

// async function deleteAllUsers() {
//     const users = await clerk.users.getUserList();

//     for (const user of users) {
//         await clerk.users.deleteUser(user.id);
//         console.log(`Deleted user: ${user.id}`);
//     }

//     console.log("All users deleted");
// }

async function deleteAllUsers() {
    let hasMore = true;

    while (hasMore) {
        const users = await clerk.users.getUserList({
            limit: 50
        });
        // console.log("Users: ", users);

        if (users.length === 0) {
            hasMore = false;
            break;
        }

        for (const user of users) {
            await clerk.users.deleteUser(user.id);
            console.log(`Deleted user: \n ID: ${user.id} \n Email: ${user.emailAddresses[0].emailAddress}`);
        }
    }

    console.log("All users deleted");
}

deleteAllUsers();