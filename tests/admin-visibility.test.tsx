import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Nav } from "@/components/layout/Nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

const mockUseAuth = vi.fn();
vi.mock("@/lib/auth/AuthProvider", () => ({
  useAuth: () => mockUseAuth(),
}));

function baseAuth(overrides: Partial<ReturnType<typeof mockUseAuth>> = {}) {
  return {
    status: "ready",
    session: null,
    profile: null,
    isAdmin: false,
    error: null,
    signInWithGoogle: vi.fn(),
    signOut: vi.fn(),
    ...overrides,
  };
}

describe("Nav admin-only controls", () => {
  it("shows neither the admin badge nor a sign-in button while auth is still loading (no flash of wrong content)", () => {
    mockUseAuth.mockReturnValue(baseAuth({ status: "loading" }));
    render(<Nav />);

    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Iniciar sesión" })).not.toBeInTheDocument();
  });

  it("hides the admin badge for an anonymous visitor once ready", () => {
    mockUseAuth.mockReturnValue(baseAuth({ status: "ready", session: null }));
    render(<Nav />);

    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Iniciar sesión" })).toBeInTheDocument();
  });

  it("hides the admin badge for a signed-in non-admin user once ready", () => {
    mockUseAuth.mockReturnValue(
      baseAuth({
        status: "ready",
        session: { user: { id: "u1", email: "user@example.com" } } as never,
        isAdmin: false,
      })
    );
    render(<Nav />);

    expect(screen.queryByText("Admin")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cerrar sesión" })).toBeInTheDocument();
  });

  it("shows the admin badge for a signed-in admin once ready — including on this, the first render", () => {
    mockUseAuth.mockReturnValue(
      baseAuth({
        status: "ready",
        session: { user: { id: "a1", email: "admin@example.com" } } as never,
        isAdmin: true,
      })
    );
    render(<Nav />);

    expect(screen.getByText("Admin")).toBeInTheDocument();
  });
});
