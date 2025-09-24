const User = require("../models/User");
const bcrypt = require("bcryptjs");

async function loadInitialUsers() {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
        const users = [
            {
                email: "user@example.com",
                password: await bcrypt.hash("userpassword", 10),
                displayName: "User",
                totalPoints: 3
            },
            // 15 utilisateurs fictifs pour le leaderboard
            {
                email: "alice@example.com",
                password: await bcrypt.hash("alicepass", 10),
                displayName: "Alice",
                totalPoints: 20
            },
            {
                email: "bob@example.com",
                password: await bcrypt.hash("bobpass", 10),
                displayName: "Bob",
                totalPoints: 18
            },
            {
                email: "carol@example.com",
                password: await bcrypt.hash("carolpass", 10),
                displayName: "Carol",
                totalPoints: 17
            },
            {
                email: "dave@example.com",
                password: await bcrypt.hash("davepass", 10),
                displayName: "Dave",
                totalPoints: 16
            },
            {
                email: "eve@example.com",
                password: await bcrypt.hash("evepass", 10),
                displayName: "Eve",
                totalPoints: 15
            },
            {
                email: "frank@example.com",
                password: await bcrypt.hash("frankpass", 10),
                displayName: "Frank",
                totalPoints: 14
            },
            {
                email: "grace@example.com",
                password: await bcrypt.hash("gracepass", 10),
                displayName: "Grace",
                totalPoints: 13
            },
            {
                email: "heidi@example.com",
                password: await bcrypt.hash("heidipass", 10),
                displayName: "Heidi",
                totalPoints: 12
            },
            {
                email: "ivan@example.com",
                password: await bcrypt.hash("ivanpass", 10),
                displayName: "Ivan",
                totalPoints: 11
            },
            {
                email: "judy@example.com",
                password: await bcrypt.hash("judypass", 10),
                displayName: "Judy",
                totalPoints: 10
            },
            {
                email: "mallory@example.com",
                password: await bcrypt.hash("mallorypass", 10),
                displayName: "Mallory",
                totalPoints: 9
            },
            {
                email: "oscar@example.com",
                password: await bcrypt.hash("oscarpass", 10),
                displayName: "Oscar",
                totalPoints: 8
            },
            {
                email: "peggy@example.com",
                password: await bcrypt.hash("peggypass", 10),
                displayName: "Peggy",
                totalPoints: 7
            },
            {
                email: "trent@example.com",
                password: await bcrypt.hash("trentpass", 10),
                displayName: "Trent",
                totalPoints: 6
            },
            {
                email: "victor@example.com",
                password: await bcrypt.hash("victorpass", 10),
                displayName: "Victor",
                totalPoints: 5
            },
            // Admin en dernier
            {
                email: "admin@example.com",
                password: await bcrypt.hash("adminpassword", 10),
                displayName: "Admin",
                roles: ["admin"],
                totalPoints: 17
            }
        ];
        await User.insertMany(users);
        console.log('Default users seeded');
    }
}

module.exports = { loadInitialUsers };