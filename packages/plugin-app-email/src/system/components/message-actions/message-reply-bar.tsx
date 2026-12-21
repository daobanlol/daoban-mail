"use client";

import { Forward, Reply, ReplyAll } from "@mailflare/plugin-sdk/host/components/icons";
import { useLanguage } from "@mailflare/plugin-sdk/host/components/language-provider";
import { Button } from "@mailflare/plugin-sdk/host/design-system";
import type { ReplyActionsInput } from "@mailflare/plugin-sdk/host/components/message-actions/types";
import { useReplyActions } from "./use-reply-actions";

/** Reply, reply all and forward, pinned under the reader and lined up with the message body. */
export function MessageReplyBar(props: ReplyActionsInput) {
	const { t } = useLanguage();
	const { handleReply, handleForward, canReplyAll, canForward, pending, error } = useReplyActions(props);
	const actions = [
		{ label: t("message.reply"), Icon: Reply, run: () => handleReply("reply"), show: true },
		{ label: t("message.replyAll"), Icon: ReplyAll, run: () => handleReply("replyAll"), show: canReplyAll },
		{ label: t("message.forward"), Icon: Forward, run: handleForward, show: canForward },
	];

	return (
		<div className="flex shrink-0 flex-wrap items-center gap-2 bg-surface px-4 py-3 max-md:flex-nowrap max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pl-[var(--reader-indent,30px)]">
			{actions.filter((action) => action.show).map(({ label, Icon, run }, index) => (
				<Button key={label} type="button" variant={index === 0 ? "default" : "outline"} size="default" disabled={pending} onClick={() => void run()} className="max-md:min-w-0 max-md:flex-1 max-md:px-3">
					<Icon size={18} />
					{label}
				</Button>
			))}
			{error && <span role="alert" className="text-xs text-danger">{error}</span>}
		</div>
	);
}
