export const API_BASE_URL = "https://sapidity-backend-production.up.railway.app";

const AUTH_STORAGE_KEY = "sapidity-admin-auth";

export type EnquiryStatus = "CAPTURED" | "RECEIVED" | "IN_PROGRESS" | "RESPONDED" | "CLOSED";

export type Enquiry = {
  id: number;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  serviceInterest: string | null;
  message: string;
  createdDate: string;
  status: EnquiryStatus;
};

export type AuthResponse = {
  username: string;
  roles: string[];
  authenticated: boolean;
};

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "UnauthorizedError";
  }
}

function basicToken(username: string, password: string) {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  return `Basic ${btoa(String.fromCharCode(...bytes))}`;
}

export function getStoredAuth(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(AUTH_STORAGE_KEY);
}

export function clearStoredAuth() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
}

export async function login(username: string, password: string): Promise<AuthResponse> {
  const token = basicToken(username, password);
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { Authorization: token, Accept: "application/json" },
  });
  if (response.status === 401 || response.status === 403) throw new UnauthorizedError();
  if (!response.ok) throw new Error(`Login failed with status ${response.status}`);

  const auth = (await response.json()) as AuthResponse;
  if (!auth.authenticated) throw new UnauthorizedError();
  window.sessionStorage.setItem(AUTH_STORAGE_KEY, token);
  return auth;
}

export async function fetchEnquiries(token: string): Promise<Enquiry[]> {
  const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
    headers: { Authorization: token, Accept: "application/json" },
  });
  if (response.status === 401 || response.status === 403) throw new UnauthorizedError();
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

  const enquiries = (await response.json()) as Enquiry[];
  return [...enquiries].sort(
    (a, b) => parseApiDate(a.createdDate).getTime() - parseApiDate(b.createdDate).getTime(),
  );
}

export const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "CAPTURED",
  "RECEIVED",
  "IN_PROGRESS",
  "RESPONDED",
  "CLOSED",
];

// The backend PUT replaces every field from the request body, so send the full enquiry.
export async function updateEnquiryStatus(
  token: string,
  enquiry: Enquiry,
  status: EnquiryStatus,
): Promise<Enquiry> {
  const response = await fetch(`${API_BASE_URL}/api/enquiries/${enquiry.id}`, {
    method: "PUT",
    headers: {
      Authorization: token,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: enquiry.name,
      company: enquiry.company,
      email: enquiry.email,
      phone: enquiry.phone,
      serviceInterest: enquiry.serviceInterest,
      message: enquiry.message,
      status,
    }),
  });
  if (response.status === 401 || response.status === 403) throw new UnauthorizedError();
  if (!response.ok) throw new Error(`Update failed with status ${response.status}`);
  return (await response.json()) as Enquiry;
}

// Backend sends zoneless LocalDateTime values stored in UTC.
export function parseApiDate(value: string): Date {
  return new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? value : `${value}Z`);
}
