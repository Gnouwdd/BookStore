import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import BookList from "./pages/BookList";
import Cart from "./pages/cart";
import BookDetail from "./pages/BookDetail";
import CategoryPage from "./pages/CategoryPage";
import Header from "./pages/Header";
import OrderPage from "./pages/OrderPage";
import BookSearch from "./pages/BookSearch";
import MomoPayment from "./pages/MomoPayment";
import PaymentSuccess from "./pages/PaymentSuccess";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetail from "./pages/OrderDetail";
import OrderList from "./pages/OrderList";
import ReviewPage from "./pages/ReviewPage";
import ReviewDetail from "./pages/ReviewDetail";
import { ToastContainer } from "react-toastify";
import BookAdmin from "./pages/admin/book/BookAdmin";
import AddBook from "./pages/admin/book/AddBook";
import EditBook from "./pages/admin/book/EditBook";
import AdminLayout from "./layouts/AdminLayout"; // Import layout admin
import "./assets/styles/app.css";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CategoryAdmin from "./pages/admin/category/CategoryAdmin";
import OrderAdmin from "./pages/admin/order/OrderAdmin";
import UserManagement from "./pages/admin/user/UserAdmin";
import PromotionAdmin from "./pages/admin/promotion/PromotionAdmin";
import Chatbot from "./pages/Chatbot/Chatbot";
import Register from "./pages/Register";


const AppContent = () => {
  const location = useLocation();
  const hideHeader = location.pathname.startsWith("/admin") || location.pathname === "/"; // Ẩn header trên trang admin và login

  return (
    <>
      {!hideHeader && <Header />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/cart/:id" element={<Cart />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/ct/:categoryId" element={<CategoryPage />} />
        <Route path="/booksearch" element={<BookSearch />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/momo-payment" element={<MomoPayment />} />
        <Route path="/payment_success" element={<PaymentSuccess />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-details/:orderId" element={<OrderDetail />} />
        <Route path="/orders/customer/:customerId" element={<OrderList />} />
        <Route path="/review/:orderId" element={<ReviewPage />} />
        <Route path="/review/view/:orderId" element={<ReviewDetail />} />
          <Route path="/chatbot" element={<Chatbot />} />
        {/* Khu vực Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="books" element={<BookAdmin />} />
          <Route path="books/add" element={<AddBook />} />
          <Route path="books/edit/:id" element={<EditBook />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="categories" element={<CategoryAdmin />} />
          <Route path="orders" element={<OrderAdmin />} />
          <Route path="users" element={<UserManagement />} />

          <Route path="promotions" element={<PromotionAdmin />} />
        
        </Route>
      </Routes>
      <ToastContainer />
    </>
  );
};

const AppRoutes = () => {
  return (
    <Router>
      <div className="page-container">
        <AppContent />
      </div>
    </Router>
  );
};

export default AppRoutes;
