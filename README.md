# TrueStatus

A [Vencord](https://vencord.dev) plugin for bypassing Discord's auto idle. Your status stays what you set it to, even when you're inactive, lock your screen or suspend your PC.

Only the status other people see is changed. Discord still knows when you're away, so mobile notifications keep working.

## Installation

Works on Windows, macOS and Linux. Custom plugins only work when Vencord is built from source, so you need [git](https://git-scm.com), [Node.js](https://nodejs.org) 22+ and [pnpm](https://pnpm.io).

### 1. Install the tools

**Windows** (use Command Prompt, not as administrator):

```bat
winget install Git.Git
winget install OpenJS.NodeJS.LTS
```

Close and reopen Command Prompt, then:

```bat
npm install -g pnpm
```

**macOS** (with [Homebrew](https://brew.sh)):

```sh
brew install git node pnpm
```

**Linux**:

```sh
# Arch
sudo pacman -S --needed git nodejs pnpm

# Fedora
sudo dnf install git nodejs npm
sudo npm install -g pnpm
```

On Debian, Ubuntu and others, the packaged Node.js can be too old. Check with `node -v`, and if it's below 22, get it from [nodejs.org](https://nodejs.org/en/download). Then run `npm install -g pnpm` (with `sudo` if it asks for permissions).

### 2. Install the plugin

These commands are the same on every system.

1. Get Vencord (skip this if you already have a source install):

   ```sh
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm install --frozen-lockfile
   ```

2. From the `Vencord` folder, add the plugin:

   ```sh
   git clone https://github.com/BebekXDW/TrueStatus src/userplugins/trueStatus
   ```

3. Build Vencord and inject it into Discord:

   ```sh
   pnpm build
   pnpm inject
   ```

   If this source install is already injected, `pnpm build` is enough.

4. Fully quit Discord (also from the tray or menu bar), open it again, enable **TrueStatus** in Settings → Vencord → Plugins, and restart again when asked.

## Updating

From the `Vencord` folder:

```sh
git -C src/userplugins/trueStatus pull
pnpm build
```

Then restart Discord.

## Notes

- You still show as offline while your PC is asleep or disconnected.
- If you pick Idle, Do Not Disturb or Invisible yourself, that stays too.
- Client mods are against Discord's Terms of Service. Use at your own risk.

## License

Free to use, modify and share, as long as you credit BebekXDW and link back here. No selling without permission. See [LICENSE](LICENSE) for the full terms.
