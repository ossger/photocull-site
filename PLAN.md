# photocull-site — plan

## Vision

A single, honest download page for PhotoCull at `photocull.infrarg.com`.
Clear install steps for an unsigned app, a plain explanation of why the OS
warnings appear, and a config-driven release list so adding a platform is an
edit, not a rebuild.

## Milestones

- [x] **M1 - Launch**, macOS Apple Silicon only, one working download.
- [ ] **M2 - Windows build added.** Once `PhotoCull` has a validated 0.x.y
      Windows installer: flip `win-x64` to available in `release.ts`.
- [x] **M3 - Intel macOS build added** (0.4.1 beta).
- [x] **M4 - Screenshots** (2026-11-28). The loupe view replaces the
      `ContactSheet.astro` illustration in the hero, and the compare view sits
      under how-it-works. Sample photos from Unsplash; no real library paths or
      personal photos (T0).
- [x] **M5 - App icon** (0.4.1 beta; favicon is now the mark).
- [x] **M6 - Visual refresh** (2026-10-09), copy and facts unchanged.
- [ ] **M7 - Support and contribute.** Config-driven support section (GitHub
      Sponsors hidden until the account is approved) and a `/contribute` page.
      Drafted 2026-11-26; goes live only after `PhotoCull`'s CONTRIBUTING,
      ROADMAP and CODE_OF_CONDUCT are pushed, since the page links to them.

## Notes

- Not gated on `PLAN.md` cadence like `website` — this is a small enough site
  that milestones can land whenever the underlying app build exists.
