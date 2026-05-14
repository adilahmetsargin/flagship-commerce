import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { ProductForm } from "@/components/admin/product-form";

describe("ProductForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows validation errors before saving invalid product data", async () => {
    render(<ProductForm />);

    fireEvent.change(screen.getByLabelText(/slug/i), { target: { value: "Bad Slug" } });
    fireEvent.click(screen.getByRole("button", { name: /save product/i }));

    expect(await screen.findByText("Name must be at least 3 characters")).toBeInTheDocument();
    expect(screen.getByText("Slug can only contain lowercase letters, numbers and dashes")).toBeInTheDocument();
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("saves valid product data and shows a toast", async () => {
    render(<ProductForm />);

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Focus Keyboard" } });
    fireEvent.change(screen.getByLabelText(/slug/i), { target: { value: "focus-keyboard" } });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: "A premium low profile keyboard for quiet focused work." }
    });
    fireEvent.change(screen.getByLabelText(/price/i), { target: { value: "149" } });
    fireEvent.change(screen.getByLabelText(/inventory/i), { target: { value: "18" } });
    fireEvent.click(screen.getByRole("button", { name: /save product/i }));

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Focus Keyboard saved");
    });
  });
});
