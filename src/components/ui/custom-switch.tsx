"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

interface CustomSwitchProps extends React.ComponentPropsWithoutRef<
  typeof SwitchPrimitives.Root
> {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "primary" | "success" | "warning" | "danger";
}

const CustomSwitch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  CustomSwitchProps
>(({ className, size = "md", color = "primary", ...props }, ref) => {
  const sizes = {
    sm: {
      root: "h-5 w-9",
      thumb: "h-3 w-3 data-[state=checked]:translate-x-4",
    },
    md: {
      root: "h-6 w-11",
      thumb: "h-5 w-5 data-[state=checked]:translate-x-5",
    },
    lg: {
      root: "h-8 w-14",
      thumb: "h-6 w-6 data-[state=checked]:translate-x-6",
    },
    xl: {
      root: "h-10 w-16",
      thumb: "h-8 w-8 data-[state=checked]:translate-x-6",
    },
  };

  const colors = {
    primary: "data-[state=checked]:bg-primary",
    success: "data-[state=checked]:bg-green-500",
    warning: "data-[state=checked]:bg-yellow-500",
    danger: "data-[state=checked]:bg-red-500",
  };

  const selectedSize = sizes[size] || sizes.md;
  const selectedColor = colors[color] || colors.primary;

  return (
    <SwitchPrimitives.Root
      className={cn(
        "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=unchecked]:bg-input",
        selectedColor,
        selectedSize.root,
        className,
      )}
      {...props}
      ref={ref}
    >
      <SwitchPrimitives.Thumb
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform",
          selectedSize.thumb,
        )}
      />
    </SwitchPrimitives.Root>
  );
});
CustomSwitch.displayName = "CustomSwitch";

export { CustomSwitch };
