import { render, screen } from "@testing-library/react";
import Card from "../components/Card";

test("renders card title", () => {
  render(<Card title="Test Card" />);
  expect(screen.getByText(/test card/i)).toBeInTheDocument();
});