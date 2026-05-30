"use client";

import { useEffect, useRef } from "react";

export function TikTokCompletePayment() {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    if (typeof window !== "undefined" && window.ttq) {
      window.ttq.track("CompletePayment", { value: 0, currency: "PKR" });
    }
  }, []);

  return null;
}
