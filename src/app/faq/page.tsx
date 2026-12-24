import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { siteFaqs } from "@/content/faqs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Paving FAQ for Beaumont, TX | Beaumont Paving",
  description:
    "Direct answers on commercial asphalt cost, overlay vs replacement, pavement thickness, sealcoating, ADA striping, Beaumont clay, and Golden Triangle service areas.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(siteFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs"><Link href="/">Home</Link> / FAQ</p>
          <h1>Questions Beaumont property managers actually ask</h1>
          <p>
            Straight answers on cost, overlay versus replacement, clay, sealcoating, accessible striping, and
            how a commercial quote request works in the Golden Triangle.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <FaqList items={siteFaqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
