#!/usr/bin/env node
/**
 * You've Got Claude - Agent Finished (Buddy Out)
 * Plays the AIM "Buddy Out" door-close sound when a subagent completes.
 */

const SoundPlayer = require("../lib/sound-player");
const config = require("../lib/config");

async function main() {
  if (!config.isEnabled()) return outputContinue();

  const player = new SoundPlayer();
  await player.play("BuddyOut.wav");

  outputContinue();
}

function outputContinue() {
  console.log(
    JSON.stringify({ continue: true, stopReason: "", suppressOutput: false }),
  );
}

main().catch(() => outputContinue());
