import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getBooking, updateBooking } from "../services/booking";

const BookingEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    customerName: "",
    roomType: "Phòng đơn",
    checkIn: "",
    checkOut: "",
    status: "đã đặt"
  });

  const { data, isLoading } = useQuery({
    queryKey: ["booking", id],
    queryFn: () => getBooking(id!)
  });

  useEffect(() => {
    if (data) {
      setForm({
        customerName: data.customerName,
        roomType: data.roomType,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        status: data.status
      });
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: (booking: any) => updateBooking(id!, booking),
    onSuccess: () => {
      alert("Cập nhật thành công!");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      navigate("/bookings");
    }
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!form.customerName || !form.checkIn || !form.checkOut) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (form.checkOut <= form.checkIn) {
      alert("Ngày trả phòng phải sau ngày nhận phòng!");
      return;
    }

    mutation.mutate(form);
  };

  if (isLoading) return <h3>Đang tải...</h3>;

  return (
    <div className="container mt-4">
      <h2>Sửa đặt phòng</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Tên khách hàng</label>
          <input
            className="form-control"
            value={form.customerName}
            onChange={e =>
              setForm({ ...form, customerName: e.target.value })
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Loại phòng</label>
          <select
            className="form-select"
            value={form.roomType}
            onChange={e => setForm({ ...form, roomType: e.target.value })}
          >
            <option>Phòng đơn</option>
            <option>Phòng đôi</option>
            <option>Phòng VIP</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Ngày nhận phòng</label>
          <input
            type="date"
            className="form-control"
            value={form.checkIn}
            onChange={e => setForm({ ...form, checkIn: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Ngày trả phòng</label>
          <input
            type="date"
            className="form-control"
            value={form.checkOut}
            onChange={e => setForm({ ...form, checkOut: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Trạng thái</label>
          <select
            className="form-select"
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <option value="đã đặt">Đã đặt</option>
            <option value="đã hủy">Đã hủy</option>
          </select>
        </div>

        <button className="btn btn-primary me-2" type="submit">
          Cập nhật
        </button>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => navigate("/bookings")}
        >
          Quay lại
        </button>
      </form>
    </div>
  );
};

export default BookingEdit;