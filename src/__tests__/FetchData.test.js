import { render, screen } from "@testing-library/react";
import FetchData from "../components/FetchData";

beforeEach(() => {
  global.fetch.mockResolvedValue({
    json: jest.fn().mockResolvedValue({ title: "Mock Title" }),
  });
});

afterEach(() => {
  jest.clearAllMocks();
});

test("fetches and displays data", async () => {
  render(<FetchData />);

  const text = await screen.findByText("Mock Title");

  expect(text).toBeInTheDocument();
});