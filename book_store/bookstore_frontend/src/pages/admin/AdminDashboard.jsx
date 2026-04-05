import { useEffect, useState } from "react";
import axios from "axios";
import "/src/assets/styles/AdminDashboard.css";
import "/src/assets/styles/AdminNavbar.css";
import AdminNavbar from "../admin/AdminNavbar";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [, setFilteredOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    statusCounts: {},
    paymentCounts: {},
    ordersByDateData: [],  // Thêm dữ liệu thống kê theo ngày
  });

  // State cho bộ lọc ngày
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/api/orders")
      .then(res => {
        const orderData = res.data.orders || [];
        setOrders(orderData);
        setFilteredOrders(orderData);
        processStatistics(orderData);
      })
      .catch(err => console.error("Lỗi lấy danh sách đơn hàng:", err));
  }, []);

  // Xử lý thống kê đơn hàng
  const processStatistics = (orderData) => {
    let totalOrders = orderData.length;
    let totalRevenue = 0;
    let statusCounts = {};
    let paymentCounts = {};
    let ordersByDate = {};  // Dữ liệu thống kê theo ngày

    orderData.forEach(order => {
      totalRevenue += parseFloat(order.total_price);
      statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
      paymentCounts[order.payment_method] = (paymentCounts[order.payment_method] || 0) + 1;

      // Lấy ngày từ timestamp và nhóm theo ngày
      const orderDate = new Date(order.createdAt);
      const dateString = orderDate.toISOString().split('T')[0];  // Chuyển thành dạng "yyyy-mm-dd"
      
      if (!ordersByDate[dateString]) {
        ordersByDate[dateString] = 0;
      }
      ordersByDate[dateString] += 1;
    });

    // Chuyển dữ liệu theo ngày thành dạng mảng và sắp xếp từ cũ nhất đến mới nhất
    const ordersByDateData = Object.entries(ordersByDate)
      .map(([date, count]) => ({
        date,
        count,
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));  // Sắp xếp từ cũ đến mới

    setStats({ totalOrders, totalRevenue, statusCounts, paymentCounts, ordersByDateData });
  };

  // Xử lý lọc đơn hàng theo ngày
  const filterOrdersByDate = () => {
    if (!startDate || !endDate) return;

    const filtered = orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      return orderDate >= startDate && orderDate <= endDate;
    });

    setFilteredOrders(filtered);
    processStatistics(filtered);
  };

  // Dữ liệu cho biểu đồ cột
  const barChartData = Object.entries(stats.statusCounts).map(([status, count]) => ({
    status,
    count,
  }));

  // Dữ liệu cho biểu đồ tròn
  const pieChartData = Object.entries(stats.paymentCounts).map(([method, count]) => ({
    name: method,
    value: count,
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div>
      <AdminNavbar />
      <div className="admin-dashboard">
        <h2>📊 Bảng Điều Khiển Quản Trị</h2>

        {/* Bộ lọc ngày tháng */}
        <div className="filter-container">
          <h3>📅 Lọc theo ngày</h3>
          <div className="date-picker">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              placeholderText="Từ ngày"
            />
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              placeholderText="Đến ngày"
            />
            <button onClick={filterOrdersByDate}>Lọc</button>
          </div>
        </div>

        {/* Bảng thống kê */}
        <div className="stats-container">
          <div className="stat-box">
            <h3>📦 Tổng đơn hàng</h3>
            <p>{stats.totalOrders}</p>
          </div>
          <div className="stat-box">
            <h3>💰 Tổng doanh thu</h3>
            <p>{stats.totalRevenue.toLocaleString()} VND</p>
          </div>
        </div>

        {/* Biểu đồ cột và biểu đồ tròn nằm trên cùng một dòng */}
        <div className="chart-container">
          <div className="recharts-wrapper">
            <h3>📊 Thống kê đơn hàng theo trạng thái</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart 
                data={barChartData} 
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }} 
                isAnimationActive={true} // Bật hoạt ảnh cho biểu đồ
                animationDuration={1000} // Thời gian hoạt ảnh 1 giây
              >
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="recharts-wrapper">
            <h3>💳 Tỷ lệ các phương thức thanh toán</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart isAnimationActive={true} animationDuration={1000}> {/* Bật hoạt ảnh cho PieChart */}
                <Pie data={pieChartData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value">
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Biểu đồ thống kê đơn hàng theo thời gian */}
        <div className="recharts-wrapper">
          <h3>📅 Đơn hàng theo thời gian</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart 
              data={stats.ordersByDateData} 
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }} 
              isAnimationActive={true} 
              animationDuration={1000}
            >
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
