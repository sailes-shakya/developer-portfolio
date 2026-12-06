import { Suspense } from "react";
import QuoteWizard from "@/components/playful/QuoteWizard";
import { absoluteUrl } from "@/lib/seo";

export const metadata = {
  title: "Get a quote for your app",
  description:
    "Tell me about your iPhone or Android app in four quick steps and get a fixed price within a day. Free, no commitment.",
  alternates: { canonical: absoluteUrl("/quote") },
  openGraph: {
    title: "Get a quote for your app | Sailesh Shakya",
    description: "Four quick steps. A fixed price within a day.",
    url: absoluteUrl("/quote"),
    type: "website",
  },
};

export default function QuotePage() {
  return (
    <section className="mx-auto flex max-w-[760px] flex-col gap-6 px-5 pb-24 pt-8 md:px-10 md:pt-12">
      <div className="flex flex-col gap-2">
        <p className="m-0 font-hand text-[28px] text-muted-ink">free, takes 2 minutes</p>
        <h1 className="m-0 text-[44px] font-extrabold leading-none tracking-[-0.04em] md:text-[60px]">Get a quote</h1>
        <p className="m-0 mt-2 text-[18px] leading-normal text-body-ink">
          Answer a few questions about your app. I&apos;ll reply within a day with questions or a fixed price.
        </p>
      </div>
      <Suspense fallback={null}>
        <QuoteWizard />
      </Suspense>
    </section>
  );
}
