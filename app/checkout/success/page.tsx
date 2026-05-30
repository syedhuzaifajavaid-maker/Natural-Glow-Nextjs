import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { TikTokCompletePayment } from "@/components/tiktok-complete-payment";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-brand-light-blue">
      <TikTokCompletePayment />

      <header className="border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center px-4 py-3 sm:px-6">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Natural Glow — Unlock Your Natural Radiance"
              width={180}
              height={80}
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center sm:px-6">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>

        <h1 className="font-playfair text-3xl font-bold text-brand-blue sm:text-4xl">
          Order Confirmed!
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for ordering Natural Glow Skin Polish. We&apos;ll call you
          shortly to confirm your Cash on Delivery order.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Delivery in 2–3 days. Pay Rs. 1,199 on delivery — no advance needed.
        </p>

        <Button asChild size="lg" className="mt-8">
          <Link href="/">Back to Home</Link>
        </Button>
      </main>
    </div>
  );
}
