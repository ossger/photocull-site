/**
 * The one file that changes when a new PhotoCull version ships. Nothing else
 * on the site hardcodes a version, filename, or download URL — add a build,
 * flip `available: true`, fill in size/sha256, done.
 *
 * Source of truth for the app itself: ~/Projects/PhotoCull (public repo ossger/PhotoCull).
 * This project reads its README/CLAUDE.md/CHANGELOG.md for content but never
 * writes there — see photocull-site/CLAUDE.md.
 */

const REPO = 'ossger/photocull-releases';

export const version = '0.4.2';

/** Public beta: shows a Beta badge and a report-issues line on the page. */
export const beta = true;
export const releaseNotesUrl = `https://github.com/${REPO}/releases/tag/v${version}`;
export const changelogUrl = `https://github.com/${REPO}/releases`;

export interface Download {
  id: 'mac-arm64' | 'mac-x64' | 'win-x64';
  platform: string;
  label: string;
  icon: string;
  available: boolean;
  file?: string;
  size?: string;
  sha256?: string;
  note?: string;
}

export const downloads: Download[] = [
  {
    id: 'mac-arm64',
    platform: 'macOS',
    label: 'Apple Silicon (M1 and newer)',
    icon: '🍎',
    available: true,
    file: `PhotoCull-${version}-macOS-arm64.dmg`,
    size: '258 MB',
    sha256: '7f4031c0cced4e494d196c48b1cebea4fafc494d369eedee599f161f66f8aee5',
  },
  {
    id: 'mac-x64',
    platform: 'macOS',
    label: 'Intel',
    icon: '🍎',
    available: true,
    file: `PhotoCull-${version}-macOS-x64.dmg`,
    size: '306 MB',
    sha256: 'd85964103d9aded120d4b254bdfb89ae307f1639c8b0fad64561f694baf97f1c',
  },
  {
    id: 'win-x64',
    platform: 'Windows',
    label: '64-bit',
    icon: '🪟',
    available: true,
    file: `PhotoCull-${version}-Windows-x64.exe`,
    size: '201 MB',
    sha256: '09670fcae58c59a89ef9a4429cff438f165def8e525d32f4e6cf6b441ed84073',
  },
];

export const downloadUrl = (d: Download) =>
  `https://github.com/${REPO}/releases/download/v${version}/${d.file}`;
