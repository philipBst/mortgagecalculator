import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.scss";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "white",
      values: [
        { name: "white", value: "#FFFFFF" },
        { name: "slate-100", value: "#E4F4FD" },
        { name: "slate-900", value: "#133041" },
      ],
    },
  },
};

export default preview;
