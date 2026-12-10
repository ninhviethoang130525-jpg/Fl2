import { Link, Route, Routes, useNavigate } from "react-router-dom";
import Bookings from "./pages/Bookings";
import BookingAdd from "./pages/BookingAdd";
import BookingEdit from "./pages/BookingEdit";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Đã đăng xuất!");
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/bookings">
            Cho thuê phòng khách sạn
          </Link>

          <div className="navbar-nav">
            <Link className="nav-link" to="/bookings">
              Danh sách đặt phòng
            </Link>

            <Link className="nav-link" to="/bookings/add">
              Thêm đặt phòng
            </Link>

            <Link className="nav-link" to="/login">
              Đăng nhập
            </Link>

            <Link className="nav-link" to="/register">
              Đăng ký
            </Link>

            <button
              className="btn btn-danger btn-sm ms-2"
              onClick={handleLogout}
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Bookings />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/bookings/add" element={<BookingAdd />} />
        <Route path="/bookings/:id/edit" element={<BookingEdit />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
};

export default App;