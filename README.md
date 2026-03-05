<p align="center">
  <img src="assets/logo.svg" width="120" alt="You've Got Claude" />
</p>

<h1 align="center">You've Got Claude</h1>

<p align="center">
  <strong>AOL Instant Messenger sound effects for Claude Code</strong><br/>
  <em>Because every coding session deserves a buddy list.</em>
</p>

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/claude--code-plugin-blueviolet?style=flat-square" alt="Claude Code Plugin" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/platform-win%20%7C%20mac%20%7C%20linux-blue?style=flat-square" alt="Cross-platform" />
  <img src="https://img.shields.io/badge/node-%3E%3D14-brightgreen?style=flat-square" alt="Node >= 14" />
</p>

---

> _"Welcome! ...You've got mail!"_
>
> Remember the door opening when your crush came online? The satisfying _ding_ of a new message? That warm "Welcome!" when you signed on after school?
>
> Now your Claude Code sessions have that same energy.

## Overview

**You've Got Claude** is a [Claude Code](https://docs.anthropic.com/en/docs/claude-code) plugin that brings the iconic sounds of **AOL Instant Messenger** (1997–2017) to your terminal. Each Claude Code lifecycle event maps to a classic AIM sound effect.

| Event          | Sound                 | What You Hear                        |
| :------------- | :-------------------- | :----------------------------------- |
| Session Start  | `Welcome.wav`         | _"Welcome!"_ — signed on, let's code |
| Task Complete  | `You've Got Mail.wav` | _"You've got mail!"_ — results ready |
| Notification   | `File's Done.wav`     | _ding_ — Claude needs your attention |
| Agent Spawned  | `BuddyIn.wav`         | _door opens_ — subagent came online  |
| Agent Finished | `BuddyOut.wav`        | _door closes_ — subagent signed off  |

> [!TIP]
> With `ultrathink` and parallel agents, you hear a cascade of buddy-in / buddy-out door sounds — like watching your entire buddy list light up on a Saturday night.

## Installation

### Claude Code CLI

```bash
claude plugin marketplace add https://github.com/MorielLabs/youve-got-claude
claude plugin install youve-got-claude
```

### Inside Claude Code

```
/plugin marketplace add https://github.com/MorielLabs/youve-got-claude
/plugin install youve-got-claude
```

### Manual

```bash
cd ~/.claude/plugins
git clone https://github.com/MorielLabs/youve-got-claude.git

mkdir -p ~/.config/claude
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf
```

## Usage

Sounds play automatically after installation. Toggle with the built-in command:

```
/youve-got-claude:sounds on      # Enable
/youve-got-claude:sounds off     # Disable
/youve-got-claude:sounds         # Check status
```

Or set the config directly:

```bash
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf
```

Set `CLAUDE_DISABLE_SOUNDS=1` to silence all sounds via environment variable.

## How It Works

```
Session starts             "Welcome!"
You ask a question
  ├─ Agent spawns          *door opens*
  ├─ Agent spawns          *door opens*
  ├─ Agent spawns          *door opens*
  ├─ Agent finishes        *door closes*
  ├─ Agent finishes        *door closes*
  └─ Agent finishes        *door closes*
Claude responds            "You've got mail!"
Needs your input           *ding*
```

## Sound Files

7 original AIM sounds, normalized to 11025 Hz 8-bit PCM for maximum cross-platform compatibility:

| File                  | Description                         |
| :-------------------- | :---------------------------------- |
| `Welcome.wav`         | The warm "Welcome!" greeting        |
| `Goodbye.wav`         | The bittersweet "Goodbye!"          |
| `You've Got Mail.wav` | The legendary email notification    |
| `File's Done.wav`     | Transfer complete ding              |
| `BuddyIn.wav`         | Door opening — someone came online  |
| `BuddyOut.wav`        | Door closing — someone went offline |
| `IM.wav`              | Classic incoming message chirp      |

Sourced from the [Internet Archive](https://archive.org/details/im_20191103).

## Platform Support

| Platform | Player                        | Notes                       |
| :------- | :---------------------------- | :-------------------------- |
| Windows  | `System.Media.SoundPlayer`    | Built-in, zero dependencies |
| macOS    | `afplay`                      | Built-in, zero dependencies |
| Linux    | `aplay` / `paplay` / `ffplay` | Any one of these            |

## Security

- Sound files validated against a strict whitelist
- Path traversal attacks blocked
- No shell injection — uses `execFile`/`spawn` with argument arrays
- Playback errors never block Claude Code operations

## Compatibility

Works alongside other Claude Code plugins. Migrating from [age-of-claude](https://github.com/kylesnowschwartz/age-of-claude)?

```bash
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf
```

## Credits

- Sound effects from [AOL Instant Messenger](<https://en.wikipedia.org/wiki/AIM_(software)>) (1997–2017) via [Internet Archive](https://archive.org/details/im_20191103)
- Inspired by [age-of-claude](https://github.com/kylesnowschwartz/age-of-claude) by [@kylesnowschwartz](https://github.com/kylesnowschwartz)

---

<p align="center">
  <em>In loving memory of AIM (1997–2017). You made the internet feel like home.</em><br/><br/>
  <sub>If you remember setting your away message to song lyrics, this plugin is for you.</sub>
</p>
