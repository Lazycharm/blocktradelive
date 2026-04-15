import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How quickly do orders start processing?", a: "Most orders begin processing within 0-15 minutes after placement. Some specialized services may take up to 1 hour to start. You can track progress in real-time from your dashboard." },
  { q: "What payment methods do you accept?", a: "We accept major credit/debit cards, PayPal, cryptocurrency (Bitcoin, USDT, ETH), and various local payment methods depending on your region." },
  { q: "Do you offer refills or guarantees?", a: "Yes! Many of our services come with 30-day, 90-day, or lifetime refill guarantees. Services with refill guarantees are clearly marked in our catalog." },
  { q: "Can I use the API to automate orders?", a: "Absolutely. We provide a full REST API with comprehensive documentation. You can automate order placement, check status, and manage your account programmatically." },
  { q: "What is a child panel?", a: "A child panel lets you create your own branded SMM panel powered by our infrastructure. You set your own prices and branding while we handle fulfillment." },
  { q: "Is it safe to use your services?", a: "We use only platform-compliant methods and prioritize account safety. Our services are designed to deliver natural-looking growth that aligns with each platform's guidelines." },
];

export default function FAQ() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Frequently asked questions
          </h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-6 bg-background">
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}