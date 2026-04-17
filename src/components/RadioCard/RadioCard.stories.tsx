import { useState } from "react";
import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioCard } from "./RadioCard";

const meta = {
  title: "Components/RadioCard",
  component: RadioCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Pill-styled radio button from the design system (Figma: Radios, " +
          "node 29:355). Three states: Default (slate-500 border), Hover " +
          "(lime border), Active (lime border + lime @ 15% background). " +
          "Group multiple by sharing a `name`.",
      },
    },
  },
  args: {
    label: "Placeholder",
    name: "radio-card-story",
  },
  argTypes: {
    label: { control: "text" },
    name: { control: "text" },
    value: { control: "text" },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  decorators: [
    (Story: ComponentType) => (
      <div style={{ width: 424 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultChecked: false,
  },
};

export const Active: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// -----------------------------------------------------------------------------
// All states, stacked, matching the Figma "Radios" frame layout.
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
          gap: 16,
          width: 424,
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {},
  render: () => (
    <>
      <RadioCard name="states-default" label="Placeholder" />
      <RadioCard name="states-hover" label="Placeholder — hover me" />
      <RadioCard name="states-active" label="Placeholder" defaultChecked />
    </>
  ),
};

// -----------------------------------------------------------------------------
// Realistic group example — how consumers will use it.
// -----------------------------------------------------------------------------

export const MortgageTypeGroup: Story = {
  name: "Example / Mortgage Type",
  parameters: { layout: "padded" },
  args: {},
  render: () => {
    const [value, setValue] = useState<"repayment" | "interest-only">(
      "repayment",
    );
    return (
      <div
        role="radiogroup"
        aria-label="Mortgage Type"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: 424,
        }}
      >
        <RadioCard
          name="mortgage-type"
          value="repayment"
          label="Repayment"
          checked={value === "repayment"}
          onChange={() => setValue("repayment")}
        />
        <RadioCard
          name="mortgage-type"
          value="interest-only"
          label="Interest Only"
          checked={value === "interest-only"}
          onChange={() => setValue("interest-only")}
        />
      </div>
    );
  },
};
