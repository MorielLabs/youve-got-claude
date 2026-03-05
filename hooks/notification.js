#!/usr/bin/env node
/**
 * You've Got Claude - Notification
 * Plays "File's Done!" ding when Claude needs your attention.
 */

const SoundPlayer = require("../lib/sound-player");
const config = require("../lib/config");

async function main() {
  if (!config.isEnabled()) return outputContinue();

  const player = new SoundPlayer();
  await player.play("File's Done.wav");

  outputContinue();
}

function outputContinue() {
  console.log(
    JSON.stringify({ continue: true, stopReason: "", suppressOutput: false }),
  );
}

main().catch(() => outputContinue());
