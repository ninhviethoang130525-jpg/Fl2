const API = "http://localhost:3000";

export const register = (user: any) => {
  return fetch(`${API}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  }).then(res => {
    if (!res.ok) throw new Error("Đăng ký thất bại!");
    return res.json();
  });
};

export const login = (user: any) => {
  return fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  }).then(res => {
    if (!res.ok) throw new Error("Email hoặc mật khẩu không đúng!");
    return res.json();
  });
};  