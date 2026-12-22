export type AreaFaq = { question: string; answer: string };

export type AreaPage = {
  slug: string;
  city: string;
  title: string;
  description: string;
  summary: string;
  hero: string;
  sections: { heading: string; paragraphs: string[] }[];
  corridors: string[];
  landmarks: string[];
  faqs: AreaFaq[];
};

export const areas: AreaPage[] = [
  {
    slug: "beaumont-tx",
    city: "Beaumont",
    title: "Commercial Asphalt Paving in Beaumont, TX | Beaumont Paving",
    description:
      "Commercial asphalt paving, parking lot resurfacing, sealcoating, and repair in Beaumont, TX. Serving downtown, the west side, and corridors along I-10, US-69, and US-96.",
    summary:
      "Commercial paving quotes for Beaumont offices, retail, medical, multifamily, churches, and industrial support sites.",
    hero: "Beaumont commercial lots sit on expansive clay, take Gulf storms, and serve a city built around refining, shipping, and regional retail. Pavement here has to be specified for those conditions.",
    sections: [
      {
        heading: "Commercial paving across Beaumont",
        paragraphs: [
          "Beaumont is the largest city in the Golden Triangle and the usual hub for commercial paving work in Jefferson County. Property types range from downtown offices and civic buildings to west-side retail, medical campuses, apartment communities, churches, schools, and contractor yards that support the plants and the port. Each of those sites needs a different pavement section. A clinic lot on a tight urban parcel is not the same job as a truck court off a highway frontage.",
          "Beaumont Paving takes quote requests for commercial asphalt paving, parking lot resurfacing, repair and patching, sealcoating and crack sealing, striping and accessible layout, and heavy-duty paving. The request is used to connect the property with a Southeast Texas crew that can inspect the site. This site does not publish a street address, license number, or customer reviews. The useful next step is a measured estimate.",
        ],
      },
      {
        heading: "Corridors, highways, and the lots that serve them",
        paragraphs: [
          "Interstate 10 crosses Beaumont east to west and carries regional traffic past commercial nodes, hotels, and service businesses. US-69 and US-96, including the Eastex Freeway, run north toward Lumberton and south toward Port Arthur. US-90 and local arterials such as College Street, Calder Avenue, Phelan Boulevard, Dowlen Road, and Washington Boulevard carry the daily trips that wear parking lot aisles. Lots that open onto these roads see more turning traffic, more delivery trucks, and more edge damage at the driveway throat.",
          "West Beaumont retail and restaurant sites along Dowlen and Phelan often need phased resurfacing so stores can stay open. Older commercial strips closer to downtown and along College Street more often need repair, drainage correction, and restriping, because the pavement has been patched for years. Medical and office sites need accessible stalls and a smooth route to the entrance kept in service during the work.",
          "Industrial and port-related properties near the Neches River and the Port of Beaumont see heavier trucks than a typical retail lot. Those sites should be quoted as heavy-duty or mixed-use pavement, with the truck route identified from the gate to the dock or laydown area.",
        ],
      },
      {
        heading: "Local landmarks and site context",
        paragraphs: [
          "Estimators and property managers use local landmarks to describe a site: downtown Beaumont, the Jefferson County courthouse area, Lamar University, the Beaumont commercial districts along Calder and College, Parkdale Mall and the surrounding retail, and the west-side growth along Dowlen Road. Spindletop and the industrial east and south sides of the city are a different paving context, with more truck traffic and more yard work than storefront parking.",
          "None of those names implies a project at that landmark. They are location references so a quote request can be understood quickly. If the property is near a highway interchange, say which road the driveway uses. Driveway condition and city or state access rules can affect how the apron is rebuilt.",
        ],
      },
      {
        heading: "Soil, drainage, and storm season",
        paragraphs: [
          "Beaumont clay swells and shrinks. After a wet spring or a tropical system, lots show new cracks, settled patches, and ponding where the grade was already flat. A paving plan for a Beaumont property should include drainage: where water goes, whether inlets are clear, and whether an overlay would make ponding worse by following a failed grade.",
          "Hurricane season is a practical scheduling constraint. Base work and paving need dry weather. After a major storm, repair washouts and pumping areas before the next heavy rain cycle. Sealcoating and striping also need a dry cure window.",
          "If you manage a Beaumont property, include the approximate square footage, the type of traffic, and whether tenants must keep parking during the work. Those three facts change the price more than a generic per-square-foot number.",
        ],
      },
    ],
    corridors: [
      "Interstate 10",
      "US-69 / US-96 / Eastex Freeway",
      "US-90",
      "College Street",
      "Calder Avenue",
      "Phelan Boulevard",
      "Dowlen Road",
      "Washington Boulevard",
    ],
    landmarks: [
      "Downtown Beaumont",
      "Lamar University area",
      "Parkdale Mall retail district",
      "Calder Avenue and College Street corridors",
      "Port of Beaumont industrial area",
      "West Beaumont along Dowlen Road",
    ],
    faqs: [
      {
        question: "Do you provide commercial paving quotes in Beaumont, TX?",
        answer:
          "Yes. Beaumont Paving takes commercial quote requests for paving, resurfacing, repair, sealcoating, striping, and heavy-duty work in Beaumont and connects the property with a Southeast Texas paving crew.",
      },
      {
        question: "Which Beaumont areas are covered?",
        answer:
          "Quote requests are accepted for commercial properties across Beaumont, including downtown, the west side, medical and retail corridors, and industrial support sites. Nearby Golden Triangle cities are covered on their own service-area pages.",
      },
    ],
  },
  {
    slug: "port-arthur-tx",
    city: "Port Arthur",
    title: "Commercial Asphalt Paving in Port Arthur, TX | Beaumont Paving",
    description:
      "Commercial and industrial asphalt paving in Port Arthur, TX. Parking lots, truck courts, sealcoating, and repair for sites along Highway 73, US-69, and the port corridors.",
    summary:
      "Commercial and industrial paving quotes for Port Arthur properties, including plant-support lots and highway commercial sites.",
    hero: "Port Arthur pavement works in an industrial and coastal setting. Refinery and port traffic, low ground, and heavy rain put more load and more water on commercial lots than a typical inland retail site.",
    sections: [
      {
        heading: "Commercial paving in Port Arthur",
        paragraphs: [
          "Port Arthur is a Jefferson County city on the coast, tied to refining, shipping, and the commercial services that support those industries. Parking lots here include retail and restaurants, medical and civic sites, churches, apartments, contractor yards, and industrial support parking. A quote for Port Arthur should say whether the surface is a customer lot or a truck court. The pavement section changes with that answer.",
          "Beaumont Paving serves Port Arthur as part of the Golden Triangle service area. Requests cover new commercial paving, resurfacing, repair, sealcoating, striping and accessible layout, and heavy-duty paving. The property is matched with a crew that works in Southeast Texas. No street address or license claim is published on this site.",
        ],
      },
      {
        heading: "Highways and commercial corridors",
        paragraphs: [
          "Highway 73 is a primary Port Arthur corridor, linking the city with the rest of the Golden Triangle and carrying commercial and industrial traffic. US-69, US-96, and US-287 approach from the north through the Nederland and Beaumont side. Local routes such as Memorial Boulevard, Gulfway Drive, and Twin City Highway connections bring customers and trucks to commercial sites. Driveways on these roads take repeated turning loads, and the apron often fails before the stall rows do.",
          "Sites closer to the port, the ship channel, and the industrial plants see tanker, vacuum-truck, and tractor-trailer traffic. Those yards need heavy-duty design, stronger edges at gates, and a drainage plan that still works after a coastal storm. Retail lots along the commercial corridors more often need resurfacing, sealcoating, and restriping, with phasing so businesses can stay open.",
        ],
      },
      {
        heading: "Landmarks and coastal site conditions",
        paragraphs: [
          "Location references in Port Arthur include downtown and the civic core, Memorial Boulevard commercial areas, the Pleasure Island side of the city, and the industrial corridors associated with the port and the refineries. Sabine Pass is a separate coastal community to the south; if a property is outside Port Arthur city limits, name the community on the quote request so the crew can confirm travel and access.",
          "Low elevation and storm surge risk do not change the basic paving rules, but they do change drainage and recovery. After heavy rain or a tropical system, inspect for washed edges, clogged inlets, and base pumping before spending the budget on sealcoat. A cosmetic coat on a saturated base will not hold.",
          "Salt air is harder on metal signs, wheel stops, and some fixtures than on the asphalt itself. When a lot is restriped, check that accessible signs are still readable and firmly mounted. Faded accessible markings on a coastal commercial lot should be restored with the rest of the layout.",
        ],
      },
      {
        heading: "What to include in a Port Arthur quote request",
        paragraphs: [
          "Name the property type, the nearest major road, the approximate square footage, and the heaviest vehicle that uses the pavement. Say whether the lot ponds after rain. If the site is inside a plant or behind a security gate, say so, because access and escort rules affect the schedule.",
          "Port Arthur jobs are often mixed: a light-duty employee lot beside a heavy-duty truck route. Those areas should be priced as separate sections. Using one thin asphalt thickness for both is a common reason industrial pavement fails early.",
        ],
      },
    ],
    corridors: [
      "Highway 73",
      "US-69 / US-96 / US-287",
      "Memorial Boulevard",
      "Gulfway Drive",
      "Twin City Highway connections",
    ],
    landmarks: [
      "Downtown Port Arthur",
      "Memorial Boulevard commercial corridor",
      "Pleasure Island area",
      "Port and ship-channel industrial areas",
      "Refinery support corridors",
    ],
    faqs: [
      {
        question: "Do you pave commercial lots in Port Arthur?",
        answer:
          "Yes. Port Arthur is in the Golden Triangle service area for commercial paving, resurfacing, repair, sealcoating, striping, and heavy-duty truck pavement.",
      },
      {
        question: "Can industrial truck courts in Port Arthur be quoted separately from car parking?",
        answer:
          "Yes. Truck courts and employee or customer lots should be described separately so the estimate can use the right thickness and base for each area.",
      },
    ],
  },
  {
    slug: "nederland-tx",
    city: "Nederland",
    title: "Commercial Asphalt Paving in Nederland, TX | Beaumont Paving",
    description:
      "Commercial asphalt paving and parking lot resurfacing in Nederland, TX. Sealcoating, repair, and striping for lots along Twin City Highway, US-69, and US-96.",
    summary:
      "Commercial paving quotes for Nederland retail, offices, churches, schools, and service businesses between Beaumont and Port Arthur.",
    hero: "Nederland sits between Beaumont and Port Arthur, with commercial lots that serve local customers and regional traffic on Twin City Highway and the US-69 / US-96 corridor. Those lots need the same Gulf Coast base and drainage care as the larger cities.",
    sections: [
      {
        heading: "Commercial paving in Nederland",
        paragraphs: [
          "Nederland is a Mid County city in Jefferson County. Its commercial properties are often smaller than Beaumont retail centers, but they face the same clay soils, flat drainage, and summer heat. Typical requests come from retail strips, restaurants, medical and dental offices, churches, schools, banks, and service businesses. Many lots are older asphalt that has been patched and now needs a clear decision: repair, overlay, or replacement.",
          "Beaumont Paving accepts Nederland quote requests for commercial paving, parking lot resurfacing, asphalt repair, sealcoating and crack sealing, striping and ADA layout, and heavier paving where a business receives truck deliveries. The request connects the owner or manager with a Southeast Texas crew for a site estimate.",
        ],
      },
      {
        heading: "Roads that shape Nederland lots",
        paragraphs: [
          "Twin City Highway, Highway 347, is the main local commercial spine, running through Nederland and connecting toward Port Arthur and the Mid County cities. US-69, US-96, and US-287 run along the edge of the city and carry regional traffic. Boston Avenue, Nederland Avenue, and other local streets serve neighborhood commercial sites. Lots with driveways on Twin City Highway see higher speeds at the entrance and more wear at the curb cut.",
          "Jack Brooks Regional Airport is nearby, between Nederland and Port Arthur. Commercial and industrial properties in that direction may see more service-vehicle traffic than a neighborhood retail lot. If the pavement is used by box trucks or equipment trailers, say so on the quote request.",
          "Groves is adjacent to Nederland. A property on the city line should name the city and the nearest major road. Groves commercial sites are in the broader service area even though this page is written for Nederland.",
        ],
      },
      {
        heading: "Local references and common lot problems",
        paragraphs: [
          "People describing a Nederland site often use Twin City Highway, the central commercial district, neighborhood corridors off Boston Avenue or Nederland Avenue, and the direction toward Port Neches or Groves. Those references help locate the job. They are not a list of completed projects.",
          "Common problems on Mid County lots are standing water after ordinary thunderstorms, cracks that reopen every year, faded striping, and broken asphalt at dumpster pads. Because many Nederland lots are modest in size, a full replacement is sometimes close in cost to repeated patching. An inspection should compare those options instead of defaulting to another overlay.",
          "Accessible parking matters on medical, church, and retail sites even when the stall count is small. A small lot still needs the correct accessible stall, access aisle, sign, and route to the door. Restriping after sealcoating is the usual time to correct a layout that no longer matches the entrance.",
        ],
      },
      {
        heading: "Planning the work around a small commercial site",
        paragraphs: [
          "A single-tenant lot may be able to close for a short paving or sealcoat window. A multi-tenant strip usually cannot. Phasing, weekend work, and a temporary accessible stall should be part of the plan. Tell the estimator when the business is busiest.",
          "Include square footage or stall count, photos of problem areas if you have them, and whether the lot is asphalt, concrete, or a mix. Mixed lots need joint details where the materials meet, because those joints are where water enters.",
        ],
      },
    ],
    corridors: [
      "Twin City Highway / Highway 347",
      "US-69 / US-96 / US-287",
      "Boston Avenue",
      "Nederland Avenue",
    ],
    landmarks: [
      "Twin City Highway commercial district",
      "Central Nederland",
      "Mid County connections toward Port Neches and Groves",
      "Jack Brooks Regional Airport area",
    ],
    faqs: [
      {
        question: "Is Nederland in the Beaumont Paving service area?",
        answer:
          "Yes. Nederland commercial properties can request quotes for paving, resurfacing, repair, sealcoating, striping, and related asphalt work.",
      },
      {
        question: "Do you also serve Groves and Port Neches?",
        answer:
          "Groves is listed in the Golden Triangle service area. For a property in Groves, Port Neches, or another nearby community, choose the closest city on the quote form or select Other Golden Triangle and name the community in the project details.",
      },
    ],
  },
  {
    slug: "orange-tx",
    city: "Orange",
    title: "Commercial Asphalt Paving in Orange, TX | Beaumont Paving",
    description:
      "Commercial asphalt paving in Orange, TX. Parking lot resurfacing, repair, sealcoating, and heavy-duty paving for sites along I-10, Highway 87, and the Sabine River corridor.",
    summary:
      "Commercial paving quotes for Orange retail, offices, industrial support sites, and properties along the I-10 corridor.",
    hero: "Orange commercial properties sit at the east end of the Golden Triangle, on the Sabine River, with I-10 carrying regional and interstate traffic through the city. Lots and yards here see highway commerce, industrial support traffic, and heavy rain.",
    sections: [
      {
        heading: "Commercial paving in Orange",
        paragraphs: [
          "Orange is the Orange County seat and the eastern city in the Golden Triangle service area. Commercial paving requests come from retail and restaurants, offices, medical sites, churches, apartments, hotels near the interstate, and yards that support marine, industrial, and contractor work. The Sabine River and the nearby state line shape the local economy, and they also shape drainage. Low sites near the river need a paving plan that does not trap water.",
          "Beaumont Paving accepts Orange quote requests for commercial asphalt paving, resurfacing, repair, sealcoating, striping and accessible layout, and heavy-duty paving. The request is used to arrange an estimate with a Southeast Texas crew. Travel from the Beaumont side is ordinary for this market; the quote should still be based on a site visit, not on a Beaumont price copied without looking at the lot.",
        ],
      },
      {
        heading: "I-10, Highway 87, and local commercial streets",
        paragraphs: [
          "Interstate 10 is the main east-west route through Orange, connecting Beaumont to Louisiana. Hotels, fuel, restaurants, and service businesses near the interchanges see highway traffic and frequent truck stops or deliveries. Highway 87, including routes through the city, carries local and regional trips. MacArthur Drive, 16th Street, and other commercial streets serve downtown and neighborhood business districts. Driveway aprons on these routes fail from turning trucks and from water that sits at the gutter line.",
          "Industrial and marine-support properties may need heavy-duty paving rather than a retail overlay. If forklifts, boat trailers, or loaded trucks use the yard, the estimate should use a thicker section and a stronger base. Employee parking beside that yard can remain a lighter section if the two areas are separated in the scope.",
        ],
      },
      {
        heading: "Landmarks and river-city conditions",
        paragraphs: [
          "Useful location references include downtown Orange, the I-10 commercial exits, MacArthur Drive, the riverfront and port-related areas, and the commercial strips that serve Orange County. A property manager can name the nearest of these so the crew can find the site. The names are geographic references only.",
          "Orange shares the regional clay and rainfall pattern, with the added issue of river flooding on some low properties. After high water, pavement can lose base support even if the surface looked acceptable before the flood. Inspect for settlement, silt in the drains, and undermined edges before resurfacing. Do not sealcoat a lot that is still holding flood sediment and moisture in the base.",
          "Storm debris and clogged inlets are routine maintenance after heavy weather. Clear them before the next rain. A paving project is a good time to correct a low spot that has ponded for years, rather than overlaying the same birdbath.",
        ],
      },
      {
        heading: "Requesting an Orange estimate",
        paragraphs: [
          "Include the city, the nearest highway or major street, square footage, and whether the work is a customer lot, a hotel lot, or an industrial yard. Note any gate, after-hours access, or tenant constraint. If the property is outside Orange, such as in Bridge City or Pinehurst, name that community in the project details so the service area can be confirmed.",
          "Orange owners comparing bids should ask each crew to state asphalt thickness, base repairs, drainage work, striping, and phasing. A low number that omits those items is not comparable to a complete commercial scope.",
        ],
      },
    ],
    corridors: [
      "Interstate 10",
      "Highway 87",
      "MacArthur Drive",
      "16th Street",
    ],
    landmarks: [
      "Downtown Orange",
      "I-10 commercial exits",
      "MacArthur Drive corridor",
      "Sabine River and port-related areas",
      "Orange County commercial strips",
    ],
    faqs: [
      {
        question: "Do you serve commercial properties in Orange, TX?",
        answer:
          "Yes. Orange is one of the dedicated Golden Triangle service areas for commercial paving, resurfacing, repair, sealcoating, striping, and heavy-duty work.",
      },
      {
        question: "Should a flooded Orange lot be resurfaced right away?",
        answer:
          "Not until the base has been inspected. Floodwater can weaken the support under the asphalt. Repair settlement and drainage first, then choose overlay or replacement.",
      },
    ],
  },
  {
    slug: "lumberton-tx",
    city: "Lumberton",
    title: "Commercial Asphalt Paving in Lumberton, TX | Beaumont Paving",
    description:
      "Commercial asphalt paving in Lumberton, TX. Parking lot paving, resurfacing, sealcoating, and repair for Hardin County properties along US-96 and local commercial roads.",
    summary:
      "Commercial paving quotes for Lumberton retail, offices, churches, schools, and growing commercial sites north of Beaumont.",
    hero: "Lumberton is the Hardin County commercial community north of Beaumont on US-96. Growing retail, schools, churches, and service businesses need parking lots built for local clay, heavy rain, and daily highway traffic.",
    sections: [
      {
        heading: "Commercial paving in Lumberton",
        paragraphs: [
          "Lumberton sits just north of Beaumont and functions as a commercial and residential community for Hardin County and the north Golden Triangle. Paving requests typically come from retail centers, restaurants, medical offices, churches, schools, banks, and small industrial or contractor sites. Newer construction may need a first commercial lot. Older lots along the highway may need resurfacing, drainage correction, and restriping.",
          "Beaumont Paving includes Lumberton in its service area. Quote requests cover commercial asphalt paving, parking lot resurfacing, repair and patching, sealcoating and crack sealing, striping and ADA layout, and heavy-duty paving where deliveries or equipment require it. The request connects the property with a Southeast Texas crew.",
        ],
      },
      {
        heading: "US-96 and Lumberton commercial roads",
        paragraphs: [
          "US-96 is the main highway through Lumberton, linking Beaumont with communities to the north. Most commercial visibility, and much of the turning traffic, is tied to this corridor. Highway 421 and local roads such as Chance Cut Off Road serve additional commercial and community sites. Driveways on US-96 take higher approach speeds and more truck deliveries than a neighborhood lot, so the apron and the first drive aisle deserve a thicker or better-supported section.",
          "Vidor is to the east, along the route between Beaumont and Orange. Vidor commercial properties are in the broader service area. If the site is in Vidor rather than Lumberton, name Vidor on the quote request. The same is true for other Hardin County communities outside Lumberton city limits.",
        ],
      },
      {
        heading: "Local references and growth-related paving",
        paragraphs: [
          "Location references in Lumberton include the US-96 commercial corridor, the central business area, school and church campuses, and the roads that connect toward Beaumont, Vidor, and Silsbee. Use those references to describe the property. They are not claims of work at a named landmark.",
          "Growth brings two paving situations. A new building needs a lot designed with drainage, accessible parking, and a delivery route from the start. An existing lot that suddenly serves more traffic may need repair or a thicker drive aisle even if the stall rows still look acceptable. Adding stalls on grass or shell without a base and a drainage plan usually creates the next maintenance problem.",
          "Lumberton soils and rainfall are close to the Beaumont pattern: clay that moves with moisture, and storms that test flat grades. After construction, keep silt out of inlets. A new lot that ponds in the first season usually has a grade or inlet problem that should be corrected before the pavement is sealed.",
        ],
      },
      {
        heading: "What Lumberton owners should send with a request",
        paragraphs: [
          "Send the approximate size, the current surface, the type of business, and whether the lot must stay open. If the property is new construction, say whether base work is already done or whether the paving crew is expected to prepare the site. Base preparation is a large part of the cost and should not be assumed.",
          "For churches and schools, note event parking and bus or parent drop-off routes. Those routes wear faster than ordinary stalls and may need a stronger section or more frequent repair. Striping should keep drop-off lanes separate from accessible stalls and fire access.",
        ],
      },
    ],
    corridors: [
      "US-96",
      "Highway 421",
      "Chance Cut Off Road",
      "Connections toward Beaumont and Vidor",
    ],
    landmarks: [
      "US-96 commercial corridor",
      "Central Lumberton",
      "School and church campuses",
      "North Beaumont approach",
    ],
    faqs: [
      {
        question: "Do you provide commercial paving quotes in Lumberton?",
        answer:
          "Yes. Lumberton is a dedicated service area for commercial asphalt paving, resurfacing, repair, sealcoating, striping, and heavy-duty work.",
      },
      {
        question: "Is Vidor covered as well?",
        answer:
          "Vidor is in the Golden Triangle service area. Choose Vidor on the quote form, or describe the property in the project details if you are requesting work from the Lumberton page.",
      },
    ],
  },
];

export const extraCommunities = [
  {
    name: "Groves",
    note: "Mid County commercial sites next to Nederland and Port Arthur. Include Groves on the quote form.",
  },
  {
    name: "Vidor",
    note: "Commercial properties east of Beaumont along the route toward Orange. Include Vidor on the quote form.",
  },
] as const;

export function getArea(slug: string): AreaPage | undefined {
  return areas.find((area) => area.slug === slug);
}
