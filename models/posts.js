const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Post = sequelize.define("Post", {
  title: DataTypes.STRING,
  content: DataTypes.STRING
});

module.exports = Post;
