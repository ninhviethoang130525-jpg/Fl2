const API = "http://localhost:3000/bookings";

export const getBookings = () => {
  return fetch(API).then(res => res.json());
};

export const getBooking = (id: string) => {
  return fetch(`${API}/${id}`).then(res => res.json());
};

export const addBooking = (booking: any) => {
  return fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(booking)
  }).then(res => res.json());
};

export const updateBooking = (id: string, booking: any) => {
  return fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(booking)
  }).then(res => res.json());
};

export const deleteBooking = (id: string) => {
  return fetch(`${API}/${id}`, {
    method: "DELETE"
  }).then(res => res.json());
};