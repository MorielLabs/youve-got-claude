<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/AOL_Instant_Messenger_2020_logo.svg/1200px-AOL_Instant_Messenger_2020_logo.svg.png" width="120" alt="AIM Logo" />
</p>

<h1 align="center">You've Got Claude</h1>

<p align="center">
  <strong>AOL Instant Messenger sound effects for Claude Code</strong><br/>
  <em>Because every coding session deserves a buddy list.</em>
</p>

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/claude--code-plugin-blueviolet?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEyIDJhMTAgMTAgMCAxIDAgMCAyMCAxMCAxMCAwIDAgMCAwLTIweiIvPjwvc3ZnPg==" alt="Claude Code Plugin" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/platform-win%20%7C%20mac%20%7C%20linux-blue?style=for-the-badge" alt="Cross-platform" />
  <img src="https://img.shields.io/badge/nostalgia-100%25-yellow?style=for-the-badge" alt="Nostalgia 100%" />
</p>

<br/>

<p align="center">
  <img src="https://i.imgur.com/Xpfv0TP.gif" width="300" alt="AIM Running Man" />
</p>

---

> _"Welcome! ...You've got mail!"_
>
> Remember the sound of a door opening when your crush came online? The satisfying _ding_ of a new message? That warm "Welcome!" when you signed on after school?
>
> Now your Claude Code sessions have that same energy.

---

## What is this?

**You've Got Claude** is a [Claude Code](https://docs.anthropic.com/en/docs/claude-code) plugin that replaces your terminal silence with the iconic sounds of **AOL Instant Messenger** (1997-2017, RIP).

Every Claude Code event maps to a classic AIM sound effect:

| Claude Code Event        | AIM Sound             | The Vibe                                          |
| :----------------------- | :-------------------- | :------------------------------------------------ |
| **Session Start**        | `Welcome.wav`         | _"Welcome!"_ — You just signed on. Let's code.    |
| **Task Complete** (Stop) | `You've Got Mail.wav` | _"You've got mail!"_ — Your results are ready.    |
| **Notification**         | `File's Done.wav`     | \*\*ding\*\* — Claude needs your attention.       |
| **Agent Spawned**        | `BuddyIn.wav`         | \*\*door opens\*\* — A subagent just came online. |
| **Agent Finished**       | `BuddyOut.wav`        | \*\*door closes\*\* — The subagent signed off.    |

> When you're running Claude Code with `ultrathink` and multiple agents are spawning, you hear a symphony of buddy-in / buddy-out door sounds — like watching your entire buddy list come alive on a Saturday night.

## Installation

### Via CLI

```bash
claude plugin marketplace add https://github.com/MorielLabs/youve-got-claude
claude plugin install youve-got-claude
```

### Via Claude Code

```
/plugin marketplace add https://github.com/MorielLabs/youve-got-claude
/plugin install youve-got-claude
```

### Manual Installation

```bash
# Clone into your Claude plugins directory
cd ~/.claude/plugins
git clone https://github.com/MorielLabs/youve-got-claude.git

# Enable sounds
mkdir -p ~/.config/claude
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf
```

## Usage

Sounds play automatically once installed. Toggle with:

```
/youve-got-claude:sounds on     # Enable sounds
/youve-got-claude:sounds off    # Disable sounds
/youve-got-claude:sounds        # Check current status
```

Or manually:

```bash
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf   # Enable
echo "SOUND_MODE=off" > ~/.config/claude/sounds.conf   # Disable
```

## Sound Files

All 7 classic AIM sounds are included:

| File                  | Description                         | Size  |
| :-------------------- | :---------------------------------- | :---- |
| `Welcome.wav`         | The warm "Welcome!" greeting        | 14 KB |
| `Goodbye.wav`         | The bittersweet "Goodbye!"          | 6 KB  |
| `You've Got Mail.wav` | The legendary email notification    | 11 KB |
| `File's Done.wav`     | Transfer complete ding              | 8 KB  |
| `BuddyIn.wav`         | Door opening — someone came online  | 13 KB |
| `BuddyOut.wav`        | Door closing — someone went offline | 5 KB  |
| `IM.wav`              | The classic incoming message chirp  | 16 KB |

Sourced from the [Internet Archive](https://archive.org/details/im_20191103).

## Platform Support

| Platform | Player                                | Status                    |
| :------- | :------------------------------------ | :------------------------ |
| Windows  | PowerShell `System.Media.SoundPlayer` | Fully supported           |
| macOS    | `afplay`                              | Fully supported           |
| Linux    | `aplay` / `paplay` / `ffplay`         | Fully supported (any one) |

## The Ultrathink Experience

When you're deep in a Claude Code session with `ultrathink` and parallel agents:

```
Session starts...         "Welcome!"
You ask a question...
  Agent spawns...         *door opens*   (BuddyIn)
  Agent spawns...         *door opens*   (BuddyIn)
  Agent spawns...         *door opens*   (BuddyIn)
  Agent finishes...       *door closes*  (BuddyOut)
  Agent finishes...       *door closes*  (BuddyOut)
  Agent finishes...       *door closes*  (BuddyOut)
Claude responds...        "You've got mail!"
Need your input...        *ding*
```

It sounds exactly like 2003 and your buddy list is popping off.

## Compatibility

Works alongside other Claude Code plugins. If you're migrating from [age-of-claude](https://github.com/kylesnowschwartz/age-of-claude), just set your sound mode:

```bash
echo "SOUND_MODE=aim" > ~/.config/claude/sounds.conf
```

## Security

- All sound files are validated against a whitelist
- Path traversal attacks are blocked
- No shell injection — uses `execFile`/`spawn` with proper argument escaping
- Sound playback never blocks Claude Code operation

## Credits

- Sound effects from [AOL Instant Messenger](<https://en.wikipedia.org/wiki/AIM_(software)>) (1997-2017) via [Internet Archive](https://archive.org/details/im_20191103)
- Inspired by [age-of-claude](https://github.com/kylesnowschwartz/age-of-claude) by [@kylesnowschwartz](https://github.com/kylesnowschwartz)
- Built with Claude Code, obviously

## License

[MIT](LICENSE)

---

<p align="center">
  <em>In loving memory of AIM (1997-2017)</em><br/>
  <em>You made the internet feel like home.</em><br/><br/>
  <strong>brb</strong> — <em>be right back</em><br/>
  <strong>g2g</strong> — <em>got to go</em><br/>
  <strong>a/s/l?</strong> — <em>age/sex/location?</em><br/><br/>
  <sub>If you remember setting your away message to song lyrics, this plugin is for you.</sub>
</p>
