import Button from "./Button";

export default {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export const Playground = (args) => <Button {...args} />;

Playground.args = {
  text: "Click Me",
  variant: "primary",
  disabled: false,
  onClick: () => alert("Button Clicked!"), // 👈 YE ADD KARNA HAI
};