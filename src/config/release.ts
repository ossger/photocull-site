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

export const version = '0.4.3';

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
    size: '254 MB',
    sha256: '120698f79bb4bd260da759be6641438d0e276121f6117ee1ad4085fe1790350f',
  },
  {
    id: 'mac-x64',
    platform: 'macOS',
    label: 'Intel',
    icon: '🍎',
    available: true,
    file: `PhotoCull-${version}-macOS-x64.dmg`,
    size: '302 MB',
    sha256: 'b9348f3bff3791355b68205faceb5fedf3188aa5a6de31c315c80ccbff5d6033',
  },
  {
    id: 'win-x64',
    platform: 'Windows',
    label: '64-bit',
    icon: '🪟',
    available: true,
    file: `PhotoCull-${version}-Windows-x64.exe`,
    size: '201 MB',
    sha256: 'ebf818056656bd7ad94724968d27d7d5c3f4808cc34e71f0f2499f15f0ec9366',
  },
];

export const downloadUrl = (d: Download) =>
  `https://github.com/${REPO}/releases/download/v${version}/${d.file}`;
