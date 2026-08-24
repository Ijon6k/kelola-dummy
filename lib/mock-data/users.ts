import type { LoginResponse } from "../api/types";

export interface DemoUser {
  id: number;
  name: string;
  email: string;
  role: string;
  description: string;
  defaultRoute: string;
}

export const DEMO_USERS: DemoUser[] = [
  {
    id: 1,
    name: "Manager Dashboard",
    email: "manager@kelola.com",
    role: "user-manager",
    description: "Access to Waste Overview, Analytics & Operations",
    defaultRoute: "/dashboard/waste-overview",
  },
  {
    id: 2,
    name: "Pabrik Site PIC",
    email: "pabrik@kelola.com",
    role: "user-pabrik",
    description: "Mobile Factory Portal (Pickup form, QR, History)",
    defaultRoute: "/pabrik/home",
  },
  {
    id: 3,
    name: "Office Site PIC",
    email: "office@kelola.com",
    role: "user-pabrik",
    description: "Mobile Office Portal (Pickup form, QR, History)",
    defaultRoute: "/office/home",
  },
  {
    id: 4,
    name: "Vendor Driver / Operator",
    email: "vendor@kelola.com",
    role: "user-vendor",
    description: "Mobile Vendor Portal (Scan QR, Weighing, Processing)",
    defaultRoute: "/vendor/home",
  },
  {
    id: 5,
    name: "Super Admin",
    email: "admin@kelola.com",
    role: "admin-kelola",
    description: "Admin CMS User Management Portal",
    defaultRoute: "/admin/cms",
  },
];

/**
 * Generate a valid mock JWT token containing user role in payload
 */
export function createMockJwtToken(user: { id: number; email: string; role: string }): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60,
    })
  );
  const signature = "mock_signature_" + Math.random().toString(36).substring(2);
  return `${header}.${payload}.${signature}`;
}

/**
 * Authenticate credentials and return formatted login response
 */
export function authenticateMockUser(email: string, _password?: string): LoginResponse {
  const cleanEmail = email.trim().toLowerCase();
  
  // 1. Check exact match from predefined demo users
  let matchedUser = DEMO_USERS.find((u) => u.email.toLowerCase() === cleanEmail);

  // 2. If not found, intelligently infer role from email address
  if (!matchedUser) {
    let resolvedRole = "user-manager";
    let name = "Demo User";

    if (cleanEmail.includes("admin")) {
      resolvedRole = "admin-kelola";
      name = "Admin User";
    } else if (cleanEmail.includes("vendor")) {
      resolvedRole = "user-vendor";
      name = "Vendor User";
    } else if (cleanEmail.includes("office")) {
      resolvedRole = "user-pabrik";
      name = "Office Site User";
    } else if (cleanEmail.includes("pabrik") || cleanEmail.includes("factory")) {
      resolvedRole = "user-pabrik";
      name = "Pabrik Site User";
    }

    matchedUser = {
      id: Math.floor(Math.random() * 1000) + 10,
      name,
      email: cleanEmail || "user@kelola.com",
      role: resolvedRole,
      description: "Custom Demo User",
      defaultRoute: resolvedRole === "admin-kelola" ? "/admin/cms" : resolvedRole === "user-vendor" ? "/vendor/home" : cleanEmail.includes("office") ? "/office/home" : resolvedRole === "user-pabrik" ? "/pabrik/home" : "/dashboard/waste-overview",
    };
  }

  const tokenUser = {
    id: matchedUser.id,
    email: matchedUser.email,
    role: matchedUser.role,
  };

  return {
    message: "Login successful",
    data: {
      access_token: createMockJwtToken(tokenUser),
      user: tokenUser,
    },
    errors: null,
  };
}
