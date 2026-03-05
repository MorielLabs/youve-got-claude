#!/usr/bin/env node
/**
 * You've Got Claude - Configuration Manager
 *
 * Reads sound mode from ~/.config/claude/sounds.conf
 * Valid modes: off | aim
 */

const { existsSync, readFileSync, mkdirSync, writeFileSync } = require("fs");
const { join, dirname } = require("path");
const { homedir } = require("os");

const CONFIG_PATH = join(homedir(), ".config", "claude", "sounds.conf");

class SoundConfig {
  constructor() {
    this.configPath = CONFIG_PATH;
  }

  getMode() {
    if (!existsSync(this.configPath)) return "aim";

    try {
      const content = readFileSync(this.configPath, "utf-8");
      const match = content.match(/^SOUND_MODE=(\w+)/i);
      return match ? match[1].toLowerCase() : "aim";
    } catch {
      return "aim";
    }
  }

  isEnabled() {
    if (process.env.CLAUDE_DISABLE_SOUNDS) return false;
    const mode = this.getMode();
    return mode === "aim" || mode === "aoe";
  }

  setMode(mode) {
    const dir = dirname(this.configPath);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(this.configPath, `SOUND_MODE=${mode}\n`);
  }
}

module.exports = new SoundConfig();
