import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import App from "../App";
import AddBook from "../Pages/AddBook";

// TEST 1: The Integration Test
test("should add a new book and show it on the dashboard", () => {
  render(<App />);

  //Navigate to Add Book
  const addBtn = screen.getAllByText(/Add Book/i)[0];
  fireEvent.click(addBtn);

  const titleInput = screen.getByLabelText(/Book Title/i);
  const authorInput = screen.getByLabelText(/Author/i);
  const priceInput = screen.getByLabelText(/Price/i);
  const saveBtn = screen.getByRole("button", { name: /Save Book/i });

  fireEvent.change(titleInput, { target: { value: "My New Journey" } });
  fireEvent.change(authorInput, { target: { value: "Jane Doe" } });
  fireEvent.change(priceInput, { target: { value: "25" } });

  fireEvent.click(saveBtn);

  //Check results
  expect(screen.getByText("My New Journey")).toBeInTheDocument();
  expect(screen.getByText("Jane Doe")).toBeInTheDocument();
});

// TEST 2: The Unit Test (The "Error Path")
test("shows error messages when fields are empty", () => {
  const mockOnAdd = vi.fn();
  // render just the form component for this unit test
  render(<AddBook onAddBook={mockOnAdd} onCancel={() => {}} />);

  const saveBtn = screen.getByRole("button", { name: /Save Book/i });
  fireEvent.click(saveBtn);

  // Check if validation messages appear
  expect(screen.getByText(/title is required/i)).toBeInTheDocument();
  // Ensure the "Add" function was NEVER called because of the error
  expect(mockOnAdd).not.toHaveBeenCalled();
});
