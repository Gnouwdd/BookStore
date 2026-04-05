import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi"; // Đưa API xử lý ra file riêng

const Login = () => {
  console.log("Trang login đã render"); // Kiểm tra trang có hiển thị không

  const [email, setEmail] = useState("");
  const [password_hash, setPasswordHash] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(email, password_hash);

      console.log("Dữ liệu API trả về:", data); // Kiểm tra API trả về gì

      localStorage.setItem("token", data.token);
      localStorage.setItem("user_id", data.user.id); // Thêm user_id
      localStorage.setItem("role", data.user.role); // Lấy role từ user

      // Điều hướng dựa vào role
      if (data.user.role === "admin") {
        navigate("/admin");
      } else if (data.user.role === "customer") {
        navigate("/home");
      } else {
        setError("Vai trò không hợp lệ!");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // CSS Styles
  const styles = {
    loginContainer: {
      width: '100%',
      maxWidth: '400px',
      margin: '0 auto',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      backgroundColor: '#ffffff',
    },
    heading: {
      textAlign: 'center',
      fontSize: '24px',
      marginBottom: '20px',
      color: '#333',
    },
    errorMessage: {
      color: 'red',
      fontSize: '14px',
      textAlign: 'center',
    },
    label: {
      fontSize: '14px',
      marginBottom: '5px',
      color: '#333',
      display: 'block',
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '15px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '14px',
      transition: 'all 0.3s ease',
    },
    button: {
      width: '100%',
      padding: '10px',
      backgroundColor: '#4CAF50',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      marginBottom: '10px', // Thêm khoảng cách giữa 2 nút
    },
    buttonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed',
    },
    registerButton: {
      width: '100%',
      padding: '10px',
      backgroundColor: '#007BFF',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
    },
  };

  return (
    <div style={styles.loginContainer}>
      <h2 style={styles.heading}>Đăng nhập</h2>
      {error && <p style={styles.errorMessage}>{error}</p>}
      <form style={styles.form} onSubmit={handleSubmit}>
        <div>
          <label style={styles.label}>Email:</label>
          <input
            style={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label style={styles.label}>Mật khẩu:</label>
          <input
            style={styles.input}
            type="password"
            value={password_hash}
            onChange={(e) => setPasswordHash(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {}),
          }}
          disabled={loading}
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>

      {/* Nút đăng ký */}
      <button
        style={styles.registerButton}
        onClick={() => navigate("/register")}
      >
        Đăng ký
      </button>
    </div>
  );
};

export default Login;
