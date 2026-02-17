const User = require("../models/user");
const Post = require("../models/posts");

// Create User
exports.createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
};

// Create Post
exports.createPost = async (req, res) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content,
    UserId: req.params.userId
  });
  res.json(post);
};

// Get Users with Posts
exports.getUsers = async (req, res) => {
  const users = await User.findAll({
    include: Post
  });
  res.json(users);
};
