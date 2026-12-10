import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getBookings, deleteBooking } from "../services/booking";

const Bookings = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings
  });

  const mutation = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      alert("Xóa thành công!");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    }
  });

  const handleDelete = (id: string) => {
    if (window.confirm("Bạn có muốn xóa không?")) {
      mutation.mutate(id);
    }
  };

  if (isLoading) return <h3>Đang tải...</h3>;

  const result = data.filter((booking: any) =>
    booking.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Danh sách đặt phòng</h2>

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/bookings/add")}
      >
        Thêm đặt phòng
      </button>

      <input
        className="form-control mb-3"
        placeholder="Tìm tên khách hàng..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Tên khách hàng</th>
            <th>Loại phòng</th>
            <th>Ngày nhận</th>
            <th>Ngày trả</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>

        <tbody>
          {result.map((booking: any) => (
            <tr key={booking.id}>
              <td>{booking.customerName}</td>
              <td>{booking.roomType}</td>
              <td>{booking.checkIn}</td>
              <td>{booking.checkOut}</td>
              <td>{booking.status}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => navigate(`/bookings/${booking.id}/edit`)}
                >
                  Sửa
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(booking.id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}

          {result.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center">
                Không tìm thấy dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Bookings;