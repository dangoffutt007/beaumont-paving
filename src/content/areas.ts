export type AreaFaq = { question: string; answer: string };

export type AreaPage = {
  slug: string;
  city: string;
  title: string;
  description: string;
  summary: string;
  h1: string;
  kicker: string;
  hero: string;
  note: { title: string; text: string };
  sections: { heading: string; paragraphs: string[] }[];
  askFor: string[];
  corridors: string[];
  landmarks: string[];
  faqs: AreaFaq[];
};

export const areas: AreaPage[] = [
  {
    slug: "beaumont-tx",
    city: "Beaumont",
    title: "Beaumont Commercial Lots: Clay, Rain, and Truck Traffic | Beaumont Paving",
    description:
      "Commercial paving quotes for Beaumont lots that sit on Beaumont clay, hold water after Gulf storms, and mix west-side retail with port and plant truck traffic. Call (409) 257-7044.",
    summary:
      "Beaumont is three paving jobs in one city: west-side retail that has to stay open, older strips that have been patched for years, and yards that see plant and port trucks.",
    h1: "A Beaumont parking lot has to live with clay that moves",
    kicker: "Jefferson County · Beaumont clay · about 60 inches of rain a year",
    hero: "Walk a Beaumont commercial lot the morning after a hard rain. The same stalls hold water. The dumpster pad is punched through. The driveway throat is raveled where every delivery truck turns. That is the job here: expansive clay, flat drainage, and traffic that ranges from clinic visitors to tractor-trailers headed for the plants and the port.",
    note: {
      title: "What makes a Beaumont quote different from a generic lot price",
      text: "Say whether the property is west-side retail, an older downtown or College Street strip, a medical or church lot, or a yard near the Neches. Those are different pavement sections. A per-square-foot number copied from another city will miss the base, the drainage, and the truck route.",
    },
    sections: [
      {
        heading: "Three Beaumont lots that should not be priced the same way",
        paragraphs: [
          "West Beaumont along Dowlen Road and Phelan Boulevard is mostly occupied retail and restaurants. The pavement problem is usually wear plus operations: the lot has to stay usable on a Saturday, accessible stalls have to remain open, and a mill-and-overlay often beats a full closure. Phasing belongs in the estimate, not as a surprise after the crew arrives.",
          "Closer to downtown, along College Street, Calder Avenue, and Washington Boulevard, many commercial strips have been patched for years. Another thin overlay on a lot that already ponds will keep the pond and hide the failed base for a season. Those sites more often need repair, drainage correction, and restriping after someone actually walks the grade.",
          "East and south of the city, toward the Neches River, the Port of Beaumont, and the plant-support yards, the traffic is heavier. A car-lot thickness is the wrong default for a gate apron, a dumpster approach, or a truck court. Quote those areas as heavy-duty or mixed-use pavement, and name the route from the street to the dock or laydown area.",
        ],
      },
      {
        heading: "The ground under a Beaumont lot",
        paragraphs: [
          "The soil series that carries this city's name is Beaumont clay: very deep, poorly drained, and very slowly permeable, formed on the Beaumont Formation. It swells when wet and shrinks when dry. On a nearly level coastal plain, runoff is slow. Water that sits in a stall or against a storefront does not leave quickly, and the clay under a thin base stays soft.",
          "Beaumont's National Weather Service climate normals put annual rainfall at about 60 inches. June and September are wet months, and hurricane season is a real scheduling constraint. Base work, paving, sealcoating, and striping all need a dry window. After a tropical system, look for washouts, pumping patches, and clogged inlets before spending the budget on a cosmetic coat.",
          "A useful Beaumont paving plan answers three questions before anyone talks about mix design: where the water goes, whether the base is still firm after rain, and which vehicles actually use each part of the lot. Thickness without those answers is a guess.",
        ],
      },
      {
        heading: "How people actually describe a Beaumont site",
        paragraphs: [
          "Most quote requests do not start with a survey. They start with a road or a landmark: I-10, the Eastex Freeway, US-90, Lamar University, Parkdale Mall, the courthouse area, or the west-side growth along Dowlen. Those names are location references so a crew can find the property. They are not a list of completed jobs.",
          "If the driveway opens onto a state highway or a busy arterial, say which road. The apron takes turning loads and may have city or state access rules that a stall-row overlay never touches. If tenants must keep parking, say which hours the lot is busiest. If the same three stalls flood every storm, say that too. Those details change the scope more than a generic square-foot figure.",
        ],
      },
      {
        heading: "Medical, church, school, and apartment lots in Beaumont",
        paragraphs: [
          "A clinic or medical office lot is a circulation problem as much as a paving problem. Accessible stalls, the access aisle, and the route to the door have to stay in service. Paint cannot fix a stall that was paved too steep, and an overlay that raises the grade can erase curb reveal at the walk.",
          "Church and school lots often sit quiet all week and then fill at once. Drop-off lanes, bus or parent routes, and event parking wear faster than ordinary stalls. Apartment communities have dumpster pads, fire lanes, and residents who need a place to park while a phase is closed. Tell the estimator which of those constraints apply. A Beaumont commercial quote that ignores them is not a complete quote.",
        ],
      },
    ],
    askFor: [
      "Which part of Beaumont: west side, downtown or College/Calder, or the industrial east and south",
      "Approximate square footage or stall count",
      "Whether the same stalls pond after rain",
      "The heaviest vehicle that uses the lot, including garbage and delivery trucks",
      "Whether tenants, patients, or residents must keep parking during the work",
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
      "Downtown Beaumont and the Jefferson County courthouse area",
      "Lamar University area",
      "Parkdale Mall retail district",
      "West Beaumont along Dowlen Road",
      "Port of Beaumont and Neches River industrial area",
    ],
    faqs: [
      {
        question: "Why do Beaumont commercial lots fail even when the asphalt looked fine last year?",
        answer:
          "Beaumont clay swells and shrinks, the ground is nearly flat, and the city gets about 60 inches of rain a year. Water enters cracks, the base softens, and traffic breaks the surface. A lot can look merely worn until a wet season opens alligator cracking and settled patches.",
      },
      {
        question: "Should a west-side Beaumont retail lot be closed or paved in phases?",
        answer:
          "Occupied retail on Dowlen or Phelan often needs phasing so stores can stay open. Phasing needs a traffic plan, a temporary accessible stall if the accessible area is in the work zone, and a price that includes the extra moves. A full closure is simpler when the business can actually shut the lot.",
      },
      {
        question: "Is a Beaumont clinic lot the same job as a port-support yard?",
        answer:
          "No. A clinic lot is mostly cars, accessible parking, and a short route to the door. A yard near the port or the plants may see tractor-trailers, and the gate, first turn, and dumpster or dock area need a heavier section. Describe those areas separately on the quote request.",
      },
      {
        question: "What should I send with a Beaumont commercial paving request?",
        answer:
          "The property name, the nearest major road, approximate size, photos of ponding or failed patches if you have them, the heaviest vehicle, and whether the lot must stay open. Call (409) 257-7044 or use the quote form. A coordinator uses that to arrange a site estimate.",
      },
    ],
  },
  {
    slug: "port-arthur-tx",
    city: "Port Arthur",
    title: "Port Arthur Commercial and Industrial Paving Quotes | Beaumont Paving",
    description:
      "Commercial and industrial paving quotes for Port Arthur lots and truck courts. Highway 73 traffic, coastal rain, low ground, and mixed employee-lot versus heavy-yard work. Call (409) 257-7044.",
    summary:
      "Port Arthur quotes should split the employee or customer lot from the truck route. Coastal rain and plant traffic punish a single thin section.",
    h1: "In Port Arthur, say whether it is a car lot or a truck court",
    kicker: "Jefferson County coast · Highway 73 · plants, port, and low ground",
    hero: "Port Arthur pavement works closer to the water and closer to heavy industry than a typical inland retail lot. Refinery and port traffic, low elevation, and coastal storms put more load and more water on commercial sites. The first useful question on a Port Arthur request is simple: is this customer parking, employee parking, or a yard that carries tankers and tractor-trailers?",
    note: {
      title: "Price the light lot and the heavy route as separate sections",
      text: "Many Port Arthur properties are mixed: a modest employee lot beside a truck gate. Using one asphalt thickness for both is a common reason industrial pavement fails early. Name the heaviest vehicle and where it turns.",
    },
    sections: [
      {
        heading: "Coastal commercial sites are not inland retail with a different city name",
        paragraphs: [
          "Port Arthur sits on the coast in Jefferson County. Retail, restaurants, medical and civic sites, churches, and apartments still need ordinary commercial paving, sealcoating, and striping. The difference is exposure. After a coastal storm, inspect washed edges, clogged inlets, and pumping base before anyone sells a sealcoat. A cosmetic coat on a saturated base will not hold.",
          "Salt air is harder on signs, wheel stops, and metal fixtures than on the asphalt itself. When a lot is restriped, check that accessible signs are still readable and firmly mounted. Faded accessible markings on a coastal commercial lot should be restored with the rest of the layout.",
        ],
      },
      {
        heading: "Highway 73, Memorial Boulevard, and the industrial side of town",
        paragraphs: [
          "Highway 73 is the corridor most people use to place a Port Arthur property. US-69, US-96, and US-287 approach from the Nederland and Beaumont side. Memorial Boulevard and Gulfway Drive carry local commercial trips. Driveways on these roads take repeated turning loads, and the apron often fails before the stall rows do.",
          "Sites closer to the port, the ship channel, and the plants see tanker, vacuum-truck, and tractor-trailer traffic. Those yards need a heavier section, stronger edges at gates, and drainage that still works after a storm. If the site is inside a plant or behind a security gate, say so. Access and escort rules change the schedule.",
          "Pleasure Island and Sabine Pass are useful location references when a property sits on that side of the city or farther south. If the site is outside Port Arthur city limits, name the community so travel and access can be confirmed.",
        ],
      },
      {
        heading: "What a Port Arthur estimator needs that a Beaumont retail quote may not",
        paragraphs: [
          "Name the property type, the nearest major road, the approximate square footage, and the heaviest vehicle. Say whether the lot ponds after rain. If employee parking and the truck route share a site, sketch which area is which. A single square-foot number for the whole parcel hides the expensive part of the job.",
          "Low ground does not change the basic paving rules. It does change recovery after high water. Pavement can lose base support even if the surface looked acceptable before the storm. Repair settlement and drainage first. Then decide on overlay or replacement.",
        ],
      },
    ],
    askFor: [
      "Customer lot, employee lot, truck court, or a mix of those",
      "Nearest road: Highway 73, Memorial Boulevard, Gulfway, or a plant gate",
      "Heaviest vehicle, including tankers or vacuum trucks if they use the site",
      "Whether the property is behind a security gate or inside a plant",
      "Ponding, washed edges, or storm damage still sitting on the pavement",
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
        question: "Can a Port Arthur truck court be quoted separately from the employee lot?",
        answer:
          "Yes, and it should be. Truck courts and employee or customer lots need different thickness and base. Describe each area, the vehicles that use it, and whether the yard must stay open.",
      },
      {
        question: "Should a Port Arthur lot be sealcoated right after a coastal storm?",
        answer:
          "Not until the base and drainage have been checked. Storm water can leave washed edges, clogged inlets, and a pumping base. Repair those first. Sealcoat is for sound asphalt, not for a saturated section.",
      },
      {
        question: "Do you take commercial paving requests for Port Arthur?",
        answer:
          "Yes. Port Arthur is in the Golden Triangle service area for commercial paving, resurfacing, repair, sealcoating, striping, and heavy-duty truck pavement. Call (409) 257-7044 or send the quote form and name Port Arthur as the city.",
      },
    ],
  },
  {
    slug: "nederland-tx",
    city: "Nederland",
    title: "Nederland Commercial Parking Lot Paving Quotes | Beaumont Paving",
    description:
      "Commercial paving quotes for Nederland lots along Twin City Highway and the Mid County streets. Repair, overlay, or replacement for smaller retail, church, medical, and school sites. Call (409) 257-7044.",
    summary:
      "Nederland lots are often smaller than Beaumont centers, but they face the same clay and rain. The usual decision is repair, overlay, or stop patching and replace.",
    h1: "Nederland lots are smaller. The clay and the rain are not.",
    kicker: "Mid County · Twin City Highway · between Beaumont and Port Arthur",
    hero: "Nederland commercial properties are often a single strip, a church lot, a clinic, or a neighborhood business off Twin City Highway. The square footage is modest. The ground is still Jefferson County clay, the storms are still Gulf storms, and years of patches can make a full replacement closer in cost than another round of repairs. The useful visit is the one that compares those options instead of defaulting to another overlay.",
    note: {
      title: "On a small Nederland lot, repeated patching is a budget decision",
      text: "If the same cracks reopen every year and the dumpster pad is already broken, ask for a side-by-side of repair versus replacement. A small lot can cost more per square foot than a large open lot because mobilization is spread over fewer feet.",
    },
    sections: [
      {
        heading: "Mid County commercial work is usually a decision, not a catalog item",
        paragraphs: [
          "Nederland sits between Beaumont and Port Arthur. Typical requests come from retail strips, restaurants, medical and dental offices, churches, schools, banks, and service businesses. Many lots are older asphalt that has been patched. The owner does not need a speech about pavement theory. The owner needs to know whether this year's repair is throwing money at a base that has already failed.",
          "Because the lots are smaller, a closure is sometimes realistic for a short paving or sealcoat window. A multi-tenant strip usually cannot close. Phasing, weekend work, and a temporary accessible stall should be part of the plan. Tell the estimator when the business is busiest.",
        ],
      },
      {
        heading: "Twin City Highway, Boston Avenue, and the airport side of Mid County",
        paragraphs: [
          "Twin City Highway, Highway 347, is the local commercial spine. US-69, US-96, and US-287 run along the edge of the city. Boston Avenue and Nederland Avenue serve neighborhood commercial sites. Lots with driveways on Twin City Highway see higher speeds at the entrance and more wear at the curb cut.",
          "Jack Brooks Regional Airport sits between Nederland and Port Arthur. Commercial properties in that direction may see more service-vehicle traffic than a neighborhood retail lot. If box trucks or equipment trailers use the pavement, say so. Groves is adjacent. A property on the city line should name the city and the nearest major road.",
        ],
      },
      {
        heading: "Accessible parking still matters when the stall count is small",
        paragraphs: [
          "A church, clinic, or small retail lot still needs the correct accessible stall, access aisle, sign, and route to the door. Restriping after sealcoating is the usual time to correct a layout that no longer matches the entrance. Paint cannot fix a stall that ponds or a route that crosses broken asphalt.",
          "Include square footage or stall count, photos of problem areas if you have them, and whether the lot is asphalt, concrete, or a mix. Mixed lots need joint details where the materials meet, because those joints are where water enters. If the property is in Groves or Port Neches rather than Nederland, name that community on the request.",
        ],
      },
    ],
    askFor: [
      "Stall count or approximate square footage",
      "Whether the lot has been patched for years or is mostly surface wear",
      "Asphalt, concrete, or a mix",
      "Whether the business can close the lot, or needs weekend or phased work",
      "City-line location if the property is toward Groves, Port Neches, or the airport",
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
        question: "When is replacement smarter than another patch on a Nederland lot?",
        answer:
          "When cracks reopen every year, patches keep sinking, or the dumpster pad and drive aisle have already failed. On a modest Mid County lot, repeated repairs can approach the cost of rebuilding the failed areas. An inspection should compare those options.",
      },
      {
        question: "Can a small Nederland business close the lot for paving?",
        answer:
          "Sometimes yes, if the business can spare a short window. A multi-tenant strip usually needs phasing or weekend work, plus a temporary accessible stall if that area is closed. Say which situation you have.",
      },
      {
        question: "Do you also take requests for Groves and Port Neches?",
        answer:
          "Groves is in the Golden Triangle service area. For Groves, Port Neches, or another nearby community, choose the closest city on the quote form or select Other Golden Triangle and name the community in the project details.",
      },
    ],
  },
  {
    slug: "orange-tx",
    city: "Orange",
    title: "Orange TX Commercial Paving Quotes Along I-10 and the Sabine | Beaumont Paving",
    description:
      "Commercial paving quotes for Orange, TX lots and yards along I-10, Highway 87, and the Sabine River. Flood recovery, highway commerce, and industrial support traffic. Call (409) 257-7044.",
    summary:
      "Orange sits at the east end of the Golden Triangle. Highway lots, river-adjacent sites, and marine or industrial yards each need a different paving conversation.",
    h1: "Orange lots deal with I-10 traffic and river-city water",
    kicker: "Orange County · Sabine River · east end of the Golden Triangle",
    hero: "Orange is the eastern city in this service area, on the Sabine River, with Interstate 10 carrying regional and Louisiana traffic through town. A hotel or fuel stop by the interstate is not the same paving job as a downtown strip on MacArthur, and neither is the same as a marine or contractor yard. Low sites near the river add another constraint: after high water, the surface can look acceptable while the base has lost support.",
    note: {
      title: "Do not sealcoat an Orange lot that just took floodwater",
      text: "Flood sediment and moisture in the base will defeat a cosmetic coat. Clear silt from drains, check for settlement and undermined edges, and repair support before resurfacing. Overlaying the same birdbath keeps the birdbath.",
    },
    sections: [
      {
        heading: "Highway commerce, downtown streets, and working yards",
        paragraphs: [
          "Orange is the Orange County seat. Commercial requests come from retail and restaurants, offices, medical sites, churches, apartments, hotels near the interstate, and yards that support marine, industrial, and contractor work. Hotels, fuel, and restaurants near I-10 see highway traffic and frequent deliveries. Driveway aprons on those routes fail from turning trucks and from water that sits at the gutter line.",
          "MacArthur Drive, 16th Street, and Highway 87 carry local trips through downtown and neighborhood business districts. Those lots more often need repair, drainage correction, and restriping. Industrial and marine-support properties may need heavy-duty paving. If forklifts, boat trailers, or loaded trucks use the yard, the estimate should use a thicker section. Employee parking beside that yard can remain a lighter section if the two areas are separated in the scope.",
        ],
      },
      {
        heading: "After high water, inspect the base before you buy a new surface",
        paragraphs: [
          "Orange shares the regional clay and rainfall pattern, with the added issue of river flooding on some low properties. After high water, pavement can lose base support even if the asphalt looked acceptable before the flood. Look for settlement, silt in the drains, and edges that have washed out.",
          "Storm debris and clogged inlets are routine maintenance after heavy weather. Clear them before the next rain. A paving project is a good time to correct a low spot that has ponded for years, rather than overlaying the same standing water. Sealcoating and striping still need a dry cure window.",
        ],
      },
      {
        heading: "How to request an Orange estimate without getting a copied Beaumont price",
        paragraphs: [
          "Travel from the Beaumont side is ordinary for this market. The quote should still come from a site visit, not from a Beaumont number copied without looking at the lot. Include the city, the nearest highway or major street, square footage, and whether the work is a customer lot, a hotel lot, or an industrial yard. Note any gate, after-hours access, or tenant constraint.",
          "If the property is outside Orange, such as in Bridge City or Pinehurst, name that community in the project details. Owners comparing bids should ask each crew to state asphalt thickness, base repairs, drainage work, striping, and phasing. A low number that omits those items is not comparable to a complete commercial scope.",
        ],
      },
    ],
    askFor: [
      "Customer lot, hotel lot, or industrial or marine-support yard",
      "Nearest road: I-10 exit, Highway 87, MacArthur Drive, or 16th Street",
      "Whether the site has taken floodwater or still holds silt in the drains",
      "Heaviest vehicle, including boat trailers or loaded trucks",
      "Gate, after-hours, or tenant constraints",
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
        question: "Should a flooded Orange lot be resurfaced right away?",
        answer:
          "Not until the base has been inspected. Floodwater can weaken the support under the asphalt and leave silt in the drains. Repair settlement and drainage first, then choose overlay or replacement.",
      },
      {
        question: "Is an I-10 hotel lot in Orange the same as a marine yard?",
        answer:
          "No. A hotel or restaurant lot is mostly cars, deliveries, and guest access. A marine or contractor yard may carry trailers and loaded trucks, and the turning areas need a heavier section. Describe those uses separately.",
      },
      {
        question: "Do you take commercial paving requests in Orange, TX?",
        answer:
          "Yes. Orange is a dedicated Golden Triangle service area for commercial paving, resurfacing, repair, sealcoating, striping, and heavy-duty work. Call (409) 257-7044 or send the quote form and name Orange as the city.",
      },
    ],
  },
  {
    slug: "lumberton-tx",
    city: "Lumberton",
    title: "Lumberton Commercial Paving Quotes on US-96 | Beaumont Paving",
    description:
      "Commercial paving quotes for Lumberton lots along US-96. New Hardin County commercial sites, older highway lots, church and school drop-off routes, and drainage on clay. Call (409) 257-7044.",
    summary:
      "Lumberton paving is often a growth problem: a new lot that needs drainage from day one, or an older US-96 lot that suddenly carries more traffic than it was built for.",
    h1: "Lumberton lots sit on US-96, north of Beaumont, on the same clay",
    kicker: "Hardin County · US-96 · growing commercial north of Beaumont",
    hero: "Lumberton is the Hardin County commercial community just north of Beaumont. Retail, restaurants, medical offices, churches, schools, and banks line the highway. Some properties need a first commercial lot. Others have an older highway lot that now sees more turning traffic and more deliveries than the original section can carry. The soil and the rain are close to the Beaumont pattern. The difference is growth, highway speed at the driveway, and campuses that fill all at once.",
    note: {
      title: "A new Lumberton lot should not inherit a drainage problem",
      text: "If the building is new, say whether base work is already done or whether the paving crew is expected to prepare the site. Base preparation is a large part of the cost. A new lot that ponds in the first season usually has a grade or inlet problem that should be corrected before anyone sealcoats it.",
    },
    sections: [
      {
        heading: "US-96 is the commercial street that wears the driveways",
        paragraphs: [
          "US-96 is the main highway through Lumberton, linking Beaumont with communities to the north. Most commercial visibility, and much of the turning traffic, is tied to this corridor. Highway 421 and local roads such as Chance Cut Off Road serve additional sites. Driveways on US-96 take higher approach speeds and more truck deliveries than a neighborhood lot, so the apron and the first drive aisle deserve a thicker or better-supported section.",
          "Vidor is to the east, along the route between Beaumont and Orange. If the site is in Vidor rather than Lumberton, name Vidor on the quote request. The same is true for other Hardin County communities outside Lumberton city limits.",
        ],
      },
      {
        heading: "New construction and older highway lots are different requests",
        paragraphs: [
          "A new building needs a lot designed with drainage, accessible parking, and a delivery route from the start. Adding stalls on grass or shell without a base and a drainage plan usually creates the next maintenance problem. After construction, keep silt out of inlets.",
          "An existing lot that suddenly serves more traffic may need repair or a thicker drive aisle even if the stall rows still look acceptable. Older highway lots often need resurfacing, drainage correction, and restriping together. Overlaying a ponding grade keeps the pond.",
        ],
      },
      {
        heading: "Churches, schools, and event parking north of Beaumont",
        paragraphs: [
          "Church and school campuses in Lumberton sit quiet much of the week and then fill for services, games, or drop-off. Those routes wear faster than ordinary stalls. Striping should keep drop-off lanes separate from accessible stalls and fire access. Note event parking and bus or parent routes on the request.",
          "Lumberton soils and rainfall follow the regional pattern: clay that moves with moisture, and storms that test flat grades. Send the approximate size, the current surface, the type of business, and whether the lot must stay open. Those facts are enough to start a site estimate.",
        ],
      },
    ],
    askFor: [
      "New construction or an existing lot",
      "Whether base work is already done, if the site is new",
      "US-96 driveway, or a local road such as Highway 421 or Chance Cut Off",
      "Church, school, or event drop-off routes if they apply",
      "Whether the lot must stay open during the work",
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
        question: "Does a new Lumberton commercial lot need the paving crew to prepare the base?",
        answer:
          "Sometimes. If site work is unfinished, base preparation, grading, and drainage are part of the paving scope and a large part of the cost. Say whether the pad and base are already in place.",
      },
      {
        question: "Why do US-96 driveways in Lumberton fail before the stall rows?",
        answer:
          "The apron and first drive aisle take higher approach speeds, turning tires, and delivery trucks. A stall-row thickness is often too light for that entrance. Quote the driveway separately from the parking field.",
      },
      {
        question: "Is Vidor covered if I am reading the Lumberton page?",
        answer:
          "Vidor is in the Golden Triangle service area. Choose Vidor on the quote form, or describe the property in the project details. Call (409) 257-7044 if you want to talk through the request.",
      },
    ],
  },
];

export const extraCommunities = [
  {
    name: "Groves",
    note: "Mid County commercial sites next to Nederland and Port Arthur. Lots here are often the same modest retail, church, and service-business scale as Nederland, on the same clay. Choose Groves on the quote form.",
  },
  {
    name: "Vidor",
    note: "Commercial properties east of Beaumont on the way toward Orange. Highway driveways and contractor yards are common requests. Choose Vidor on the quote form.",
  },
] as const;

export function getArea(slug: string): AreaPage | undefined {
  return areas.find((area) => area.slug === slug);
}
