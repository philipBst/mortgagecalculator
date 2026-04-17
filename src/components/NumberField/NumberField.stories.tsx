import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NumberField } from "./NumberField";

const meta = {
  title: "Components/NumberField",
  component: NumberField,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Labelled numeric input with an optional `prefix` or `suffix` affix. " +
          "Covers both Figma variants (`Number Field - Prefix` and " +
          "`Number Field - Suffix`). Interactive states (Default / Hover / " +
          "Active / Filled / Error) are driven by real interaction plus the " +
          "`error` prop.",
      },
    },
  },
  args: {
    label: "Title",
    placeholder: "Placeholder",
  },
  argTypes: {
    label: { control: "text" },
    prefix: { control: "text" },
    suffix: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
  decorators: [
    (Story: ComponentType) => (
      <div style={{ width: 424 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

// -----------------------------------------------------------------------------
// Prefix variant (Figma: Number Field - Prefix, node 29:209)
// -----------------------------------------------------------------------------

export const PrefixDefault: Story = {
  name: "Prefix / Default",
  args: {
    prefix: "Prefix",
  },
};

export const PrefixFilled: Story = {
  name: "Prefix / Filled",
  args: {
    prefix: "Prefix",
    defaultValue: "300,000",
  },
};

export const PrefixError: Story = {
  name: "Prefix / Error",
  args: {
    prefix: "Prefix",
    error: "Error text",
  },
};

// -----------------------------------------------------------------------------
// Suffix variant (Figma: Number Field - Suffix, node 29:283)
// -----------------------------------------------------------------------------

export const SuffixDefault: Story = {
  name: "Suffix / Default",
  args: {
    suffix: "Suffix",
  },
};

export const SuffixFilled: Story = {
  name: "Suffix / Filled",
  args: {
    suffix: "Suffix",
    defaultValue: "5.25",
  },
};

export const SuffixError: Story = {
  name: "Suffix / Error",
  args: {
    suffix: "Suffix",
    error: "Error text",
  },
};

// -----------------------------------------------------------------------------
// Real-world examples
// -----------------------------------------------------------------------------

export const MortgageAmount: Story = {
  name: "Example / Mortgage Amount",
  args: {
    label: "Mortgage Amount",
    prefix: "$",
    placeholder: "300,000",
  },
};

export const InterestRate: Story = {
  name: "Example / Interest Rate",
  args: {
    label: "Interest Rate",
    suffix: "%",
    placeholder: "5.25",
  },
};

export const MortgageTerm: Story = {
  name: "Example / Mortgage Term",
  args: {
    label: "Mortgage Term",
    suffix: "years",
    placeholder: "25",
  },
};

// -----------------------------------------------------------------------------
// All states at a glance
// -----------------------------------------------------------------------------

export const AllStates: Story = {
  name: "All States",
  parameters: { layout: "padded" },
  decorators: [
    (Story: ComponentType) => (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          width: 900,
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: {},
  render: () => (
    <>
      <NumberField label="Default" prefix="Prefix" placeholder="Placeholder" />
      <NumberField label="Default" suffix="Suffix" placeholder="Placeholder" />
      <NumberField
        label="Filled"
        prefix="Prefix"
        defaultValue="Value"
        placeholder="Placeholder"
      />
      <NumberField
        label="Filled"
        suffix="Suffix"
        defaultValue="Value"
        placeholder="Placeholder"
      />
      <NumberField
        label="Error"
        prefix="Prefix"
        placeholder="Placeholder"
        error="Error text"
      />
      <NumberField
        label="Error"
        suffix="Suffix"
        placeholder="Placeholder"
        error="Error text"
      />
    </>
  ),
};
