#!/usr/bin/env node
"use strict";

function usage() {
  console.log(`Usage: node base-convert.js <value> <fromBase> <toBase>

Convert integers between arbitrary numeric bases (2 to 36).`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h") || args.length < 3) {
  usage();
  process.exit(args.includes("--help") || args.includes("-h") ? 0 : 1);
}

const [raw, fromStr, toStr] = args;
const from = parseInt(fromStr, 10);
const to = parseInt(toStr, 10);
if (from < 2 || from > 36 || to < 2 || to > 36) {
  console.error("Bases must be between 2 and 36.");
  process.exit(1);
}

const cleaned = raw.trim().replace(/^0[xXbBoO]/, "");
const num = parseInt(cleaned, from);
if (Number.isNaN(num)) {
  console.error(`Invalid value '${raw}' for base ${from}.`);
  process.exit(1);
}
console.log(num.toString(to).toUpperCase());
