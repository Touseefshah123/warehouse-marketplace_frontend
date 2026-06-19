import { Clerk } from "@clerk/clerk-sdk-node";
const clerkSecretKey = "sk_test_Qa9etpejCmsplaKo2wsv4csnf6yPjm4MuIqDuY9lnp"

const clerk = new Clerk({
    secretKey: clerkSecretKey, // use .env
});

// async function getAllUsers() {
//     let allUsers = [];
//     let hasMore = true;

//     while (hasMore) {
//         const users = await clerk.users.getUserList({
//             limit: 100
//         });

//         if (users.length === 0) {
//             hasMore = false;
//             break;
//         }

//         allUsers = allUsers.concat(users);
//     }

//     return allUsers;
// }

async function getAllUsers() {
    let allUsers = [];
    let offset = 0;
    const limit = 100;

    while (true) {
        const users = await clerk.users.getUserList({
            limit,
            offset,
        });

        if (users.length === 0) break;

        allUsers = allUsers.concat(users);

        offset += limit; // move to next page
    }

    return allUsers;
}

async function printUsersSummary() {
    const users = await getAllUsers();

    console.log("\n========= USERS SUMMARY =========");
    console.log(`Total Users: ${users.length}\n`);

    console.log("========= USER EMAILS =========");

    users.forEach((user, index) => {
        const email = user.emailAddresses?.[0]?.emailAddress || "No Email";

        console.log(`${index + 1}. ${email}`);
    });

    console.log("\n========= DETAILED SUMMARY =========");

    users.forEach((user, index) => {
        const email = user.emailAddresses?.[0]?.emailAddress || "No Email";

        console.log(`
        User #${index + 1}
        ID: ${user.id}
        Email: ${email}
        Created At: ${new Date(user.createdAt).toLocaleString()}
        -----------------------------------
        `);
    });
}

printUsersSummary();