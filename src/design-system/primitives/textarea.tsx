import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Multi-line text field.
 *
 * @example
 * <Textarea id="template-content" rows={8} />
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
	({ className, ...props }, ref) => (
		<textarea
			className={cn(
				"flex min-h-[80px] w-full rounded-xl border border-line bg-surface-subtle px-3.5 py-2.5 text-sm text-fg transition-colors placeholder:text-fg-subtle hover:border-line-strong focus-visible:outline-none focus-visible:border-fg-muted disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			ref={ref}
			{...props}
		/>
	),
);
Textarea.displayName = "Textarea";
