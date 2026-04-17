import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, CalculatorIcon } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Pill CTA button from the design system (Figma: Button, node " +
          "29:374). Default state is lime; hover overlays 50% white. " +
          "Pass `icon={<CalculatorIcon />}` for the primary calculate action.",
      },
    },
  },
  args: {
    children: "Placeholder",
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
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: {
    icon: <CalculatorIcon />,
    children: "Calculate Repayments",
  },
};

export const Disabled: Story = {
  args: {
    icon: <CalculatorIcon />,
    children: "Calculate Repayments",
    disabled: true,
  },
};

// -----------------------------------------------------------------------------
// Both states side-by-side, matching the Figma "Button" frame layout.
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
      <Button icon={<CalculatorIcon />}>Calculate Repayments</Button>
      <Button
        icon={<CalculatorIcon />}
        style={{ backgroundColor: "#ebed97" }}
      >
        Calculate Repayments
      </Button>
    </>
  ),
};
