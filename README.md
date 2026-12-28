# TrueStatus

A [Vencord](https://vencord.dev) plugin for bypassing Discord's auto idle. Your status stays what you set it to, even when you're inactive, lock your screen or suspend your PC.

Only the status other people see is changed. Discord still knows when you're away, so mobile notifications keep working.

## Installation

Custom plugins only work when Vencord is built from source. You need [git](https://git-scm.com), [Node.js](https://nodejs.org) 22+ and [pnpm](https://pnpm.io).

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

4. Fully restart Discord, enable **TrueStatus** in Settings → Vencord → Plugins, and restart again when asked.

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

GPL-3.0-or-later
