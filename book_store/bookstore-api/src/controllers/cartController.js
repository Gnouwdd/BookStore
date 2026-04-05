const { Cart, CartItem, Book } = require("../models");

//Hàm tạo giỏ hàng cho người dùng.
const createCartIfNotExists = async (user_id) => {
    try {
        // Kiểm tra xem user_id có hợp lệ không
        if (!user_id) {
            throw new Error("user_id không hợp lệ");
        }

        // Tìm giỏ hàng của người dùng
        let cart = await Cart.findOne({ where: { user_id } });

        // Nếu chưa có thì tạo mới
        if (!cart) {
            console.log(`Không tìm thấy giỏ hàng cho user_id ${user_id}, tạo mới...`);
            cart = await Cart.create({ user_id });
        } else {
            console.log(`Đã có giỏ hàng cho user_id ${user_id}, không cần tạo mới.`);
        }

        return cart;
    } catch (error) {
        console.error("Lỗi khi kiểm tra hoặc tạo giỏ hàng:", error);
        throw error;
    }
};

// Hàm gọi tạo giỏ hàng
exports.createCart = async (req, res) => {
    try {
        const { user_id } = req.body;

        if (!user_id) {
            return res.status(400).json({ message: "user_id là bắt buộc" });
        }

        const cart = await createCartIfNotExists(user_id);
        res.status(200).json({ message: "Giỏ hàng đã được tạo hoặc đã tồn tại", cart });
    } catch (error) {
        console.error("Lỗi khi tạo giỏ hàng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

//Tạo và thêm sp vào giỏ hàng
exports.addToCart = async (req, res) => {
    try {
        const { user_id, book_id, quantity } = req.body;

        // Kiểm tra sản phẩm có tồn tại không
        const book = await Book.findByPk(book_id);
        if (!book) {
            return res.status(404).json({ message: "Sách không tồn tại" });
        }

        // Tạo giỏ hàng nếu chưa có
        const cart = await createCartIfNotExists(user_id);

        // Kiểm tra xem sản phẩm đã có trong giỏ hàng chưa
        let cartItem = await CartItem.findOne({
            where: { cart_id: cart.id, book_id }
        });

        if (cartItem) {
            // Nếu đã có, cập nhật số lượng
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            // Nếu chưa có, thêm mới
            cartItem = await CartItem.create({
                cart_id: cart.id,
                book_id,
                quantity
            });
        }

        res.status(200).json({ message: "Đã thêm vào giỏ hàng", cartItem });
    } catch (error) {
        console.error("Lỗi khi thêm vào giỏ hàng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

//Lấy sp theo id user
exports.getCart = async (req, res) => {
    try {
        const { user_id } = req.params;

        // Lấy giỏ hàng kèm các sản phẩm trong giỏ
        const cart = await Cart.findOne({
            where: { user_id },
            include: [
                {
                    model: CartItem,
                    as: "items",
                    include: [{ model: Book, as: "book" }]
                }
            ]
        });

        if (!cart) {
            return res.status(404).json({ message: "Giỏ hàng trống" });
        }

        res.status(200).json(cart);
    } catch (error) {
        console.error("Lỗi khi lấy giỏ hàng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
//Cập nhật 
exports.updateCartItem = async (req, res) => {
    try {
        const { cart_item_id, quantity } = req.body;

        // Kiểm tra sản phẩm trong giỏ hàng
        const cartItem = await CartItem.findByPk(cart_item_id);
        if (!cartItem) {
            return res.status(404).json({ message: "Sản phẩm không có trong giỏ hàng" });
        }

        if (quantity === 0) {
            // Xóa sản phẩm khỏi giỏ hàng nếu số lượng bằng 0
            await cartItem.destroy();
            return res.status(200).json({ message: "Đã xóa sản phẩm khỏi giỏ hàng" });
        }

        // Cập nhật số lượng
        cartItem.quantity = quantity;
        await cartItem.save();

        res.status(200).json({ message: "Cập nhật số lượng thành công", cartItem });
    } catch (error) {
        console.error("Lỗi khi cập nhật số lượng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const { item_id } = req.params; // Lấy item_id từ params

        // Kiểm tra sản phẩm có tồn tại trong giỏ hàng không
        const cartItem = await CartItem.findByPk(item_id);
        if (!cartItem) {
            return res.status(404).json({ message: "Sản phẩm không tồn tại trong giỏ hàng" });
        }

        // Xóa sản phẩm khỏi giỏ hàng
        await cartItem.destroy();

        res.status(200).json({ message: "Đã xóa sản phẩm khỏi giỏ hàng" });
    } catch (error) {
        console.error("Lỗi khi xóa sản phẩm khỏi giỏ hàng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
  //Xóa toàn bộ 
 exports.clearCart = async (req, res) => {
    try {
        const { user_id } = req.params;

        // Kiểm tra giỏ hàng
        const cart = await Cart.findOne({ where: { user_id } });
        if (!cart) {
            return res.status(404).json({ message: "Giỏ hàng không tồn tại" });
        }

        // Xóa toàn bộ CartItem trước
        await CartItem.destroy({ where: { cart_id: cart.id } });

        // Xóa giỏ hàng
        await cart.destroy();

        res.status(200).json({ message: "Đã xóa toàn bộ giỏ hàng" });
    } catch (error) {
        console.error("Lỗi khi xóa giỏ hàng:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
