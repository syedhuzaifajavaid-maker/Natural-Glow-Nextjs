"use client";

import { useEffect, useRef } from "react";

import {
  trackTikTokPurchase,
  type TikTokPurchaseParams,
} from "@/lib/tiktok-pixel";

type TikTokPurchaseTrackerProps = TikTokPurchaseParams;

/**
 * Client component for thank-you / checkout success pages.
 * Fires CompletePayment once when mounted.
 *
 * @example
 * // app/thank-you/page.tsx
 * <TikTokPurchaseTracker value={1199} currency="PKR" orderId="ORD-12345" />
 */
export function TikTokPurchaseTracker({
  value,
  currency,
  orderId,
  contentId,
  contentName,
  quantity,
  price,
  eventId,
}: TikTokPurchaseTrackerProps) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackTikTokPurchase({
      value,
      currency,
      orderId,
      contentId,
      contentName,
      quantity,
      price,
      eventId,
    });
  }, [value, currency, orderId, contentId, contentName, quantity, price, eventId]);

  return null;
}
