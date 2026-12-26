import test from "node:test";
import assert from "node:assert/strict";
import { copyText, shellCommands } from "../code.ts";

test("each command gets one prompt, and a continued line stays with its command", () => {
	assert.deepEqual(shellCommands("cd app\nrun --all \\\n  --fast\nopen ."), ["cd app", "run --all \\\n  --fast", "open ."]);
	assert.deepEqual(shellCommands("one\n\ntwo\n"), ["one", "two"]);
});
test("a copied command can be pasted: no prompt, no trailing newline that would run it", () => {
	assert.equal(copyText("$ npm test\n$ npm run build\n", "shell"), "npm test\nnpm run build");
	assert.equal(copyText("echo $HOME", "shell"), "echo $HOME");
});
test("code is copied exactly, prompts and blank lines included", () => {
	assert.equal(copyText("$ kept\n\n\tindented\n", "code"), "$ kept\n\n\tindented");
});
