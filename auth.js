// Dich vu xac thuc nguoi dung
const DEFAULT_SECRET = process.env.AUTH_SECRET;

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return typeof email === "string" && emailRegex.test(email);
}

function authenticateUser(email, password) {
  if (!validateEmail(email)) {
    return { status: 400, error: "Invalid email" };
  }

  if (email === "admin@example.com" && password === "123456") {
    if (!DEFAULT_SECRET) {
      return { status: 500, error: "Server configuration error" };
    }

    return { status: 200, token: DEFAULT_SECRET };
  }

  return { status: 401, error: "Unauthorized" };
}

module.exports = { authenticateUser, validateEmail };// Cap nhat chu thich bo sung
