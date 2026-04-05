const bcrypt = require('bcryptjs');
const User = require('../models/userModel'); // Model cho users
const Customer = require('../models/customerModel'); // Model cho customers
// Thêm người dùng mới
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body; // Lưu ý dùng `password` thay vì `password_hash`

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Required fields: name, email, password' });
    }

    // Kiểm tra xem email đã tồn tại chưa
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email đã tồn tại!' });
    }

    // Kiểm tra xem số điện thoại đã tồn tại chưa (nếu có)
    if (phone) {
      const existingPhone = await Customer.findOne({ where: { phone } });
      if (existingPhone) {
        return res.status(400).json({ error: 'Số điện thoại đã được sử dụng!' });
      }
    }

    // Mã hóa mật khẩu trước khi lưu
    const hashedPassword = await bcrypt.hash(password, 10); // Mã hóa mật khẩu với salt rounds là 10

    // Tạo mới người dùng với mật khẩu đã mã hóa
    const newUser = await User.create({
      name,
      email,
      password_hash: hashedPassword, // Sử dụng `password_hash` để lưu mật khẩu đã mã hóa
      role,
    });

    if (role === 'customer') {
      // Nếu role là customer, thêm vào bảng customers
      const newCustomer = await Customer.create({
        user_id: newUser.id, // Gán user_id từ người dùng vừa tạo
        phone: phone || null, // Nếu không có số điện thoại, set null
      });

      return res.status(201).json({
        message: 'User created successfully and added to customers',
        user: newUser,
        customer: newCustomer,
      });
    }

    return res.status(201).json({
      message: 'User created successfully',
      user: newUser,
    });

  } catch (err) {
    console.error('Error:', err);
    return res.status(500).json({ error: err.message });
  }
};

// Cập nhật thông tin người dùng
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role, phone } = req.body;

  try {
    // Tìm người dùng trong bảng users
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Cập nhật thông tin người dùng trong bảng users
    let updatedData = { name, email, role };

    // Nếu có mật khẩu mới, mã hóa và cập nhật
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updatedData.password_hash = hashedPassword;
    }

    await User.update(updatedData, { where: { id } });

    // Cập nhật số điện thoại trong bảng customer
    if (phone) {
      // Tìm thông tin khách hàng
      const customer = await Customer.findOne({ where: { user_id: id } });

      if (customer) {
        // Nếu đã có thông tin khách hàng, cập nhật số điện thoại
        await Customer.update({ phone }, { where: { user_id: id } });
      } else {
        // Nếu không có thông tin khách hàng, tạo mới
        await Customer.create({ user_id: id, phone });
      }
    }

    res.status(200).json({ message: "User and customer information updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    // Tìm user theo ID
    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Nếu user là customer, xóa trong bảng customers trước
    if (user.role === 'customer') {
      await Customer.destroy({ where: { user_id: id } });
    }

    // Sau đó xóa user trong bảng users
    await User.destroy({ where: { id } });

    return res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
// Lấy tất cả người dùng
exports.getAllUsers = (req, res) => {
  User.findAll()
    .then(users => res.status(200).json(users))
    .catch(err => res.status(500).json({ error: err.message }));
};

// Lấy người dùng theo ID
exports.getUserById = (req, res) => {
  const { id } = req.params;

  User.findByPk(id)
    .then(user => {
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json(user);
    })
    .catch(err => res.status(500).json({ error: err.message }));
};
