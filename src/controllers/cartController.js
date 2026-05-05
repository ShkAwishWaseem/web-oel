const { AppDataSource } = require("../data-source");
const Cart = require("../entity/Cart");
const Product = require("../entity/Product");
const User = require("../entity/User");

const cartRepo = () => AppDataSource.getRepository("Cart");
const productRepo = () => AppDataSource.getRepository("Product");
const userRepo = () => AppDataSource.getRepository("User");


const addToCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const { productId, quantity = 1 } = req.body;

    const user = await userRepo().findOne({ where: { id: parseInt(userId) } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = await productRepo().findOne({ where: { id: parseInt(productId) } });
    if (!product) return res.status(404).json({ message: "Product not found" });


    let cartItem = await cartRepo().findOne({
      where: { user: { id: parseInt(userId) }, product: { id: parseInt(productId) } },
      relations: ["user", "product"],
    });

    if (cartItem) {

      cartItem.quantity += quantity;
      await cartRepo().save(cartItem);
    } else {
      cartItem = cartRepo().create({ user, product, quantity });
      await cartRepo().save(cartItem);
    }

    return res.status(201).json({ message: "Product added to cart", cartItem });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await userRepo().findOne({ where: { id: parseInt(userId) } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const cartItems = await cartRepo().find({
      where: { user: { id: parseInt(userId) } },
      relations: ["product"],
    });


    const totalBill = cartItems.reduce((sum, item) => {
      return sum + parseFloat(item.product.price) * item.quantity;
    }, 0);

    return res.status(200).json({
      userId: parseInt(userId),
      cartItems,
      totalBill: totalBill.toFixed(2),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


const updateCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cartItem = await cartRepo().findOne({
      where: {
        user: { id: parseInt(userId) },
        product: { id: parseInt(productId) },
      },
      relations: ["user", "product"],
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found for this user and product" });
    }

    cartItem.quantity = quantity;
    await cartRepo().save(cartItem);

    return res.status(200).json({ message: "Cart item updated", cartItem });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cartItem = await cartRepo().findOne({
      where: {
        user: { id: parseInt(userId) },
        product: { id: parseInt(productId) },
      },
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    await cartRepo().remove(cartItem);

    return res.status(200).json({ message: "Product removed from cart" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { addToCart, getCart, updateCartItem, removeFromCart };
