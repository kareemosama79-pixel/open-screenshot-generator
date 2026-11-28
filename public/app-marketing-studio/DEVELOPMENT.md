# App Marketing Studio — development guide

## Current milestone (v0.5)
The self-contained browser workspace is at `public/app-marketing-studio/index.html`. Open through a local HTTP server (recommended) or the fork's Next.js dev server. Seven proposed brand profiles, English/Arabic captions, eight output dimensions, up to 12 images / 48 MB per language collection, individual PNG and collection ZIP export, and a copyable AI brief are implemented.

New: the Save project & images button writes the selected language's settings and complete image collection plus the shared project logo to IndexedDB in one transaction. On first visiting a project/language, its saved library is loaded. Unsaved edits live in memory only. Logos can be uploaded or removed (PNG, JPEG or WebP, 5 MB maximum). A versioned JSON backup includes the selected project's language collection and shared logo; import validates size, image MIME, image dimensions, captions, colors, project and language before replacing the in-memory collection. Save after restoring or deleting to persist those changes. Backups are not encrypted and must be kept private. Browser storage is not permanent guaranteed storage and may be cleared or evicted. No media uploads are performed by this workspace. Avoid patient-identifiable screenshots or customer records.

Verification: JavaScript syntax, valid Arabic caption, rejection of four invalid settings cases, and prior ZIP CRC/header/offset checks passed in the available JavaScript runtime. The browser persistence/import/export workflow has not yet run end-to-end. The local environment could not resolve the GitHub raw host, so a browser test of the exact committed file could not run there. Proposed logos/colors must be supplied or approved by the owner. No deployment or direct MCP integration yet.

## Professional editor and AI workflow
The upstream repository already has a full editor and CLI with MCP. Start the fork's editor with `npm ci` then `npm run dev` from the repository root (requires a compatible Node version and dependencies). Open `http://localhost:9002/app-marketing-studio/index.html` for the workspace, or the root URL for the editor. The workspace links to the root editor and produces a copyable brief; it does not transfer project state or images automatically.

For the upstream published CLI, Node 20.12+ and a supported browser are required per `cli/README.md`. In a separate local working directory for each project, run:
```sh
npx open-screenshot-generator doctor
npx open-screenshot-generator init
npx open-screenshot-generator fill --screenshots ./shots
npx open-screenshot-generator render
npx open-screenshot-generator verify
npx open-screenshot-generator studio
```
To configure the upstream MCP integration, use `npx open-screenshot-generator install` or the documented stdio command `npx open-screenshot-generator mcp --stdio`. Review the package version and installer changes before running. The CLI and desktop Agent tab are upstream features, not newly implemented fork integration. The desktop Claude Code or Codex mode requires the corresponding signed-in CLI and may consume plan usage. Do not place credentials or real customer/patient images in this public fork. No upload commands should run without explicit approval.

## Architecture decision
Preserve the upstream MIT license and existing editor, desktop app, CLI, templates, localization and MCP facilities. The prototype is an isolated reference, not a replacement for the upstream editor. Use upstream's existing CLI/MCP rather than building a redundant server. Check all separately licensed assets before redistribution. Keep upstream updates mergeable.

## Next implementation milestones
1. Inspect upstream project schema, persistence, template formats and current MCP tool definitions. Run documented installation/build/typecheck and tests before changing the editor.
2. Integrate editable brand profiles (Egyptology Tours 360, Tamreed Plus, GuideLink Egypt, Quran Radio, Tasabih, Karim Portfolio, SafeCam), custom projects, logo/assets, locale-specific copy, and reusable template assignments. Do not treat proposed colors or marketing copy as verified.
3. Support collections of screenshots, individual and batch rendering, locale switching, RTL text, preview, safe zones and validation. Include feature graphic, Android phone, iPhone and tablet output.
4. Extend the existing MCP tool set only if needed: project selection, brand settings, locale copy, preview, validation and export. Keep credentials outside the repository, restrict paths to the selected workspace, and require explicit confirmation before any store upload.
5. Add regression tests for dimensions, long captions, Arabic shaping and project isolation. Record actual command outputs, failed checks and remaining gaps in this file.
6. Start with local use, then consider a private hosted deployment. Do not enable public sharing of user assets by default.

## Acceptance criteria
No changes to upstream files in this milestone. Actual screenshots or product photos required for export. The ZIP archive is uncompressed (PNG is already compressed). No other preset projects should be added unless explicitly requested. No store publishing, secret handling, automatic translation or native MCP integration in this prototype. The copyable AI brief is a manual bridge only. The upstream README documents CLI/MCP and desktop agent functionality; see `docs/AI-AGENT.md` and the Command line and coding agents section of the upstream README.

## Agent instructions
Before any changes, read this guide and upstream documentation. Work on the feature branch, preserve attribution, make small reviewable commits, and distinguish working features from plans. Never report a build/test as passing without running it.
