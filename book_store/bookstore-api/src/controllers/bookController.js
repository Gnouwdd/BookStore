  const { Op } = require("sequelize"); // ✅ Cần thêm dòng này vào đầu file
  const path = require("path");
  const fs = require("fs"); // Cũng cần thiết để xóa file ảnh
  const Book = require("../models/book");
  const BookImage = require("../models/bookImage");

  // Lấy tất cả sách
  exports.getAllBooks = async (req, res) => {
    try {
      const books = await Book.findAll({ include: { model: BookImage, as: "images" } });
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: "Lỗi server", error });
    }
  };

  // Lấy sách theo ID
  exports.getBookById = async (req, res) => {
    try {
      const book = await Book.findByPk(req.params.id, { include: { model: BookImage, as: "images" } });
      if (!book) return res.status(404).json({ message: "Không tìm thấy sách" });
      res.json(book);
    } catch (error) {
      res.status(500).json({ message: "Lỗi server", error });
    }
  };


  exports.getBookByName = async (req, res) => {
      try {
          const searchTerm = req.query.q; // ✅ Lấy từ khóa từ query string
          console.log("Từ khoá tìm kiếm:", searchTerm); // Debug

          if (!searchTerm) {
              return res.status(400).json({ message: "Vui lòng nhập từ khoá tìm kiếm" });
          }

          const books = await Book.findAll({
              where: {
                  title: { [Op.like]: `%${searchTerm}%` } // ✅ Tìm kiếm gần đúng theo title
              },
              include: { model: BookImage, as: "images" },
          });

          if (books.length === 0) {
              return res.status(404).json({ message: "Không tìm thấy sách nào" });
          }

          res.json(books);
      } catch (error) {
          console.error("Lỗi tìm kiếm sách:", error);
          res.status(500).json({ message: "Lỗi server" });
      }
  };
  exports.getBooksByAuthor = async (req, res) => {
    try {
      const author = req.query.author;
  
      if (!author) {
        return res.status(400).json({ message: "Vui lòng nhập tên tác giả" });
      }
  
      const books = await Book.findAll({
        where: {
          author: { [Op.like]: `%${author}%` }, // Tìm kiếm theo tên tác giả
        },
        include: [{ model: BookImage, as: "images" }],
      });
  
      if (!books || books.length === 0) {
        return res.status(404).json({ message: "Không tìm thấy sách nào của tác giả này" });
      }
  
      res.json(books);
    } catch (error) {
      console.error("Lỗi khi tìm sách theo tác giả:", error);
      res.status(500).json({ message: "Lỗi server" });
    }
  };
  
  
  // Lấy sách theo category_id
  exports.getBooksByCategory = async (req, res) => {
    try {
      const { category_id } = req.params;
      
      // Tìm sách theo category_id
      const books = await Book.findAll({
        where: { category_id },
        include: { model: BookImage, as: "images" },
      });

      // Kiểm tra nếu không có sách nào
      if (!books.length) {
        return res.status(404).json({ message: "Không có sách nào trong danh mục này" });
      }

      res.json(books);
    } catch (error) {
      console.error("Lỗi khi lấy sách theo category:", error);
      res.status(500).json({ message: "Lỗi server", error });
    }
  };

  // Thêm sách mới với ảnh bìa và ảnh phụ
  exports.createBook = async (req, res) => {
      try {
        const { title, author, category_id, price, stock, description } = req.body;
    
        // Kiểm tra file upload
        console.log("FILES:", req.files);
        console.log("BODY:", req.body);
    
        // Ảnh bìa là file đầu tiên
        const cover_image = req.files?.["cover_image"] ? `/uploads/${req.files["cover_image"][0].filename}` : null;
    
        // Tạo sách
        const book = await Book.create({ title, author, category_id, price, stock, description, cover_image });
    
        // Nếu có ảnh phụ, lưu vào bảng book_images
        if (req.files?.["images"]) {
          const bookImages = req.files["images"].map((file) => ({
            book_id: book.id,
            image_url: `/uploads/${file.filename}`,
          }));
          await BookImage.bulkCreate(bookImages);
        }
    
        res.status(201).json({ message: "Thêm sách thành công", book });
      } catch (error) {
        console.error("LỖI CHI TIẾT:", error); // In lỗi ra console
        res.status(500).json({ message: "Lỗi khi thêm sách", error: error.message });
      }
    };
    

  // Cập nhật sách
  exports.updateBook = async (req, res) => {
    try {
      const { id } = req.params; // ID của sách cần cập nhật
      const { title, author, category_id, price, stock, description } = req.body;

      // Kiểm tra sách có tồn tại không
      const book = await Book.findByPk(id);
      if (!book) {
        return res.status(404).json({ message: "Sách không tồn tại" });
      }

      // Cập nhật thông tin sách
      await book.update({ title, author, category_id, price, stock, description });

      // Kiểm tra và cập nhật ảnh bìa (cover_image)
      if (req.files?.["cover_image"]) {
        book.cover_image = `/uploads/${req.files["cover_image"][0].filename}`;
        await book.save();
      }

      // Cập nhật danh sách ảnh phụ (nếu có)
      if (req.files?.["images"]) {
        // Xóa ảnh cũ (có thể bỏ qua nếu không cần)
        await BookImage.destroy({ where: { book_id: id } });

        // Lưu ảnh mới
        const bookImages = req.files["images"].map((file) => ({
          book_id: id,
          image_url: `/uploads/${file.filename}`,
        }));
        await BookImage.bulkCreate(bookImages);
      }

      res.status(200).json({ message: "Cập nhật sách thành công", book });
    } catch (error) {
      console.error("Lỗi khi cập nhật sách:", error);
      res.status(500).json({ message: "Lỗi server", error: error.message });
    }
  };

  // Xóa sách
  exports.deleteBook = async (req, res) => {
    try {
      const { id } = req.params;

      // Kiểm tra sách có tồn tại không
      const book = await Book.findByPk(id, {
        include: { model: BookImage, as: "images" }, // Dùng alias 'images'
      });

      if (!book) {
        return res.status(404).json({ message: "Sách không tồn tại" });
      }

      // Xóa ảnh bìa nếu có
      if (book.cover_image) {
        const coverPath = path.join(__dirname, "..", "public", book.cover_image);
        if (fs.existsSync(coverPath)) {
          fs.unlinkSync(coverPath);
        }
      }

      // Xóa tất cả ảnh phụ liên quan
      if (book.images.length > 0) {
        book.images.forEach((image) => {
          const imagePath = path.join(__dirname, "..", "public", image.image_url);
          if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
          }
        });

        // Xóa ảnh phụ trong database
        await BookImage.destroy({ where: { book_id: id } });
      }

      // Xóa sách khỏi database
      await book.destroy();

      res.status(200).json({ message: "Xóa sách thành công" });
    } catch (error) {
      console.error("Lỗi khi xóa sách:", error);
      res.status(500).json({ message: "Lỗi server", error: error.message });
    }
  };
