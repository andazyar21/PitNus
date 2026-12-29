# Building PitNus Keyboard for Windows (x86 & x64 `.exe`)

This project supports **both Electron and Tauri v2** side by side so you can package the exact same app into Windows **32-bit (x86)** and **64-bit (x64)** desktop executables.

---

## Option A: Electron (easiest setup, works on Windows 7–11)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Electron and `electron-builder`:
   - For **Windows 10 / 11 (x64 and 32-bit x86)**:
     ```bash
     npm install -D electron@43.8.13 electron-builder
     ```
     *(Electron 43 is the last version with official Windows 32-bit `ia32` builds; Electron 44+ removed Windows `ia32` support.)*
   - For **Windows 7 / 8 / 8.1 (x64 and 32-bit x86)**, use Electron 22 instead:
     ```bash
     npm install -D electron@22.3.27 electron-builder
     ```

3. (Optional) Test locally:
   ```bash
   npm run desktop:start
   ```

4. Build Windows `.exe` files into `release/`:
   - **Combined installer for BOTH x64 & x86:** `npm run desktop:build`
   - **64-bit (x64) installer only:** `npm run desktop:build:x64`
   - **32-bit (x86 / ia32) installer only:** `npm run desktop:build:x86`
   - **Portable `.exe` for both x64 & x86:** `npm run desktop:build:portable`

Optional custom icon for Electron: place a `256x256` icon at `build/icon.ico`.

---

## Option B: Tauri v2 (tiny `.exe` size, uses Windows WebView2)

### Prerequisites on Windows
- Node.js (LTS)
- Rust (`rustup`) with MSVC build tools (Visual Studio Build Tools — "Desktop development with C++")
- Add both Windows architectures:
  ```bash
  rustup target add x86_64-pc-windows-msvc
  rustup target add i686-pc-windows-msvc
  ```

### Build Steps
1. Install dependencies and Tauri CLI:
   ```bash
   npm install
   npm install -D @tauri-apps/cli@^2
   ```

2. (Optional) Test locally:
   ```bash
   npm run tauri:dev
   ```

3. Build Windows `.exe` (NSIS) & `.msi` installers:
   - **64-bit (x64):** `npm run tauri:build:x64`
   - **32-bit (x86 / i686):** `npm run tauri:build:x86`
   - **Both x64 and x86:** `npm run tauri:build:all`

Output installers appear under:
- `src-tauri/target/x86_64-pc-windows-msvc/release/bundle/`
- `src-tauri/target/i686-pc-windows-msvc/release/bundle/`

*(Default icons are already included in `src-tauri/icons/`. To replace them with your own image, run `npx tauri icon path/to/icon.png`.)*
