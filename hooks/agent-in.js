#!/usr/bin/env node
/**
 * You've Got Claude - Agent Spawned (Buddy In)
 * Plays the AIM "Buddy In" door-open sound when a subagent is called.
 */

const SoundPlayer = require("../lib/sound-player");
const config = require("../lib/config");

async function main() {
  if (!config.isEnabled()) return outputContinue();

  const player = new SoundPlayer();
  await player.play("BuddyIn.wav");

  outputContinue();
}

function outputContinue() {
  console.log(
    JSON.stringify({ continue: true, stopReason: "", suppressOutput: false }),
  );
}

main().catch(() => outputContinue());
