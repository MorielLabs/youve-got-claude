#!/usr/bin/env node
/**
 * You've Got Claude - Stop (Task Complete)
 * Plays "You've Got Mail!" when Claude finishes a task — your results are ready!
 */

const SoundPlayer = require("../lib/sound-player");
const config = require("../lib/config");

async function main() {
  if (!config.isEnabled()) return outputContinue();

  const player = new SoundPlayer();
  await player.play("You've Got Mail.wav");

  outputContinue();
}

function outputContinue() {
  console.log(
    JSON.stringify({ continue: true, stopReason: "", suppressOutput: false }),
  );
}

main().catch(() => outputContinue());
