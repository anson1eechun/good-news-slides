import type { OpenSlideConfig } from '@open-slide/core';

// GitHub Pages serves this site under /good-news-slides/.
// Local dev stays at /; the deploy build sets OPEN_SLIDE_BASE.
const openSlideConfig: OpenSlideConfig = {
  base: process.env.OPEN_SLIDE_BASE ?? '/',
};

export default openSlideConfig;
