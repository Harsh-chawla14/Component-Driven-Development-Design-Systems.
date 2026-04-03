import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "../components/Input";

test("input updates on typing", async () => {
  render(<Input placeholder="Type here" />);

  const input = screen.getByPlaceholderText(/type here/i);

  await userEvent.type(input, "Hello");

  expect(input).toHaveValue("Hello");
});