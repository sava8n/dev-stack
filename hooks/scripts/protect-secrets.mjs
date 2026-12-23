#!/usr/bin/env node
// PreToolUse hook: blocks Write/Edit on secret files (.env, keys, credentials).
// Input: hook JSON on stdin. Exit 2 + stderr message = block the tool call.

import { basename } from "node:path";

const BLOCKED = [
  /^\.env(\..+)?$/,          // .env, .env.local, ...
  /\.(pem|key|p12|pfx)$/i,
  /^credentials(\.json)?$/i,
  /^id_(rsa|ed25519|ecdsa)$/,
];
const ALLOWED = [/^\.env\.(example|sample|template)$/];

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0); // never block on malformed input
}

const filePath = input?.tool_input?.file_path;
if (!filePath) process.exit(0);

const name = basename(filePath);
if (ALLOWED.some((re) => re.test(name))) process.exit(0);

if (BLOCKED.some((re) => re.test(name))) {
  console.error(
    `dev-stack: editing "${name}" is blocked because it looks like a secrets file. ` +
      `Ask the user to change it themselves.`
  );
  process.exit(2);
}

process.exit(0);
