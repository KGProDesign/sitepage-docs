#!/usr/bin/env node
// generated from tools/llms-eval by scripts/vendor-tools.mjs; do not edit
import { run } from "../src/cli.mjs";

process.exitCode = run(process.argv.slice(2));
