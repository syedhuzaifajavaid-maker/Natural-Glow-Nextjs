"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const WHATSAPP_ORDER_URL =
  "https://wa.me/923224288947?text=Hi%20I%20want%20to%20order%20Natural%20Glow%20Skin%20Polish%20Rs%201199%20COD%20-%20Please%20send%20order%20form";

export default function CodForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/checkout/success");
  }

  return (
    <Card className="border-brand-blue/10 shadow-lg">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              required
              autoComplete="name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="03XX XXXXXXX"
              required
              autoComplete="tel"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              name="city"
              type="text"
              placeholder="Your city"
              required
              autoComplete="address-level2"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Complete Address</Label>
            <Input
              id="address"
              name="address"
              type="text"
              placeholder="House no., street, area"
              required
              autoComplete="street-address"
            />
          </div>

          <Button type="submit" size="lg" className="mt-2 w-full">
            Confirm Order COD
          </Button>

          <p className="text-center">
            <a
              href={WHATSAPP_ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:underline"
            >
              Chat on WhatsApp
            </a>
          </p>

          <p className="text-center text-sm text-gray-500">
            No advance. Pay on delivery. 2–3 days delivery.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
