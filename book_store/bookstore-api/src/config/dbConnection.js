const { Sequelize } = require('sequelize');

// Kết nối tới cơ sở dữ liệu MySQL
const sequelize = new Sequelize('book_store', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

sequelize.authenticate()
  .then(() => {
    console.log('Database connected!');
  })
  .catch(err => {
    console.error('Database connection error:', err);
  });

module.exports = sequelize;
