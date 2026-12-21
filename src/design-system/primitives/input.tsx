import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Single-line text field. Use instead of a raw `<input>`.
 *
 * @example
 * <Input id="template-title" value={title} onChange={onChange} required />
 */
export const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
	({ className, type, ...props }, ref) => (
		<input
			type={type}
			className={cn(
				"block h-10 w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2 text-sm text-fg transition-colors placeholder:text-fg-subtle hover:border-line-strong focus-visible:outline-none focus-visible:border-fg-muted disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			ref={ref}
			{...props}
		/>
	),
);
Input.displayName = "Input";
