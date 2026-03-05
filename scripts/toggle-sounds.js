#!/usr/bin/env node
/**
 * You've Got Claude - Toggle Sounds
 */

const config = require("../lib/config");

const arg = process.argv[2];

if (arg === "on") {
  config.setMode("aim");
  console.log("You've Got Claude sounds: ON");
} else if (arg === "off") {
  config.setMode("off");
  console.log("You've Got Claude sounds: OFF");
} else {
  const mode = config.getMode();
  const enabled = config.isEnabled();
  console.log(
    `You've Got Claude sounds: ${enabled ? "ON" : "OFF"} (mode: ${mode})`,
  );
  console.log("Usage: /youve-got-claude:sounds on|off");
}
