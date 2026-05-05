const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    email: {
      type: "varchar",
      unique: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "user",
    },
    
    cartItems: {
      type: "one-to-many",
      target: "Cart",
      inverseSide: "user",
    },
  },
});
