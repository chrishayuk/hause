"use client";

import { useEffect, useRef, useState } from "react";
import { copyText, shellCommands, type CodeKind } from "../code";
import { tick } from "../sound";
import "../code.css";

export type CodeBlockProps = {
	/** Verbatim code, or shell commands one to a line. */
	code: string;
	/** "shell" draws a prompt before each command and wraps long ones. "code" keeps lines whole and scrolls. */
	kind?: CodeKind;
	/** What the command printed. Set apart from it, and never copied. */
	output?: string;
	/** Names the block for a screen reader. */
	name?: string;
	className?: string;
};

/**
 * The block itself, with no section or margins, so it fits in a card, a column
 * or a sentence's worth of space. Snippet is this with a kicker, on the grid.
 * It is not a form of its own.
 */
export function CodeBlock({ code, kind = "code", output, name, className = "" }: CodeBlockProps) {
	const body = useRef<HTMLPreElement>(null);
	const [said, setSaid] = useState<"" | "Copied" | "Selected">("");
	useEffect(() => {
		if (!said) return;
		const id = setTimeout(() => setSaid(""), 2000);
		return () => clearTimeout(id);
	}, [said]);

	async function copy() {
		tick();
		try {
			await navigator.clipboard.writeText(copyText(code, kind));
			setSaid("Copied");
		} catch {
			// No permission, or not a secure page. Select it, so the reader's own copy works.
			if (body.current) window.getSelection()?.selectAllChildren(body.current);
			setSaid("Selected");
		}
	}

	const commands = kind === "shell" ? shellCommands(code) : [];
	const short = commands.length === 1 && output === undefined;
	return (
		<div className={`hause-code ${className}`} data-kind={kind} data-short={short || undefined}>
			<div className="hause-code-bar">
				<button type="button" className="hause-code-copy" onClick={copy} aria-label={name ? `Copy ${name}` : "Copy this code"}>{said || "Copy"}</button>
				<span className="sr-only" role="status">{said}</span>
			</div>
			<pre ref={body} className="hause-code-body hause-code-text" {...(kind === "code" ? { tabIndex: 0, role: "region", "aria-label": name ?? "Code" } : {})}>
				{kind === "shell" ? commands.map((c, i) => <code key={i} className="hause-code-command">{c}</code>) : <code>{code.replace(/\n+$/, "")}</code>}
			</pre>
			{output !== undefined && <><span className="sr-only">It prints</span><pre className="hause-code-output hause-code-text">{output}</pre></>}
		</div>
	);
}
