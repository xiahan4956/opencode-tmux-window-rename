# opencode-tmux-window-rename

OpenCode plugin that automatically renames tmux windows to match the current session title.

## How it works

- Captures the tmux window ID when the plugin initializes
- Listens to OpenCode session events: `session.created`, `session.updated`, `session.status`, `session.idle`
- On any relevant event, fetches the session title and renames the tmux window using `tmux rename-window -t <window_id>`
- Each window only renames itself (via captured window ID), so multiple OpenCode instances in different tmux windows won't interfere with each other

## Prerequisites

- [OpenCode](https://opencode.ai) v0.1.0+
- [tmux](https://github.com/tmux/tmux)

Make sure your `tmux.conf` has:

```
set -g allow-rename on
```

## Install

### Option 1: Local file (recommended for now)

Copy `index.js` to your OpenCode plugins directory:

```bash
mkdir -p ~/.config/opencode/plugins
curl -o ~/.config/opencode/plugins/tmux-window-rename.js https://raw.githubusercontent.com/xiahan4956/opencode-tmux-window-rename/main/index.js
```

### Option 2: npm (when published)

Add to your `~/.config/opencode/opencode.json`:

```json
{
  "plugin": ["opencode-tmux-window-rename"]
}
```

## Behavior

- New session created -> window renamed immediately
- Message sent in current session -> window renamed to session title
- Session switched -> window renamed after next message in the new session
- No tmux detected (`$TMUX` not set) -> plugin does nothing, silently ignored

## License

MIT
