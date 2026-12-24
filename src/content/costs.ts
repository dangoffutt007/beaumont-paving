export const costRows = [
  {
    method: "Sealcoating",
    range: "$0.18–$0.40 per sq ft",
    bestFor: "Sound asphalt that is oxidizing, after cracks and potholes are repaired",
    notes: "Usually includes cleaning and one or two coats. Crack sealing and restriping are often separate line items.",
  },
  {
    method: "Crack sealing",
    range: "$0.50–$1.75 per linear ft",
    bestFor: "Open cracks on otherwise sound pavement",
    notes: "Priced by the linear foot or as an allowance. It is not a repair for alligator cracking.",
  },
  {
    method: "Asphalt overlay",
    range: "$1.75–$3.50 per sq ft",
    bestFor: "Worn surface over a base that is still stable",
    notes: "Often about 1.5 to 2 inches. Raising the grade can reduce curb reveal.",
  },
  {
    method: "Mill-and-overlay",
    range: "$2.25–$4.25 per sq ft",
    bestFor: "Curbed commercial lots where finished grade must stay close to existing",
    notes: "Milling, haul-off, tack, and the new lift should all be in the price.",
  },
  {
    method: "Full-depth replacement",
    range: "$4.00–$8.50 per sq ft",
    bestFor: "Failed base, widespread alligator cracking, or a lot that must carry heavier loads",
    notes: "Includes removal and a rebuilt section. Unsuitable clay, thick base, and haul-off move the number up.",
  },
  {
    method: "Heavy-duty truck pavement",
    range: "$6.00–$12.00+ per sq ft",
    bestFor: "Truck courts, yards, and 18-wheeler routes",
    notes: "Thicker asphalt, stronger base, and sometimes concrete at docks or tight turns.",
  },
] as const;

export const thicknessRows = [
  {
    use: "Light commercial parking",
    asphalt: "About 2–3 inches",
    base: "Often about 6–8 inches of compacted base, adjusted to soil",
    traffic: "Cars, pickups, and occasional delivery vans",
  },
  {
    use: "Commercial drive aisles",
    asphalt: "Often thicker than stall rows",
    base: "Same prepared base, with weak spots repaired",
    traffic: "Turning cars plus regular box-truck deliveries",
  },
  {
    use: "Heavy truck or 18-wheeler court",
    asphalt: "Often 4 inches or more, in lifts",
    base: "Thicker compacted or stabilized base",
    traffic: "Loaded tractor-trailers, tankers, and frequent heavy axles",
  },
  {
    use: "Docks, dumpsters, tight turns",
    asphalt: "Asphalt or concrete, by design",
    base: "Strong support; concrete is common where tires shove",
    traffic: "Stopped and turning heavy vehicles",
  },
] as const;

export const costFaqs = [
  {
    question: "Are these Beaumont paving prices a quote?",
    answer:
      "No. The ranges are typical Southeast Texas planning estimates for commercial work. A firm price requires a site visit, measured square footage, and a defined scope.",
  },
  {
    question: "What makes a Beaumont lot cost more than the low end of a range?",
    answer:
      "Soft clay, poor drainage, thick demolition, night or phased work, heavy truck design, and haul-off all raise cost. A small lot can also cost more per square foot than a large open lot because mobilization is spread over fewer square feet.",
  },
  {
    question: "Should I compare bids by price per square foot alone?",
    answer:
      "No. Compare thickness, base repair, milling, drainage, striping, and what happens if unsuitable soil is found. A lower unit price with a thinner section is not the same job.",
  },
];
