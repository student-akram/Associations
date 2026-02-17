const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "association_db",
  "root",
  "root",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

module.exports = sequelize;
