export const TIKTOK_PIXEL_ID = "D8DK8MJC77UA33STLB4G";

export type TikTokPurchaseParams = {
  /** Order total amount */
  value: number;
  /** ISO 4217 currency code, e.g. PKR or USD */
  currency?: string;
  /** Unique order identifier */
  orderId: string;
  /** Product SKU or ID */
  contentId?: string;
  /** Product display name */
  contentName?: string;
  /** Items purchased */
  quantity?: number;
  /** Per-item price (defaults to value when quantity is 1) */
  price?: number;
  /** Optional deduplication ID for pixel + Events API */
  eventId?: string;
};

/**
 * Fires TikTok's standard purchase event (CompletePayment).
 * Call from a client component on checkout success / thank-you pages.
 *
 * @example
 * trackTikTokPurchase({
 *   value: 1199,
 *   currency: "PKR",
 *   orderId: "ORD-12345",
 *   contentName: "Natural Glow Skin Polish",
 * });
 */
export function trackTikTokPurchase(params: TikTokPurchaseParams): void {
  if (typeof window === "undefined") return;

  const ttq = window.ttq;
  if (!ttq) {
    console.warn("[TikTok Pixel] ttq is not loaded yet.");
    return;
  }

  const {
    value,
    currency = "PKR",
    orderId,
    contentId = "natural-glow-skin-polish",
    contentName = "Natural Glow Skin Polish",
    quantity = 1,
    price = value,
    eventId = `purchase_${orderId}_${Date.now()}`,
  } = params;

  ttq.track(
    "CompletePayment",
    {
      contents: [
        {
          content_id: contentId,
          content_type: "product",
          content_name: contentName,
          quantity,
          price,
        },
      ],
      value,
      currency,
      order_id: orderId,
      content_type: "product",
      content_id: contentId,
      content_name: contentName,
      quantity,
      price,
    },
    { event_id: eventId }
  );
}
