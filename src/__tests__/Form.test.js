import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Form from "../components/Form";

test("form input updates output", async () => {
  render(<Form />);

  const input = screen.getByPlaceholderText(/enter name/i);

  await userEvent.type(input, "Harsh");

  expect(screen.getByTestId("output")).toHaveTextContent("Harsh");
});