
const API_BASE_URL = "http://localhost:5000/api/Auth";

interface ApiResponse {
  message?: string;
  errors?: string[];
  token?: string;
  expiresAt?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
}

export interface VerifyEmailData {
  email: string;
  otp: string;
}

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.message ||
      data.errors?.join(", ") ||
      `Request failed (${response.status})`;

    throw new Error(message);
  }

  return data as T;
}

// REGISTER
export async function register(data: RegisterData) {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse<ApiResponse>(response);
}

// VERIFY EMAIL
export async function verifyEmail(data: VerifyEmailData) {
  const response = await fetch(`${API_BASE_URL}/verify-email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse<ApiResponse>(response);
}

// RESEND OTP
export async function resendOtp(email: string) {
  const response = await fetch(`${API_BASE_URL}/resend-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  return handleResponse<ApiResponse>(response);
}

// LOGIN
export async function login(data: LoginData) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<ApiResponse>(response);

  if (!result.token) {
    throw new Error("Login response did not contain an access token.");
  }

  sessionStorage.setItem("codespace-token", result.token);

  return result;
}

// LOGOUT
export function logout() {
  sessionStorage.removeItem("codespace-token");
}

// GET TOKEN
export function getToken() {
  return sessionStorage.getItem("codespace-token");
}

// GET CURRENT USER
export async function getCurrentUser() {
  const token = getToken();

  if (!token) {
    throw new Error("You are not authenticated.");
  }

  const response = await fetch(`${API_BASE_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return handleResponse(response);
}
