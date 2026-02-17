const express = require("express");
const sequelize = require("./config/database");

const User = require("./models/user");
const Post = require("./models/posts");
const controller = require("./controllers/userController");

const app = express();
app.use(express.json());

// One-to-Many Association
User.hasMany(Post);
Post.belongsTo(User);

// Routes
app.post("/users", controller.createUser);
app.post("/users/:userId/posts", controller.createPost);
app.get("/users", controller.getUsers);

// Sync DB
sequelize.sync().then(() => {
  console.log("DB synced");
  app.listen(3000, () => console.log("Server running"));
});
