import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../components/Counter";

test("counter increments", async () => {
  render(<Counter />);

  const button = screen.getByRole("button", { name: /increment/i });

  await userEvent.click(button);

  expect(screen.getByTestId("count")).toHaveTextContent("1");
});