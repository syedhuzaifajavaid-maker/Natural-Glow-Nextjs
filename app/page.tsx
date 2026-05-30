import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Droplets,
  Sun,
  Shield,
  ShoppingCart,
  CheckCircle2,
  Leaf,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const steps = [
  {
    number: 1,
    title: "Peeling Cream",
    subtitle: "20 Vol 6%",
    description: "Gently exfoliates dead skin cells for a fresh, renewed surface.",
    icon: Droplets,
  },
  {
    number: 2,
    title: "Brighter Powder",
    subtitle: "Illuminating blend",
    description: "Brightens and evens tone for a radiant, luminous complexion.",
    icon: Sun,
  },
  {
    number: 3,
    title: "Soothing Lotion",
    subtitle: "Calming finish",
    description: "Nourishes and soothes skin after treatment for lasting comfort.",
    icon: Leaf,
  },
];

const ingredients = [
  {
    name: "Vitamin C",
    description: "Powerful antioxidant that brightens and protects against dullness.",
    icon: Sparkles,
  },
  {
    name: "Vitamin E",
    description: "Deeply nourishes and supports skin repair for a healthy glow.",
    icon: Shield,
  },
  {
    name: "Glutathione",
    description: "Master antioxidant that helps lighten and even skin tone naturally.",
    icon: CheckCircle2,
  },
];

const productBullets = [
  "Complete 3-step skin polish system",
  "20 Vol 6% professional-grade formula",
  "FREE serum included inside every box",
  "Instant glow & shine from first use",
  "Improved formula for all skin types",
  "Skin lightening complex for effective results",
];

const WHATSAPP_ORDER_URL =
  "https://wa.me/923224288947?text=Hi%20I%20want%20to%20order%20Natural%20Glow%20Skin%20Polish%20Rs%201199%20COD%20-%20Please%20send%20order%20form";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* 1. Navbar */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white shadow-md"
            style={{ background: "linear-gradient(135deg, #D4AF37 0%, #b8962e 100%)" }}
            aria-hidden
          >
            NG
          </div>
          <div className="min-w-0">
            <p className="truncate font-playfair text-xl font-bold text-brand-blue sm:text-2xl">
              Natural Glow
            </p>
            <p className="truncate text-xs text-gray-500 sm:text-sm">
              Unlock Your Natural Radiance
            </p>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="bg-brand-light-blue px-4 py-10 sm:px-6 sm:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-lg ring-1 ring-brand-blue/10">
                <Image
                  src="/skin-polish.jpg"
                  alt="Natural Glow Skin Polish product box"
                  width={600}
                  height={600}
                  priority
                  className="h-auto w-full rounded-lg object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 text-left">
              <Badge
                variant="destructive"
                className="px-4 py-1.5 text-xs font-bold uppercase tracking-wide sm:text-sm"
              >
                FREE SERUM INSIDE
              </Badge>

              <h1 className="font-playfair text-4xl font-bold leading-tight text-brand-blue sm:text-5xl">
                Instant Glow &amp; Shine
              </h1>

              <p className="text-gray-600">
                Professional 3-step skin polish with improved formula. Unlock
                your natural radiance today.
              </p>

              <p className="font-playfair text-3xl font-bold text-brand-gold sm:text-4xl">
                Rs. 1,199
              </p>

              <a
                href="https://wa.me/923224288947?text=Hi%20I%20want%20to%20order%20Natural%20Glow%20Skin%20Polish%20Rs%201199%20COD%20-%20Please%20send%20order%20form"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full md:w-auto"
              >
                <Button
                  type="button"
                  className="pointer-events-none w-full bg-blue-600 px-8 py-6 text-lg text-white hover:bg-blue-700"
                >
                  ORDER NOW - Cash on Delivery
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* 3. 3-Step */}
        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16" id="steps">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <h2 className="font-playfair text-3xl font-bold text-brand-blue sm:text-4xl">
                3-Step Skin Polish System
              </h2>
              <p className="mt-2 text-gray-600">
                Follow the simple routine for professional results at home
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step) => (
                <Card
                  key={step.number}
                  className="border-brand-light-blue bg-brand-light-blue/50 transition-shadow hover:shadow-md"
                >
                  <CardHeader>
                    <span
                      className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full font-playfair text-xl font-bold text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, #D4AF37 0%, #b8962e 100%)",
                      }}
                    >
                      {step.number}
                    </span>
                    <CardTitle className="text-brand-blue">{step.title}</CardTitle>
                    <CardDescription className="font-medium text-brand-gold">
                      {step.subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <step.icon className="mb-3 h-8 w-8 text-brand-blue" />
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Ingredients */}
        <section className="bg-brand-light-blue px-4 py-12 sm:px-6 sm:py-16" id="ingredients">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <h2 className="font-playfair text-3xl font-bold text-brand-blue sm:text-4xl">
                Key Ingredients
              </h2>
              <p className="mt-2 text-gray-600">
                Powerful actives from the product box for visible results
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {ingredients.map((item) => (
                <Card key={item.name} className="bg-white text-center">
                  <CardHeader className="items-center">
                    <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-brand-light-blue">
                      <item.icon className="h-7 w-7 text-brand-blue" />
                    </div>
                    <CardTitle className="text-brand-blue">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Product Details */}
        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16" id="product">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-brand-light-blue p-6 shadow-inner">
              <Image
                src="/skin-polish.jpg"
                alt="Natural Glow Skin Polish box — product details"
                width={700}
                height={700}
                className="h-auto w-full rounded-xl object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h2 className="font-playfair text-3xl font-bold text-brand-blue sm:text-4xl">
                Natural Glow Skin Polish
              </h2>
              <p className="mt-2 text-gray-600">
                Complete professional kit with improved formula
              </p>

              <ul className="mt-6 space-y-3">
                {productBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-playfair text-3xl font-bold text-brand-gold">
                Rs. 1,199
              </p>

              <Button
                asChild
                size="lg"
                className="mt-4 w-full sm:w-auto"
              >
                <Link href="#order">
                  <ShoppingCart />
                  Add to Cart
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 6. COD Form */}
        <section className="bg-brand-light-blue px-4 py-12 sm:px-6 sm:py-16" id="order">
          <div className="mx-auto max-w-lg">
            <div className="mb-8 text-center">
              <h2 className="font-playfair text-3xl font-bold text-brand-blue sm:text-4xl">
                Order with Cash on Delivery
              </h2>
              <p className="mt-2 text-gray-600">
                Fill in your details and we&apos;ll deliver to your doorstep
              </p>
            </div>

            <Card className="border-brand-blue/10 shadow-lg">
              <CardContent className="pt-6">
                <form action="#" method="post" className="space-y-4">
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
                      <WhatsAppIcon className="h-5 w-5" />
                      Chat on WhatsApp
                    </a>
                  </p>

                  <p className="text-center text-sm text-gray-500">
                    No advance. Pay on delivery. 2–3 days delivery.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-brand-blue px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #D4AF37 0%, #b8962e 100%)" }}
            >
              NG
            </div>
            <span className="font-playfair text-2xl font-bold">Natural Glow</span>
          </div>
          <p className="text-sm text-blue-100">
            Unlock Your Natural Radiance
          </p>
          <p className="mt-4 text-xs text-blue-200">
            © {new Date().getFullYear()} Natural Glow Skin Polish. All rights
            reserved.
          </p>
        </div>
      </footer>

      <a
        href={WHATSAPP_ORDER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
