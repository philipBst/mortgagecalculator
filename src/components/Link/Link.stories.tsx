import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Link-styled button from the design system (Figma: Link, node " +
          "41:395). Rendered as a `<button>` because its only design use " +
          "(“Clear All”) is an action, not navigation. Default color is " +
          "slate-700; hover is slate-900.",
      },
    },
  },
  args: {
    children: "Clear All",
  },
  argTypes: {
    children: { control: "text", name: "label" },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" },
  },
  decorators: [
    (Story: ComponentType) => (
      <div style={{ padding: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

// -----------------------------------------------------------------------------
// Both states side-by-side, matching the Figma "Link" frame layout.
// -----------------------------------------------------------------------------

export const AllStates: Story = {
  name: "All States",
  parameters: { layout: "padded" },
  decorators: [
    (Story: ComponentType) => (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          alignItems: "flex-start",
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {},
  render: () => (
    <>
      <Link>Clear All</Link>
      <Link style={{ color: "#133041" }}>Clear All</Link>
    </>
  ),
};
