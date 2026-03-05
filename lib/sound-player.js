#!/usr/bin/env node
/**
 * You've Got Claude - Sound Player
 *
 * Cross-platform sound playback with security hardening.
 * Uses spawn/execFile instead of system() to prevent shell injection.
 */

const { spawn, execFile } = require("child_process");
const { existsSync } = require("fs");
const { join, normalize } = require("path");
const { platform } = require("os");

const ALLOWED_SOUNDS = new Set([
  "BuddyIn.wav",
  "BuddyOut.wav",
  "File's Done.wav",
  "Goodbye.wav",
  "IM.wav",
  "Welcome.wav",
  "You've Got Mail.wav",
]);

class SoundPlayer {
  constructor() {
    this.soundsDir = join(__dirname, "..", "sounds");
    this.currentPlatform = platform();
  }

  async play(soundFile) {
    const basename = soundFile.split(/[\\/]/).pop();
    if (!ALLOWED_SOUNDS.has(basename)) {
      console.warn(`[SoundPlayer] Blocked unauthorized sound: ${basename}`);
      return false;
    }

    const soundPath = normalize(join(this.soundsDir, basename));

    if (!existsSync(soundPath)) {
      console.warn(`[SoundPlayer] Sound file not found: ${soundPath}`);
      return false;
    }

    const resolvedPath = normalize(soundPath);
    const soundsDirNormalized = normalize(this.soundsDir);
    if (!resolvedPath.startsWith(soundsDirNormalized)) {
      console.warn(
        `[SoundPlayer] Path traversal attempt blocked: ${soundPath}`,
      );
      return false;
    }

    try {
      await this.executeSound(resolvedPath);
      return true;
    } catch (error) {
      console.warn(`[SoundPlayer] Playback error: ${error.message}`);
      return false;
    }
  }

  async executeSound(soundPath) {
    switch (this.currentPlatform) {
      case "win32":
        return this.playWindows(soundPath);
      case "darwin":
        return this.playMacOS(soundPath);
      case "linux":
        return this.playLinux(soundPath);
      default:
        console.warn(
          `[SoundPlayer] Unsupported platform: ${this.currentPlatform}`,
        );
        return false;
    }
  }

  playWindows(soundPath) {
    return new Promise((resolve, reject) => {
      const escapedPath = soundPath.replace(/'/g, "''");
      const psScript = `$p = New-Object System.Media.SoundPlayer('${escapedPath}'); $p.PlaySync()`;

      execFile(
        "powershell.exe",
        ["-NoProfile", "-NonInteractive", "-Command", psScript],
        { windowsHide: true, timeout: 5000 },
        (error) => {
          if (error) reject(error);
          else resolve(true);
        },
      );
    });
  }

  playMacOS(soundPath) {
    return new Promise((resolve) => {
      const proc = spawn("afplay", ["-v", "0.2", soundPath], {
        detached: true,
        stdio: "ignore",
      });
      proc.unref();
      setTimeout(resolve, 100);
    });
  }

  async playLinux(soundPath) {
    const players = [
      { cmd: "aplay", args: ["-q", soundPath] },
      { cmd: "paplay", args: [soundPath] },
      {
        cmd: "ffplay",
        args: ["-nodisp", "-autoexit", "-loglevel", "quiet", soundPath],
      },
    ];

    for (const player of players) {
      try {
        await this.spawnDetached(player.cmd, player.args);
        return true;
      } catch {
        continue;
      }
    }
    return false;
  }

  spawnDetached(cmd, args) {
    return new Promise((resolve) => {
      const proc = spawn(cmd, args, { detached: true, stdio: "ignore" });
      proc.unref();
      setTimeout(resolve, 100);
    });
  }
}

module.exports = SoundPlayer;
