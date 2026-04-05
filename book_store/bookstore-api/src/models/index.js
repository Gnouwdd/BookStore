const db = require("../config/dbConnection");
const Cart = require("./cart");
const CartItem = require("./cartItem");
const User = require("./userModel");
const Book = require("./book");

// Gọi associate() để thiết lập quan hệ
Cart.associate({ User, CartItem });
CartItem.associate({ Cart, Book });

module.exports = { Cart, CartItem, User, Book };
