/** How a code block is read aloud, typed and copied. Pure, so it can be tested without a browser. */
export type CodeKind = "code" | "shell";

/**
 * The commands in a shell block, one entry for each prompt. A line that ends in a
 * backslash continues on the next. A leading "$ " is decoration and is dropped.
 * Anything with quotes or loops that span lines should be shown as "code" instead.
 */
export function shellCommands(code: string): string[] {
	const commands: string[] = [];
	let open = false;
	for (const line of code.replace(/\n+$/, "").split("\n")) {
		if (open) commands[commands.length - 1] += "\n" + line;
		else if (line.trim()) commands.push(line.replace(/^\$ /, ""));
		open = line.endsWith("\\");
	}
	return commands;
}

/** What the copy button puts on the clipboard: never a prompt, never the output. */
export function copyText(code: string, kind: CodeKind): string {
	return kind === "shell" ? shellCommands(code).join("\n") : code.replace(/\n+$/, "");
}
