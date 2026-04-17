import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// React Testing Library mounts into a fresh container on each render, but the
// DOM persists across tests unless we explicitly clean up. Vitest doesn't do
// this automatically (unlike Jest with globals), so wire it here.
afterEach(() => {
  cleanup();
});
