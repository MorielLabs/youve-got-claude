#!/usr/bin/env node
/**
 * You've Got Claude - Session Start
 * Plays the iconic AOL "Welcome!" sound when a new Claude Code session begins.
 */

const SoundPlayer = require("../lib/sound-player");
const config = require("../lib/config");

async function main() {
  if (!config.isEnabled()) return outputContinue();

  const player = new SoundPlayer();
  await player.play("Welcome.wav");

  outputContinue();
}

function outputContinue() {
  console.log(
    JSON.stringify({ continue: true, stopReason: "", suppressOutput: false }),
  );
}

main().catch(() => outputContinue());
