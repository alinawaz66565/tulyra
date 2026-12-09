// AdSense configuration. Paste your ad code into the matching slot strings.
// Set enabled:false to disable a placement. In production, empty slots are hidden.
export interface AdConfig {
  id: string;
  enabled: boolean;
  code: string; // paste ad HTML/JS here
}

export const ads: Record<string, AdConfig> = {
  leftSidebar: { id: 'ad-left-sidebar', enabled: false, code: '' },
  rightSidebar: { id: 'ad-right-sidebar', enabled: false, code: '' },
  topBanner: { id: 'ad-top-banner', enabled: false, code: '' },
  inContent: { id: 'ad-in-content', enabled: false, code: '' },
  toolTop: { id: 'ad-tool-top', enabled: false, code: '' },
  toolBottom: { id: 'ad-tool-bottom', enabled: false, code: '' },
};

export const isDev = import.meta.env.DEV;
