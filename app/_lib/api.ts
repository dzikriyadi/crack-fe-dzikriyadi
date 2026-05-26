"use client";

export type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  avatar?: string | null;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type EventItem = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  description: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  location?: string | null;
  meetingLink?: string | null;
  capacity: number;
  bookedSeats: number;
  price: string | number;
  status: "DRAFT" | "PUBLISHED" | "CLOSED";
  category: Category;
};

export type Booking = {
  id: string;
  bookingCode: string;
  qty: number;
  status: "RESERVED" | "PAID" | "CANCELLED";
  event: EventItem;
  transaction: Transaction;
  tickets: Ticket[];
};

export type Transaction = {
  id: string;
  invoiceNumber: string;
  totalPrice: string | number;
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "EXPIRED";
  paymentMethod: string;
  createdAt: string;
  user?: AuthUser;
  items?: { event: EventItem; quantity: number; subtotal: string | number }[];
  bookings?: Booking[];
};

export type Ticket = {
  id: string;
  qrCode: string;
  attendeeName: string;
  status: "UNUSED" | "USED";
  booking: Booking;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
const TOKEN_KEY = "klikanan_token";
const USER_KEY = "klikanan_user";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

export function setSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function api<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {},
) {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (options.auth) {
    const token = getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });
  const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;
  if (!response.ok || !body?.success) {
    throw new Error(body?.message ?? "Request failed");
  }
  return body.data;
}

export function formatRupiah(value: string | number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value));
}
