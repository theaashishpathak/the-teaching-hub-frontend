import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "inverse" | "link";
export type ButtonSize = "sm" | "md" | "lg";

type SharedButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
};

export type ButtonAsLinkProps = SharedButtonProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

export type ButtonAsButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)]",
  secondary:
    "bg-[var(--accent-soft)] text-[var(--accent)] border border-transparent hover:border-[var(--accent)]",
  outline:
    "bg-transparent text-[var(--ink)] border border-[var(--border-strong)] hover:bg-[var(--ink)] hover:text-[var(--ink-inverse)]",
  ghost:
    "bg-transparent text-[var(--ink)] border border-transparent hover:bg-[var(--bg-alt)]",
  inverse:
    "bg-[var(--ink-inverse)] text-[var(--surface-strong)] border border-[var(--ink-inverse)] hover:opacity-90",
  link: "bg-transparent text-[var(--accent)] border-none underline-offset-4 hover:underline p-0 h-auto",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 py-1.5 text-sm gap-1.5",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2",
  lg: "min-h-12 px-7 py-3 text-base gap-2.5",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    leftIcon,
    rightIcon,
    className,
  } = props;

  const classes = cn(
    "group inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
    "disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none",
    variant !== "link" && "rounded-[var(--radius-sm)]",
    variant !== "link" && sizeStyles[size],
    variantStyles[variant],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {leftIcon ? (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props.ariaLabel}
          onClick={props.onClick}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        aria-label={props.ariaLabel}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    leftIcon: _leftIcon,
    rightIcon: _rightIcon,
    className: _className,
    children: _children,
    type = "button",
    ...buttonRest
  } = props;
  void _variant;
  void _size;
  void _fullWidth;
  void _leftIcon;
  void _rightIcon;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
