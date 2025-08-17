import { render, screen, fireEvent } from "@testing-library/react";
import UserProfileWithImmer from "./UserProfileWithImmer";

describe("UserProfileWithImmer Component", () => {
  // Normal Cases
  test("renders initial user profile correctly", () => {
    render(<UserProfileWithImmer />);
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
    expect(screen.getByText(/123-456-7890/)).toBeInTheDocument();
    expect(screen.getByText(/123 Main St/)).toBeInTheDocument();
  });

  test("updates contact details correctly", () => {
    render(<UserProfileWithImmer />);
    fireEvent.change(screen.getByPlaceholderText(/Enter, e.g. 123-456-7890/), {
      target: { value: "999-888-7777" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter e.g. 456 Ave N, WA/), {
      target: { value: "456 Broadway, NY" },
    });
    fireEvent.click(screen.getByText(/Update Contact/));

    expect(screen.getByText(/999-888-7777/)).toBeInTheDocument();
    expect(screen.getByText(/456 Broadway, NY/)).toBeInTheDocument();
  });

  test("toggles newsletter subscription", () => {
    render(<UserProfileWithImmer />);
    fireEvent.click(screen.getByText(/Toggle Newsletter/));
    expect(screen.getByText(/Unsubscribed/)).toBeInTheDocument();
  });

  // Edge Cases
  test("handles empty phone input gracefully", () => {
    render(<UserProfileWithImmer />);
    const phoneInput = screen.getByPlaceholderText(/Enter, e.g. 123-456-7890/);
    fireEvent.change(phoneInput, { target: { value: "" } });
    fireEvent.click(screen.getByText(/Update Contact/));

    // Should still render Phone: but may be blank
    expect(screen.getByText(/Phone:/)).toHaveTextContent("Phone:");
  });

  test("handles empty address input gracefully", () => {
    render(<UserProfileWithImmer />);
    const addressInput = screen.getByPlaceholderText(/Enter e.g. 456 Ave N, WA/);
    fireEvent.change(addressInput, { target: { value: "" } });
    fireEvent.click(screen.getByText(/Update Contact/));

    // Should still render Address: but may be blank
    expect(screen.getByText(/Address:/)).toHaveTextContent("Address:");
  });

  test("toggles newsletter multiple times without errors", () => {
    render(<UserProfileWithImmer />);
    const toggleButton = screen.getByText(/Toggle Newsletter/);

    fireEvent.click(toggleButton); // Unsubscribed
    fireEvent.click(toggleButton); // Subscribed
    fireEvent.click(toggleButton); // Unsubscribed again

    expect(
      screen.getByText(/Subscribed|Unsubscribed/)
    ).toBeInTheDocument();
  });
});
