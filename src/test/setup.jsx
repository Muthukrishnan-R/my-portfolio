import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(cleanup);

// jsdom doesn't implement scrollTo.
window.scrollTo = vi.fn();

// The GitHub calendar fetches over the network; keep tests offline.
vi.mock("../components/Contributions.jsx", () => ({
  default: () => <p>contributions</p>,
}));
