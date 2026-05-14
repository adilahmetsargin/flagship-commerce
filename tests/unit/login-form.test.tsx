import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { LoginForm } from "@/components/auth/login-form";

describe("LoginForm", () => {
  beforeEach(() => {
    document.cookie = "role=; Max-Age=0; path=/";
    jest.clearAllMocks();
  });

  it("creates an admin demo session from the default credentials", async () => {
    render(<LoginForm />);

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(document.cookie).toContain("role=admin");
      expect(toast.success).toHaveBeenCalledWith("Signed in with demo session");
    });
  });

  it("shows validation errors for invalid credentials", async () => {
    render(<LoginForm />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "bad-email" } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "short" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText("Enter a valid email")).toBeInTheDocument();
    expect(screen.getByText("Password must be at least 8 characters")).toBeInTheDocument();
  });
});
