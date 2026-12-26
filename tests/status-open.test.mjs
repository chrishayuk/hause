import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the open status takes the colour of the text around it", () => {
	const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
	assert.match(tokens, /--color-status-open:\s*currentColor;/, "a fixed ink disappears on the dark ground");
});
