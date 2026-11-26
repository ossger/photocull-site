/** Site-wide constants — the small handful this one-page site needs. */
export const siteConfig = {
  url: 'https://photocull.infrarg.com',
  name: 'PhotoCull',
  tagline: 'A desktop culling app for photographers',
  description:
    'PhotoCull groups a shoot into scenes, scores every frame for focus, eyes-open, exposure, and aesthetic, then exports your picks as XMP sidecars for Lightroom or Capture One.',
  themeColor: '#0b0e14',

  /**
   * Ways to support PhotoCull, shown in the #support section and on
   * /contribute. A platform with `enabled: false` is hidden, so turning one on
   * (once the maintainer has opened that account) is a one-line edit here.
   */
  support: {
    repo: 'https://github.com/ossger/PhotoCull',
    platforms: [
      {
        id: 'github-sponsors',
        label: 'Sponsor on GitHub',
        blurb: 'Monthly or one-time. GitHub passes on 100% of sponsorships from personal accounts.',
        url: 'https://github.com/sponsors/ossger',
        enabled: false, // flip once the Sponsors profile is approved
      },
      {
        id: 'buy-me-a-coffee',
        label: 'Buy me a coffee',
        blurb: 'A one-off thank-you. No account needed.',
        url: 'https://buymeacoffee.com/ossger',
        enabled: true,
      },
    ],
  },

  notify: {
    /**
     * Formspree endpoint for "email me when this build ships" on a not-yet-
     * available download card (Windows, Intel macOS). Own form, separate
     * from Golden Bridges' inbox — different audience, different list.
     * Empty = the card falls back to a plain "Coming soon" badge, no form.
     */
    endpoint: '',
  },
};
