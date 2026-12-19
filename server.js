const express = require("express");
const fs = require("fs/promises");
const app = express();
const PORT = 3000;
app.use(express.json());
async function readUsers() {
  const data = await fs.readFile("users.json", "utf8");
    const users = JSON.parse(data);
    return users;
}
app.post("/user", async (req, res) => {
    const userData = req.body;
    const users = await readUsers();
 for (const id in users) {
        if (users[id].email === userData.email) {
            return res.status(409).json({
                message: "Email already exists"
            });  }
    }

    let newId = 1;

 for (const id in users) {
        if (Number(id) >= newId) {
            newId = Number(id) + 1;
        }
    }
    users[newId] = userData;

    await fs.writeFile(
        "users.json",
        JSON.stringify(users, null, 2)
    );
    return res.status(201).json({
        message: "User added successfully",
        user: userData
    });
}); 
app.patch("/user/:id", async (req, res) => {

    const userId = req.params.id;
    const users = await readUsers();

    if (!users[userId]) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    const updatedData = req.body;
    if (updatedData.name !== undefined) {
        users[userId].name = updatedData.name;
    }
 if (updatedData.age !== undefined) {
        users[userId].age = updatedData.age;
    }
 if (updatedData.email !== undefined) {
        users[userId].email = updatedData.email;
    }

    await fs.writeFile(
        "users.json",
        JSON.stringify(users, null, 2)
    );
    return res.status(200).json({
        message: "User updated successfully",
        user: users[userId]
    });
});
app.delete("/user", async (req, res) => {
    const userId = req.body.id;
    const users = await readUsers();

    if (!userId) {
        return res.status(400).json({
            message: "User ID is required"
        });
    }
    if (!users[userId]) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    delete users[userId];

    await fs.writeFile(
        "users.json",
        JSON.stringify(users, null, 2)
    );

    return res.status(200).json({
        message: "User deleted successfully"
    });

}); 
app.get("/user/getByName", async (req, res) => {
    const userName = req.query.name;
 const users = await readUsers();
    for (const id in users) {
        if (users[id].name === userName) {
            return res.status(200).json({
                user: users[id]
            });
        }
    }
    return res.status(404).json({
        message: "User not found"
    });
});
app.get("/user", async (req, res) => {
    const users = await readUsers();
    return res.status(200).json({
  users: users
    });

}); 
app.get("/user/filter", async (req, res) => {
const minAge = Number(req.query.minAge);
 const users = await readUsers();
 const filteredUsers = {};
    for (const id in users) {
        if (users[id].age >= minAge) {
     filteredUsers[id] = users[id];
        }
    }
    return res.status(200).json({
        users: filteredUsers
    });

});
app.get("/user/:id", async (req, res) => {
    const userId = req.params.id;

    const users = await readUsers();

    if (!users[userId]) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json({
        user: users[userId]
    });
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});