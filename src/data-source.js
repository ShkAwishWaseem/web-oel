const { DataSource } = require("typeorm");
const User = require("./entity/User");
const Product = require("./entity/Product");
const Cart = require("./entity/Cart");

const AppDataSource = new DataSource({
  type: "postgres",         
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "12345678",
  database: process.env.DB_NAME || "cart_db",
  synchronize: true,        
  logging: false,
  entities: [User, Product, Cart],
});

module.exports = { AppDataSource };
