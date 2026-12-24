import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { costFaqs, costRows, thicknessRows } from "@/content/costs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Beaumont Commercial Asphalt Paving Cost Guide | Beaumont Paving",
  description:
    "Beaumont commercial asphalt paving cost guide: typical Southeast Texas price ranges, overlay vs replacement, thickness for car lots and truck courts, drainage, and timelines.",
  path: "/cost-guide",
});

export default function CostGuidePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(costFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cost guide", path: "/cost-guide" },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs"><Link href="/">Home</Link> / Cost guide</p>
          <h1>What a Beaumont commercial lot often costs to fix</h1>
          <p>
            Planning ranges for commercial lots in Beaumont and the Golden Triangle. Clay, drainage, truck traffic,
            and phasing move a job inside these ranges. They are not quotes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="note">
            Use these ranges to compare methods and to prepare a budget. A firm price needs measured square footage,
            a look at the base, and a written scope. Truck traffic, clay, drainage, and phasing move a job within or above a range.
          </div>
          <h2>Typical cost ranges</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Typical Southeast Texas range</th>
                  <th>Best for</th>
                  <th>What changes the price</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row) => (
                  <tr key={row.method}>
                    <td>{row.method}</td>
                    <td>{row.range}</td>
                    <td>{row.bestFor}</td>
                    <td>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-concrete">
        <div className="wrap">
          <h2>Overlay vs. full-depth replacement</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Overlay or mill-and-overlay</th>
                  <th>Full-depth replacement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>When it fits</td>
                  <td>Surface is worn, base is stable, and drainage can be kept or corrected with milling</td>
                  <td>Alligator cracking, pumping, ruts, or a base contaminated with clay</td>
                </tr>
                <tr>
                  <td>What you buy</td>
                  <td>A new wearing surface, usually about 1.5–2 inches</td>
                  <td>A rebuilt asphalt section and usually new or repaired base</td>
                </tr>
                <tr>
                  <td>Grade</td>
                  <td>Overlay raises grade. Mill-and-overlay holds grade closer to curbs and doors</td>
                  <td>Grades and slopes can be reset, including accessible stalls</td>
                </tr>
                <tr>
                  <td>Planning range</td>
                  <td>About $1.75–$4.25 per sq ft, depending on milling</td>
                  <td>About $4.00–$8.50 per sq ft for light commercial replacement</td>
                </tr>
                <tr>
                  <td>Risk of a cheap choice</td>
                  <td>Overlaying a failed base often cracks through in a short time</td>
                  <td>Higher first cost, lower chance of paying twice</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <h2>Thickness: light commercial vs. truck lots</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Use</th>
                    <th>Asphalt</th>
                    <th>Base</th>
                    <th>Traffic</th>
                  </tr>
                </thead>
                <tbody>
                  {thicknessRows.map((row) => (
                    <tr key={row.use}>
                      <td>{row.use}</td>
                      <td>{row.asphalt}</td>
                      <td>{row.base}</td>
                      <td>{row.traffic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="diagram">
            <h3>Pavement section</h3>
            <svg viewBox="0 0 360 240" role="img" aria-label="Diagram of asphalt surface, base, and clay subgrade">
              <rect x="20" y="20" width="320" height="36" fill="#2a3136" />
              <text x="32" y="43" fill="#E5A00D" fontSize="14">Asphalt surface and binder</text>
              <rect x="20" y="56" width="320" height="54" fill="#8d8474" />
              <text x="32" y="88" fill="#14171A" fontSize="14">Compacted base</text>
              <rect x="20" y="110" width="320" height="70" fill="#c4b49a" />
              <text x="32" y="150" fill="#14171A" fontSize="14">Subgrade: Beaumont clay</text>
              <path d="M40 190 H320" stroke="#1d4e89" strokeWidth="3" />
              <text x="40" y="214" fill="#14171A" fontSize="13">Water must leave the section, not sit in the clay</text>
            </svg>
            <p className="muted">A thicker surface cannot make up for a wet, uncompacted base.</p>
          </div>
        </div>
      </section>

      <section className="section section-concrete">
        <div className="wrap prose">
          <h2>Drainage and base preparation</h2>
          <p>
            On flat Golden Triangle sites, drainage is a cost item, not a footnote. Budget for cleaning or resetting inlets,
            correcting low spots, and undercutting soft clay. An overlay that copies a ponding grade keeps the pond.
            Base preparation includes removal of failed material, compaction, and proof-rolling. If the estimate is silent
            on unsuitable soil, ask how that condition will be priced before work starts.
          </p>
          <h2>Typical timelines</h2>
          <ul>
            <li>Site visit and estimate: often a few days after the request, depending on access.</li>
            <li>Localized repair: often one day, with traffic returning after the patch cools.</li>
            <li>Overlay or mill-and-overlay: often one to several days, plus striping, longer if phased.</li>
            <li>Full-depth replacement: longer, because demolition, base, and paving are separate steps.</li>
            <li>Sealcoating: application plus a cure that is often about a day and longer in humid weather.</li>
          </ul>
          <p>
            Gulf Coast rain can pause milling, paving, and sealing. A schedule that assumes every day is dry is not realistic
            from late spring through hurricane season.
          </p>
          <h2>How to use this guide</h2>
          <p>
            Measure or estimate square footage, note the heaviest vehicle, and photograph ponding and failed areas.
            Then <Link href="/get-a-quote">request a quote</Link> or read the <Link href="/faq">commercial paving FAQ</Link>.
            Compare bids on scope, not on the lowest unit price alone.
          </p>
          <h2>Cost FAQ</h2>
          <FaqList items={costFaqs} />
        </div>
      </section>
      <CtaBand title="Turn a planning range into a site estimate" />
    </>
  );
}
