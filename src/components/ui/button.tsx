import type { ReactNode } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap border-3 border-secondary bg-clip-padding transition-all outline-none select-none cursor-pointer focus-visible:ring-3 focus-visible:ring-secondary disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 uppercase font-extrabold tracking-[0.04em]",
  {
    variants: {
      variant: {
        default: "border-secondary bg-primary text-white hover:bg-primary-dark fill-white",
        darker: "border-primary bg-secondary text-white hover:bg-primary hover:text-white fill-white",
        light: "border-secondary bg-white text-secondary hover:bg-primary hover:text-white fill-secondary hover:fill-white",
        outline: "border-white bg-transparent text-white fill-white hover:bg-primary hover:text-white hover:border-white",
        "outline-dark": "border-secondary bg-transparent text-secondary hover:bg-secondary hover:text-white fill-secondary hover:fill-white",
        "outline-primary": "border-primary bg-primary-lighter text-primary hover:bg-primary hover:text-white fill-primary hover:fill-white",
        link: "border-transparent shadow-none text-secondary underline decoration-2 underline-offset-4 hover:text-primary hover:bg-transparent",
      },
      size: {
        default: "h-10 lg:h-12 gap-4 rounded-none px-4 lg:px-6 text-sm font-extrabold [&>svg]:size-4",
        md: "h-9 lg:h-10 gap-4 rounded-none px-4 lg:px-6 text-sm font-extrabold [&>svg]:size-4",
        lg: "h-10.5 lg:h-14 gap-4 rounded-none px-5 lg:px-7 text-sm font-extrabold [&>svg]:size-5",
        xl: "h-11 lg:h-15 gap-4 rounded-none px-5 lg:px-7 text-base lg:text-lg font-extrabold [&>svg]:size-6",
        '2xl': "h-12 lg:h-16 gap-4 rounded-none px-5 lg:px-7 text-base font-extrabold [&>svg]:size-6",
      },
      full: {
        true: "w-full",
      },
      block: {
        true: "w-full",
      },
      pill: {
        true: "rounded-none",
      },
      onlyIcon: {
        true: "px-0!",
      },
      iconPosition: {
        left: "",
        right: "",
      }
    },
    compoundVariants: [
      {
        variant: "link",
        className: "px-0! h-auto! gap-2.5 font-medium text-base xl:text-lg"
      },
      {
        onlyIcon: true,
        size: "default",
        className: "size-10 lg:size-12 [&>svg]:size-4",
      },
      {
        onlyIcon: true,
        size: "md",
        className: "size-9 lg:size-10 [&>svg]:size-5",
      },
      {
        onlyIcon: true,
        size: "lg",
        className: "size-12 lg:size-14 [&>svg]:size-5",
      },
      {
        onlyIcon: true,
        size: "xl",
        className: "size-13 lg:size-15 [&>svg]:size-6",
      },
      {
        onlyIcon: true,
        size: "2xl",
        className: "size-14 lg:size-16 [&>svg]:size-6",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      iconPosition: 'right'
    },
  }
)

export const buttonIconVariant = cva(
  "inline-flex shrink-0 grow-0 rounded-full items-center justify-center border border-transparent transition-all",
  {
    variants: {
      variant: {
        default: "",
        darker: "",
        light: "",
        outline: "",
        "outline-dark": "",
        "outline-primary": "",
        link: "border-secondary group-hover/button:border-primary fill-secondary group-hover/button:fill-white group-hover/button:bg-primary"
      },
      size: {
        default: "[&>svg]:size-4",
        md: "[&>svg]:size-3.5",
        lg: "[&>svg]:size-4",
        xl: "[&>svg]:size-5",
        '2xl': "[&>svg]:size-6",
      },
      iconPosition: {
        left: "me-auto",
        right: "ms-auto",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        className: "size-5 [&>svg]:size-3"
      },
    ],
    defaultVariants: {
      size: "default",
      iconPosition: "right",
    },
  }
)

export interface ButtonProps
  extends ButtonPrimitive.Props,
  VariantProps<typeof buttonVariants> {
  icon?: ReactNode
  iconPosition?: "left" | "right"
  onlyIcon?: boolean
  iconClassName?: string
}

export function Button({
  className,
  iconClassName,
  variant,
  size,
  full,
  block,
  pill,
  onlyIcon = false,
  icon,
  iconPosition = "right",
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          full,
          block,
          pill,
          onlyIcon,
          iconPosition,
          className,
        })
      )}
      {...props}
    >
      {!onlyIcon &&
        icon &&
        iconPosition === "left" && (
          <div className={cn(buttonIconVariant({ variant, size }), iconClassName)}>
            {icon}
          </div>
        )}

      {!onlyIcon && children}

      {!onlyIcon &&
        icon &&
        iconPosition === "right" && (
          <div className={cn(buttonIconVariant({ variant, size }), iconClassName)}>
            {icon}
          </div>
        )}

      {onlyIcon && icon && icon}
    </ButtonPrimitive>
  )
}