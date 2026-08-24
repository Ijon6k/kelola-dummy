export interface UserData {
  id: number;
  email: string;
  role: string;
  name?: string;
}

/**
 * Client-side helper to set a cookie.
 */
export function setCookie(name: string, value: string, days = 30) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  // Hanya gunakan Secure jika protokolnya HTTPS dan tidak di-disable secara manual
  const isSecure = window.location.protocol === "https:" && process.env.NEXT_PUBLIC_SECURE_COOKIES !== "false";
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${isSecure ? "; Secure" : ""}`;
}

/**
 * Client-side helper to read a cookie value.
 */
export function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const val = document.cookie.split("; ").reduce((r, v) => {
    const parts = v.split("=");
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, "");
  return val || undefined;
}

/**
 * Client-side helper to delete a cookie.
 */
export function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  // Hanya gunakan Secure jika protokolnya HTTPS dan tidak di-disable secara manual
  const isSecure = window.location.protocol === "https:" && process.env.NEXT_PUBLIC_SECURE_COOKIES !== "false";
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax${isSecure ? "; Secure" : ""}`;
}

/**
 * Store the logged-in user details in localStorage.
 */
export function setLoggedUser(user: UserData | null) {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem("logged_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("logged_user");
  }
}

/**
 * Retrieve the logged-in user details from localStorage.
 */
export function getLoggedUser(): UserData | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem("logged_user");
  if (!data) return null;
  try {
    return JSON.parse(data) as UserData;
  } catch {
    return null;
  }
}

/**
 * Save token and user details to establish a session.
 */
export function loginSession(token: string, user: UserData) {
  setCookie("access_token", token);
  setCookie("user_role", user.role);
  setCookie("user_email", user.email);
  setLoggedUser(user);
}

/**
 * Clear token and user details to terminate a session.
 */
export function logoutSession() {
  deleteCookie("access_token");
  deleteCookie("user_role");
  deleteCookie("user_email");
  setLoggedUser(null);
}

// ==========================================
// ROLE ROUTING CONFIGURATION (DRY CENTRAL MAPPINGS)
// ==========================================
// Jika teman backend Anda mengubah penamaan "role" di kemudian hari,
// Anda CUKUP mengubah key (kunci) di bawah ini saja.
export const ROLE_PERMITTED_ROUTES: Record<string, string[]> = {
  "admin-kelola": ["/admin"],
  "user-manager": ["/dashboard", "/operations", "/account", "/help"],
  "user-vendor": ["/vendor"],
  "user-pabrik": ["/pabrik", "/office"],
  "user-office": ["/office"],
};

// Rute default pengalihan jika user sukses login atau mencoba mengakses rute terlarang
export const ROLE_DEFAULT_REDIRECTS: Record<string, string> = {
  "admin-kelola": "/admin/cms",
  "user-manager": "/dashboard/waste-overview",
  "user-vendor": "/vendor/home",
  "user-pabrik": "/pabrik/home",
  "user-office": "/office/home",
};

// ==========================================
// CATATAN INTEGRASI ROLE UNTUK BACKEND:
// ==========================================
// Saat ini backend menggabungkan role Pabrik dan Office menjadi "user-pabrik" (di constants.py & database).
// Berdasarkan arahan PM, harus ada pemisahan halaman rute (/pabrik vs /office).
//
// Langkah setelah backend menambahkan role baru "user-office" di database:
// 1. Tambahkan '"user-office": ["/office"]' ke ROLE_PERMITTED_ROUTES di atas.
// 2. Tambahkan '"user-office": "/office/home"' ke ROLE_DEFAULT_REDIRECTS di atas.
// 3. Ubah '"user-pabrik": ["/pabrik", "/office"]' menjadi '"user-pabrik": ["/pabrik"]' saja di atas.
// 4. Silakan hapus/uncomment logika bantuan email di `login-form.tsx` dan `proxy.ts`.


