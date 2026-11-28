# App Marketing Studio — development guide

## Current milestone (v0.7)
The self-contained browser workspace is at `public/app-marketing-studio/index.html`. Open through a local HTTP server (recommended) or the fork's Next.js dev server. Seven proposed brand profiles, English/Arabic captions, eight output dimensions, up to 12 images / 48 MB per language collection, individual PNG and collection ZIP export, and a copyable AI brief are implemented.

V0.7 adds a portable professional-editor ZIP handoff. It contains ordered original images (shots/), optional shared brand logo, marketing.json with exact dimensions and individual captions, osg/osg.config.json using documented upstream CLI fields, mcp.example.json, README.md, AGENTS.md and a restrictive .gitignore. No credentials or executable shell scripts are bundled. The upstream package is pinned to the 1.0.14 version found in cli/package.json; registry availability and runtime have not been tested. Extract into a private folder and review the configuration before enabling MCP. The browser does not automatically launch agents, install packages, upload assets or convert local artboards into upstream native project JSON. The CLI fill command creates an editable upstream project; the agent must still apply the actual captions, logo and exact dimensions. Non-store graphics use as-is and require manual checks.

V0.6 adds six original local layout presets (Classic, Editorial, Gradient, Spotlight, Split, Poster), a clickable preview selector, four frame treatments (card, phone, browser, plain), image contain/cover, and three logo placement options. Poster intentionally overrides frame/fit to a full-bleed crop. Project-specific default layouts are proposed, not official brand guidelines. The renderer adapts media and copy areas for portrait/landscape and Arabic/English; it shrinks long captions and warns about truncation or overflow. These settings persist with each project/language and are included in backups. Existing v0.5 backup schema version 1 remains readable; missing layout settings migrate to classic/card/contain/corner. These six presets are independent of the upstream professional template catalog.

The Save project & images button writes the selected language's settings and complete image collection plus the shared project logo to IndexedDB in one transaction. On first visiting a project/language, its saved library is loaded. Unsaved edits live in memory only. Logos can be uploaded or removed (PNG, JPEG or WebP, 5 MB maximum). A versioned JSON backup includes the selected project's language collection and shared logo; import validates size, image MIME, image dimensions, captions, colors, project and language before replacing the in-memory collection. Save after restoring or deleting to persist those changes. Backups are not encrypted and must be kept private. Browser storage is not permanent guaranteed storage and may be cleared or evicted. No media uploads are performed by this workspace. Avoid patient-identifiable screenshots or customer records.

Verification: JavaScript syntax, all 96 template/format/direction geometry bounds cases, backward migration of old settings and rejection of four invalid layout values passed in the available JS runtime. Previous ZIP and caption validation checks passed. The Playwright smoke test now covers template selection and persisted layout settings; it has not been executed here. Browser rendering, exact text appearance, image crop and store acceptance still require testing. V0.7 JS syntax and handoff plan checks passed: Arabic locale, ordered image names, logo extension, stdio config and non-store format handling. Actual ZIP download, CLI fill/render and MCP handshake still require end-to-end testing on a supported machine. No deployment yet.

## Professional editor and AI workflow
The upstream repository already has a full editor and CLI with MCP. Start the fork's editor with `npm ci` then `npm run dev` from the repository root (requires a compatible Node version and dependencies). Open `http://localhost:9002/app-marketing-studio/index.html` for the workspace, or the root URL for the editor. The workspace links to the root editor, generates a copyable brief and exports an original-asset ZIP with documented CLI configuration and an optional MCP configuration. It does not directly control a running agent or transfer native project state.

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
No changes to upstream files in this milestone. Actual screenshots or product photos required for export. The ZIP archive is uncompressed (PNG is already compressed). No other preset projects should be added unless explicitly requested. No store publishing, secret handling or automatic translation in this workspace. The ZIP handoff and optional MCP config use the upstream server; the actual connection must be approved and started locally. No automatic integration claim until an MCP handshake and design tool call have passed. The upstream README documents CLI/MCP and desktop agent functionality; see `docs/AI-AGENT.md` and the Command line and coding agents section of the upstream README.

## Agent instructions
Before any changes, read this guide and upstream documentation. Work on the feature branch, preserve attribution, make small reviewable commits, and distinguish working features from plans. Never report a build/test as passing without running it.
