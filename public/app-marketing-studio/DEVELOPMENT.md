# App Marketing Studio — development guide

## Current milestone (v0.3)
The self-contained browser prototype is at `public/app-marketing-studio/index.html`. Open it directly in a modern browser after downloading it, or run the upstream Next.js development server and navigate to `/app-marketing-studio/` (depending on static routing configuration, use `/app-marketing-studio/index.html`). No credentials, network requests, or dependencies are needed for this prototype. Screenshots are processed in browser memory; only editable design settings are saved locally. Seven proposed brand profiles, a clickable project dashboard, English/Arabic captions, eight canvas dimensions (store, social and website) and single-PNG export are implemented. Karim Portfolio defaults to a 1200×630 web graphic; SafeCam defaults to a 1080×1350 social graphic and accepts actual product photos. JavaScript syntax was checked successfully; visual and interactive browser tests remain pending. The actual browser interaction and upstream build have not yet been verified. Do not publish placeholder screenshots or unsupported marketing claims.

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
No changes to upstream files in this milestone. Actual screenshots or product photos required for export. No other preset projects should be added unless explicitly requested. No store publishing, secret handling, automatic translation or native MCP integration in this prototype. The upstream README documents CLI/MCP and desktop agent functionality; see `docs/AI-AGENT.md` and the Command line and coding agents section of the upstream README.

## Agent instructions
Before any changes, read this guide and upstream documentation. Work on the feature branch, preserve attribution, make small reviewable commits, and distinguish working features from plans. Never report a build/test as passing without running it.
