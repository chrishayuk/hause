import { CodeBlock, type CodeBlockProps } from "../CodeBlock";

/**
 * SNIPPET — a labeled block of code or commands, in the ink.
 *
 * The on-ramp form: hause.design's Use page invented it, vindex3's
 * Get Started needed the same shape, and two sites doing one thing
 * differently is exactly what a design system exists to stop. A
 * kicker names what the block is, and an optional aside carries the
 * one sentence of context that belongs beside the code rather than in
 * a paragraph above it.
 *
 * The block is CodeBlock, which has no section of its own. Both sites
 * had gone back to hand-made <pre>s wherever code sat inside a card or
 * a column, because this form always took a whole row of the grid.
 */
export function Snippet({
	label,
	aside,
	...block
}: Omit<CodeBlockProps, "name" | "className"> & {
	/** The kicker above the block — what this is, in a few words. */
	label: string;
	/** One sentence of context, set quietly beneath the block. */
	aside?: string;
}) {
	return (
		<section className="hause-grid py-8">
			<div className="col-span-12 md:col-start-2 md:col-span-9 min-w-0">
				<p className="voice-evidence text-xs tracking-[0.14em] uppercase mb-3 opacity-70">{label}</p>
				<CodeBlock {...block} name={label.toLowerCase()} />
				{aside && <p className="voice-system text-base opacity-75 leading-relaxed max-w-2xl mt-3 m-0">{aside}</p>}
			</div>
		</section>
	);
}
