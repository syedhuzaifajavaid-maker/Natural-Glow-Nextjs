interface TikTokTrackOptions {
  event_id?: string;
}

interface TikTokContentItem {
  content_id?: string;
  content_type?: string;
  content_name?: string;
  quantity?: number;
  price?: number;
}

interface TikTokTrackPayload {
  contents?: TikTokContentItem[];
  value?: number;
  currency?: string;
  order_id?: string;
  content_type?: string;
  content_id?: string;
  content_name?: string;
  quantity?: number;
  price?: number;
}

interface TikTokPixelQueue {
  (...args: unknown[]): void;
  track: (event: string, payload?: TikTokTrackPayload, options?: TikTokTrackOptions) => void;
  page: () => void;
  load: (pixelId: string, options?: Record<string, unknown>) => void;
  push: (args: unknown[]) => number;
}

declare global {
  interface Window {
    ttq?: TikTokPixelQueue;
    TiktokAnalyticsObject?: string;
  }
}

export {};
