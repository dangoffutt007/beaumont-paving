export type ServiceFaq = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  summary: string;
  hero: string;
  sections: { heading: string; paragraphs: string[] }[];
  specs: { label: string; value: string }[];
  steps: { title: string; detail: string }[];
  faqs: ServiceFaq[];
};

export const services: ServicePage[] = [
  {
    slug: "commercial-asphalt-paving",
    name: "Commercial Asphalt Paving",
    shortName: "Commercial paving",
    title: "Commercial Asphalt Paving in Beaumont, TX | Beaumont Paving",
    description:
      "Commercial asphalt paving for Beaumont and Golden Triangle properties. New lots, drives, and truck courts planned for Gulf Coast clay, drainage, and heavy traffic.",
    summary:
      "New commercial lots for offices, retail, medical, churches, and apartments, specified for Beaumont clay, drainage, and the trucks the site actually sees.",
    hero: "New commercial asphalt has to survive Beaumont clay, Gulf rainfall, and local truck traffic. A lasting lot starts with the base, the slope, and a mix designed for the loads the site actually sees.",
    sections: [
      {
        heading: "What commercial asphalt paving includes",
        paragraphs: [
          "Commercial asphalt paving builds or rebuilds pavement for customers, employees, deliveries, or fleet vehicles. On a Beaumont site that usually means stalls, drive aisles, dumpster pads, fire lanes, and the apron to the street. The work is a pavement section: prepared subgrade, compacted base, asphalt courses, and drainage that moves water off the lot instead of holding it against the building.",
          "Managers usually call for a new lot, a failed lot, or a gravel yard that needs paving, striping, and accessible parking. Each job depends on the base, the drainage, and the traffic.",
        ],
      },
      {
        heading: "Why Beaumont sites need a Gulf Coast pavement section",
        paragraphs: [
          "Jefferson County sits on expansive clay. Beaumont clay swells when wet and shrinks when dry, which cracks thin pavement and opens alligator cracking in wheel paths. Soft spots need to be undercut, the subgrade proof-rolled, and the base thick enough to spread the load.",
          "Southeast Texas storms and flat lots leave standing water that softens the base and strips binder. Finished grades should send water to inlets or the street without ponding in stalls or against storefronts. Near the Neches River, Taylor Bayou, or low ground toward Port Arthur, drainage matters as much as thickness.",
          "Beaumont, Port Arthur, and Orange serve refineries, plants, ports, and warehouses. Even a retail lot on College Street, Phelan Boulevard, or Twin City Highway may see box trucks and occasional tractor-trailers. Car-lot thickness is the wrong default for a dumpster approach or a daily truck drive.",
        ],
      },
      {
        heading: "How a new commercial lot is specified",
        paragraphs: [
          "A useful specification names the use of each area. Light commercial parking is commonly about 2 to 3 inches of asphalt over a compacted base, often 6 to 8 inches, depending on the soil. Drive aisles need more structure than stall rows. Truck courts are a different design, often 4 inches or more of asphalt, sometimes with concrete where trailers sit and turn.",
          "A dense-graded surface mix is standard for parking lots. Tack between lifts keeps layers bonded. Edges should be confined so asphalt does not ravel onto grass or shell, and joints at walks and curbs should keep water out of the seam.",
          "Accessible stalls, access aisles, and the route to the entrance have slope limits. Striping cannot fix a stall that was paved too steep. Place accessible spaces on the shortest accessible route and keep those areas within the allowable cross slope.",
        ],
      },
      {
        heading: "What a Beaumont property owner should expect",
        paragraphs: [
          "A site visit comes before a firm number. The estimator checks square footage, soil or existing pavement, drainage, truck routes, and whether the business must stay open. Phasing is common on occupied retail and medical sites, and it should be priced up front.",
          "Asphalt should not be placed on a wet base or in rain. A realistic schedule includes base work, paving, cure time, and striping after the surface can hold paint. Light commercial lots often reopen to cars within a day or two, with heavy trucks kept off longer.",
          "Beaumont Paving is a quote and referral service, not a paving contractor. A request is used to match the property with a Southeast Texas crew that can price the section, drainage, and phasing. The estimate should list demolition, haul-off, base repair, thickness, tack, striping, and any allowance for unsuitable soil.",
        ],
      },
    ],
    specs: [
      { label: "Light commercial parking", value: "About 2–3 inches of asphalt over a compacted base, sized to the soil" },
      { label: "Drive aisles and deliveries", value: "Thicker asphalt than stall rows; confirm truck type before pricing" },
      { label: "Heavy truck or industrial court", value: "Often 4 inches or more of asphalt, with base and turning areas designed for axle loads" },
      { label: "Drainage", value: "Positive slope to inlets or the street; no planned ponding in stalls or at doors" },
      { label: "Typical planning range", value: "New commercial asphalt in Southeast Texas often falls in a broad per-square-foot range; see the cost guide" },
    ],
    steps: [
      { title: "Site review", detail: "Measure the area, note soil and drainage, identify truck routes, and decide whether the business stays open." },
      { title: "Section and grade plan", detail: "Set asphalt thickness, base depth, slopes, accessible stall locations, and tie-ins to curbs and walks." },
      { title: "Subgrade and base", detail: "Remove failed material, undercut soft clay, compact the base, and proof-roll before any asphalt arrives." },
      { title: "Pave and compact", detail: "Place the asphalt in the specified lifts, compact to density, and finish edges and joints." },
      { title: "Stripe and reopen", detail: "Lay out stalls, accessible markings, and fire lanes after the surface is ready, then reopen by phase." },
    ],
    faqs: [
      {
        question: "How thick should commercial asphalt be in Beaumont?",
        answer:
          "Light commercial parking is often about 2 to 3 inches of asphalt over a compacted base. Drive aisles, dumpster approaches, and truck courts need a thicker section. The right thickness depends on soil, drainage, and the heaviest vehicle that uses the lot.",
      },
      {
        question: "Can a new lot be paved while the business stays open?",
        answer:
          "Often yes, by phasing the work so part of the lot stays open. Phasing needs a traffic plan and usually costs more than closing the lot for a short window.",
      },
      {
        question: "Why does Beaumont clay matter for paving?",
        answer:
          "Expansive clay swells and shrinks with moisture. If soft or wet clay is left under the base, the asphalt cracks and settles. Undercutting, compaction, and drainage are part of a durable local pavement.",
      },
    ],
  },
  {
    slug: "parking-lot-paving-resurfacing",
    name: "Parking Lot Paving and Resurfacing",
    shortName: "Lot resurfacing",
    title: "Parking Lot Paving & Resurfacing in Beaumont, TX | Beaumont Paving",
    description:
      "Parking lot paving and asphalt resurfacing for Beaumont commercial properties. Overlay vs. replacement guidance for Gulf Coast lots, drainage, and tenant traffic.",
    summary:
      "Overlay, mill-and-overlay, or replacement, chosen after someone walks the lot and checks whether the base and the grade still work.",
    hero: "Resurfacing is the right call when the base is still sound and the surface is worn. When the base has failed, a thin overlay only hides the problem for a season. A Beaumont lot needs that distinction made before anyone prices the job.",
    sections: [
      {
        heading: "Paving a new lot versus resurfacing an existing one",
        paragraphs: [
          "Parking lot paving can mean a new lot on prepared ground, or restoring an existing lot so it is safe and drainable. An overlay adds a surface course over pavement that still has strength. Mill-and-overlay removes a set depth first so grades stay closer to curbs and accessible routes. Full-depth replacement removes the asphalt and often part of the base, then rebuilds the section.",
          "Resurfacing costs less and disrupts tenants for less time when cracking is mostly on the surface and the base is intact. It is the wrong choice for widespread alligator cracking, pumping, deep ruts, or patches that keep sinking.",
        ],
      },
      {
        heading: "Reading a Golden Triangle parking lot before you overlay",
        paragraphs: [
          "Walk the lot after a rain. Ponding in the same stalls is a grade problem, and an overlay that follows the old surface will keep the pond. On flat Beaumont sites, milling or localized reconstruction is often needed to restore slope toward the inlets.",
          "Check drive aisles separately from stall rows. Aisles carry turning tires and delivery trucks and fail first. Dumpster pads and the path from the street should be in the scope if they are already broken.",
          "Retail corridors such as Dowlen Road, Phelan Boulevard, and College Street see daily turnover. The surface has to stay usable for carts and wheelchairs, and striping has to be restored after the overlay.",
        ],
      },
      {
        heading: "Overlay, mill-and-overlay, or replacement",
        paragraphs: [
          "A standard overlay adds roughly 1.5 to 2 inches of new asphalt on a cleaned, tacked surface. It raises the finished elevation, so curb reveal drops. If the curb is already low, an overlay can erase it.",
          "Mill-and-overlay removes about 1.5 to 2 inches, then replaces it. Grades stay close to the original, which is often better on lots with curbs, walks, and accessible stalls.",
          "Full-depth replacement is reconstruction. Use it when the base is contaminated with clay, past patches have left the lot uneven, or the lot must carry heavier traffic than it was built for.",
        ],
      },
      {
        heading: "Scheduling resurfacing around tenants and weather",
        paragraphs: [
          "Most occupied lots are resurfaced in phases. Tenants need notice about closed stalls, relocated accessible parking, and dumpster access. Medical offices and restaurants often need weekend or off-peak work.",
          "Milling and paving need a dry surface. After paving, striping waits until the new surface can hold paint. Sealcoating is a later maintenance step, not part of a fresh overlay.",
          "Ask the estimate to state the method, thickness, milling, base repairs, and striping. Beaumont Paving uses the quote request to connect the property with a crew that can inspect the lot and price the method it actually needs.",
        ],
      },
    ],
    specs: [
      { label: "Overlay", value: "Often about 1.5–2 inches of new asphalt when the base is sound and grades can rise" },
      { label: "Mill-and-overlay", value: "Remove a set depth, then replace it, to protect curb reveal and accessible slopes" },
      { label: "Full-depth replacement", value: "Rebuild asphalt and base where alligator cracking, pumping, or ruts show structural failure" },
      { label: "Before paving", value: "Clean the surface, repair failed areas, fill cracks that will reflect, and apply tack" },
      { label: "After paving", value: "Restore stall striping, accessible markings, and fire lanes once the surface can hold paint" },
    ],
    steps: [
      { title: "Inspect after rain", detail: "Map ponding, failed aisles, dumpster routes, and areas where the base is moving." },
      { title: "Choose the method", detail: "Overlay, mill-and-overlay, or replacement, based on structure and finished grade." },
      { title: "Repair before the lift", detail: "Patch or reconstruct failed spots so the new surface is not laid over a moving base." },
      { title: "Mill or tack, then pave", detail: "Hold grades at curbs and doors, place the specified thickness, and compact." },
      { title: "Stripe and reopen", detail: "Return accessible parking first if the property needs it, then open the phase to tenants." },
    ],
    faqs: [
      {
        question: "Is an overlay enough for a worn Beaumont parking lot?",
        answer:
          "An overlay is enough when the base is sound and the damage is mostly surface wear. Widespread alligator cracking, sinking patches, and ruts usually mean the base has failed, and the lot needs repair or replacement before or instead of an overlay.",
      },
      {
        question: "What is the difference between overlay and mill-and-overlay?",
        answer:
          "An overlay adds asphalt on top of the existing surface and raises the grade. Mill-and-overlay removes old asphalt first, then replaces it, which helps keep curb height, drainage, and accessible slopes.",
      },
      {
        question: "How long does parking lot resurfacing take?",
        answer:
          "A straightforward overlay on a small commercial lot can often be paved in a day or two, plus time for repairs and striping. Larger or phased lots take longer. Weather and tenant access change the schedule.",
      },
    ],
  },
  {
    slug: "asphalt-repair-patching",
    name: "Asphalt Repair and Patching",
    shortName: "Repair and patching",
    title: "Asphalt Repair & Patching in Beaumont, TX | Beaumont Paving",
    description:
      "Commercial asphalt repair and patching in Beaumont and the Golden Triangle. Potholes, base failures, utility cuts, and trip hazards fixed before they spread.",
    summary:
      "Potholes, sunken utility cuts, and dumpster pads repaired to the cause, which in Beaumont is often wet clay under a thin patch.",
    hero: "A pothole on a commercial lot is rarely just a hole in the surface. In Beaumont it is often water in the base, clay moving under the pavement, or a truck route that was never built thick enough. The repair has to match the cause.",
    sections: [
      {
        heading: "Commercial asphalt repair is not a bag of cold mix",
        paragraphs: [
          "Asphalt repair restores failed areas of a commercial lot, drive, or truck court. Common failures are potholes, edge raveling, sunken utility cuts, broken dumpster pads, and alligator cracking. A cold patch can make a hole safe for a short time. A commercial repair cuts out failed material, rebuilds the support, and places compacted hot mix.",
          "Managers usually need repairs first for safety: a trip hazard, a drive-aisle pothole, or broken asphalt where a truck turns. Early patching also stops water from entering the base. Once water is in the section, each storm enlarges the failure.",
        ],
      },
      {
        heading: "Local causes of pavement failure",
        paragraphs: [
          "Beaumont clay and poor drainage cause many Golden Triangle patches. Water enters cracks, the clay softens, and traffic pumps the base. A patch that replaces only the top inch and leaves wet base in place fails in the same outline. Remove material until the base is firm, replace unsuitable soil, and compact in lifts.",
          "Utility trenches that were backfilled loosely settle, hold water, and become potholes. Re-excavate, compact the backfill, and restore asphalt to the surrounding thickness. On industrial sites in Port Arthur, Orange, and the Beaumont petrochemical corridor, heavy axles turn a thin patch into a rut.",
          "Edges fail where pavement meets grass, shell, or a broken curb. Edge repair may need a wider cut, a rebuilt base, and a supported edge so the damage does not walk inward.",
        ],
      },
      {
        heading: "Types of commercial patches",
        paragraphs: [
          "A surface patch replaces only the asphalt layer when the base is still solid. It is the wrong repair for a pothole that goes through the section.",
          "A full-depth patch removes asphalt and failed base inside a saw-cut rectangle. The base is compacted, tack is applied, and hot mix is rolled flush. A high patch is a bump; a low patch holds water.",
          "Localized reconstruction fits a failed dumpster pad or truck turning radius. Price it by the rebuilt square foot, with haul-off and base included. Sealcoating can follow sound repairs, but it does not replace them.",
        ],
      },
      {
        heading: "Keeping a repaired lot in service",
        paragraphs: [
          "Open-lot repairs need cones, a customer path, and a plan for accessible stalls in the work area. Hot-mix patches can often take cars the same day after they cool. Heavy trucks should stay off longer. Cold patch is temporary, not a finished commercial repair.",
          "After patching, seal remaining cracks and correct the drainage that caused the failure. If the same area fails again, look at base depth and truck loads. Beaumont Paving routes repair requests to crews that can say whether patching, resurfacing, or reconstruction is the right fix.",
        ],
      },
    ],
    specs: [
      { label: "Saw-cut edges", value: "Straight, vertical cuts compact better and bond better than ragged pothole edges" },
      { label: "Full-depth patch", value: "Remove failed asphalt and base, replace and compact support, then place hot mix" },
      { label: "Utility cuts", value: "Recompact trench backfill and restore asphalt to the surrounding pavement thickness" },
      { label: "Dumpster and truck areas", value: "Often need reconstruction, not a thin surface patch" },
      { label: "Temporary cold patch", value: "Short-term safety only; plan a hot-mix repair for a commercial lot" },
    ],
    steps: [
      { title: "Mark the failure", detail: "Include the cracked halo around a pothole, not only the visible hole." },
      { title: "Cut and remove", detail: "Saw-cut, excavate to firm material, and haul off wet clay and broken asphalt." },
      { title: "Rebuild the base", detail: "Replace unsuitable material, compact in lifts, and confirm the patch will not pump." },
      { title: "Place hot mix", detail: "Tack the edges, place asphalt, and compact flush with the surrounding lot." },
      { title: "Protect the cure", detail: "Keep traffic off until the patch cools, and keep heavy trucks off longer." },
    ],
    faqs: [
      {
        question: "How long does a commercial asphalt patch last?",
        answer:
          "A full-depth hot-mix patch on a sound, compacted base can last for years. A thin patch over wet clay or a loose utility trench often fails within a season, especially under truck traffic.",
      },
      {
        question: "Should potholes be repaired before sealcoating?",
        answer:
          "Yes. Sealcoating is a surface treatment. Potholes, failed base, and open structural cracks should be repaired first, or the sealer will not fix them.",
      },
      {
        question: "Can asphalt be patched in Beaumont weather?",
        answer:
          "Hot-mix patching needs a dry hole and suitable temperatures. After heavy rain, the base may need time to dry or the wet material may need to be removed before the patch is placed.",
      },
    ],
  },
  {
    slug: "sealcoating-crack-sealing",
    name: "Sealcoating and Crack Sealing",
    shortName: "Sealcoating",
    title: "Sealcoating & Crack Sealing in Beaumont, TX | Beaumont Paving",
    description:
      "Commercial sealcoating and crack sealing for Beaumont parking lots. Protect asphalt from Gulf sun, rain, and oxidation, and know when sealing is the wrong fix.",
    summary:
      "Crack sealing and sealcoating for sound lots. Not a fix for alligator cracking, ponding, or a base that pumps after rain.",
    hero: "Sealcoating protects asphalt that is still structurally sound. It does not rebuild a failed base. On a Beaumont lot, the useful sequence is repair, crack seal, then sealcoat, timed for dry weather and a surface that can actually hold the sealer.",
    sections: [
      {
        heading: "What sealcoating and crack sealing do",
        paragraphs: [
          "Crack sealing fills cracks so water cannot reach the base. Sealcoating applies a protective coat that slows oxidation and restores a uniform surface. Both are maintenance. A lot with alligator cracking, potholes, or a pumping base needs repair or resurfacing first.",
          "Commercial properties sealcoat to extend pavement life and keep a lot presentable. On retail, office, church, and multifamily lots in Beaumont, Nederland, and Lumberton, a planned seal cycle is usually less expensive than letting the surface dry out and ravel.",
        ],
      },
      {
        heading: "Gulf Coast conditions that wear asphalt",
        paragraphs: [
          "Southeast Texas sun oxidizes asphalt binder. The surface turns gray and brittle, and rain enters unsealed cracks. Flat lots hold water in low spots. Heat and afternoon storms also set the application and cure window.",
          "Fuel and oil drips soften asphalt and can break down some sealers. Clean those spots and patch damaged asphalt before sealing, especially at dumpster pads and drive-through lanes.",
          "Unsealed cracks let water reach expansive clay. Once the base pumps, the crack becomes a structural failure. Clean and fill cracks with a commercial sealant before the coat. Sealcoat over open cracks leaves those paths in place.",
        ],
      },
      {
        heading: "A commercial sealcoating specification",
        paragraphs: [
          "Clean the lot, prime oil spots, seal cracks, and patch potholes before sealer goes down. Commercial lots are often sealed in two coats, with edges and tight corners done by hand.",
          "Use a sealer rated for vehicle traffic at the specified coverage rate. Thin coats wear off in the drive aisles first. The quote should state coats, crack-sealing allowance, and whether striping is included.",
          "Keep cars off until the sealer can take traffic without tracking, often about a day and longer in humid weather. Plan accessible stalls so the property is not left without accessible parking during the closure.",
        ],
      },
      {
        heading: "When to seal, and when not to",
        paragraphs: [
          "New asphalt is usually not sealcoated immediately. Wait until the surface has cured, often several months, so the coat can bond.",
          "A gray, dry, firm lot is a good candidate after crack sealing. A broken, rutted, or ponding lot is not. Beaumont Paving can have a sealcoating request reviewed so a coat is not sold over pavement that needs structural work.",
          "After sealing, keep drains clear, reseal cracks as they reopen, and plan the next coat from wear. Drive aisles wear faster than stall rows.",
        ],
      },
    ],
    specs: [
      { label: "Crack sealing", value: "Clean and fill cracks before sealcoating so water cannot reach the base" },
      { label: "Commercial coats", value: "Often two coats at the specified coverage rate, with edges and tight areas detailed by hand" },
      { label: "Prep", value: "Clean the lot, treat oil spots, and patch potholes before any sealer is applied" },
      { label: "New asphalt", value: "Allow the pavement to cure before the first sealcoat; do not seal fresh mix immediately" },
      { label: "Closure", value: "Keep traffic off until the sealer cures; humidity and storms can extend that time" },
    ],
    steps: [
      { title: "Decide if sealing fits", detail: "Confirm the base is sound. Repair structural failures before maintenance coatings." },
      { title: "Clean and repair", detail: "Remove debris, treat oil, patch holes, and let patches cure as required." },
      { title: "Seal the cracks", detail: "Clean cracks and fill them with a commercial sealant suited to moving pavement." },
      { title: "Apply the coats", detail: "Seal at the specified rate, in the planned number of coats, and detail the edges." },
      { title: "Cure and restripe", detail: "Keep traffic off through the cure, then restore stall and accessible markings." },
    ],
    faqs: [
      {
        question: "How often should a commercial parking lot be sealcoated in Beaumont?",
        answer:
          "Many commercial lots are sealcoated every two to four years, depending on traffic, sun exposure, and drainage. Drive aisles and truck routes wear faster than stall rows. Inspect the surface instead of sealing on a calendar alone.",
      },
      {
        question: "Does sealcoating fix potholes or alligator cracks?",
        answer:
          "No. Sealcoating protects sound asphalt and can cover a uniform surface. Potholes and alligator cracking need repair or resurfacing first.",
      },
      {
        question: "How long should a lot stay closed after sealcoating?",
        answer:
          "Often about 24 hours for car traffic, and longer when humidity is high or rain is likely. The crew should give a cure time for the product and the weather on the day of the work.",
      },
    ],
  },
  {
    slug: "parking-lot-striping-ada",
    name: "Parking Lot Striping and ADA",
    shortName: "Striping and ADA",
    title: "Parking Lot Striping & ADA Layout in Beaumont, TX | Beaumont Paving",
    description:
      "Commercial parking lot striping and ADA stall layout for Beaumont properties. Stall counts, accessible routes, fire lanes, and restriping after paving or sealcoating.",
    summary:
      "Stall layout, accessible parking, fire lanes, and restriping after sealcoat or overlay, including lots that serve pickups and work trucks.",
    hero: "Striping is how a paved lot becomes a usable parking lot. Stall width, accessible spaces, fire lanes, and the route to the door all have to work together. Paint cannot correct a slope or a stall that was laid out wrong.",
    sections: [
      {
        heading: "What commercial striping covers",
        paragraphs: [
          "Parking lot striping marks stalls, accessible spaces, access aisles, crosswalks, stop bars, arrows, fire lanes, and no-parking zones. Restriping is common after overlay, sealcoating, or a tenant change. New layout is needed when a lot is paved or the entrance moves.",
          "A clear layout keeps stalls usable without blocking aisles, keeps trucks out of marked customer parking, and reduces parking in access aisles. It also finishes a paving or sealcoat job.",
        ],
      },
      {
        heading: "Accessible parking on commercial sites",
        paragraphs: [
          "Accessible stall counts depend on the total number of stalls. A portion must be van accessible. Each accessible stall needs an access aisle connected to an accessible route to the entrance.",
          "Accessible stalls and aisles have maximum slopes. Paint cannot hide a steep stall. Signs are part of the installation and must stay visible when a vehicle is parked.",
          "If a Beaumont property remodels or moves the entrance, recheck the accessible route. A new door, patio, or dumpster enclosure can block the old path. Draw the layout from the current entrance.",
        ],
      },
      {
        heading: "Layout choices that fit local commercial lots",
        paragraphs: [
          "Stall size and aisle width depend on the parking angle and the vehicle mix. Lots that serve pickups and work trucks around Beaumont, Port Arthur, and Orange may need wider stalls or aisles than a compact-car layout.",
          "Fire lanes need to stay clear. Loading zones and reserved stalls should not consume accessible spaces or the accessible route. Overflow parking on grass or shell is not a striped stall.",
          "Waterborne traffic paint is common. Thermoplastic lasts longer in drive lanes and costs more. Stripe after new asphalt or sealer can hold paint.",
        ],
      },
      {
        heading: "Restriping after maintenance or paving",
        paragraphs: [
          "Sealcoating covers old paint, so budget restriping with the sealcoat. After an overlay, measure the new layout. If stall counts change, confirm accessible counts still match the new total.",
          "Restripe when stall lines or accessible markings have worn off, or when a tenant change needs a new layout. Clean the surface first. Night or weekend work can reduce disruption.",
          "A quote request can cover layout only, or striping with paving, repair, or sealcoating. Confirm stall count, accessible requirements, and fire-lane markings before paint goes down.",
        ],
      },
    ],
    specs: [
      { label: "Accessible count", value: "Based on the total stall count; include van-accessible stalls as the applicable standard requires" },
      { label: "Access aisles", value: "Each accessible stall needs an aisle and a connection to an accessible route" },
      { label: "Slopes", value: "Accessible stalls and aisles must meet slope limits; paint does not correct grade" },
      { label: "Signs", value: "Accessible and van-accessible signs are part of the installation, not optional decoration" },
      { label: "Timing", value: "Stripe after new asphalt or sealer can hold paint; use temporary control if the lot must open sooner" },
    ],
    steps: [
      { title: "Count and measure", detail: "Confirm stall total, aisle widths, entrances, fire lanes, and the accessible route." },
      { title: "Check slopes", detail: "Verify accessible stall and aisle grades before the layout is painted." },
      { title: "Lay out the lot", detail: "Mark stalls, aisles, arrows, crosswalks, and reserved or no-parking zones." },
      { title: "Paint and sign", detail: "Apply markings and install accessible signs at the required locations." },
      { title: "Walk the route", detail: "Confirm a person can travel from the accessible stalls to the entrance without a blocked path." },
    ],
    faqs: [
      {
        question: "How many accessible parking spaces does a commercial lot need?",
        answer:
          "The number depends on the total number of parking spaces. As the lot grows, the required number of accessible spaces increases, and a portion of those spaces must be van accessible. Confirm the count against the current ADA Standards for the project.",
      },
      {
        question: "Can faded accessible markings just be painted over?",
        answer:
          "Restriping is appropriate when the layout and slopes are still correct. If the entrance moved, the stall count changed, or the accessible area is too steep, the layout or the pavement should be corrected, not just repainted.",
      },
      {
        question: "Should striping be included after sealcoating?",
        answer:
          "Yes, in almost every commercial sealcoat project. Sealer covers the old paint. Without restriping, stalls, fire lanes, and accessible markings are no longer clear.",
      },
    ],
  },
  {
    slug: "industrial-heavy-duty-paving",
    name: "Industrial Heavy-Duty Paving",
    shortName: "Industrial paving",
    title: "Industrial Heavy-Duty Asphalt Paving in Beaumont, TX | Beaumont Paving",
    description:
      "Industrial and heavy-duty asphalt paving for Beaumont, Port Arthur, and Orange facilities. Truck courts, yards, and 18-wheeler loads on Gulf Coast soils.",
    summary:
      "Heavier sections for truck courts, plant-support yards, and gate aprons in Beaumont, Port Arthur, and Orange.",
    hero: "Industrial pavement fails when it is built like a car lot. Loaded trucks, tight turns, and Gulf Coast clay demand a thicker section, a stronger base, and details at docks, gates, and dumpster or roll-off areas.",
    sections: [
      {
        heading: "Where heavy-duty paving is required",
        paragraphs: [
          "Industrial paving is for tractor-trailers, tankers, forklifts, and equipment that supports plants, ports, warehouses, and contractors. In the Golden Triangle that includes truck courts, laydown yards, and contractor yards along I-10, US-69, US-96, and Highway 73. A retail parking section will rut and crack under those loads.",
          "Heavy axles flex thin asphalt, the base pumps, and turning areas shove. Wet Beaumont clay makes that worse. Start by naming the vehicles, the daily trips, and where trucks turn, park, or drop a trailer.",
        ],
      },
      {
        heading: "Designing for 18-wheelers and plant traffic",
        paragraphs: [
          "A heavy truck court often uses about 4 inches or more of asphalt, placed in lifts, over a thicker compacted or stabilized base. Concrete is often used at docks, dumpster pads, and tight turns because it resists shoving.",
          "Undercut soft clay, compact the base in lifts, and proof-roll before paving. A yard that ponds will lose base support. Fuel and chemical drips need a surface that can be maintained.",
          "Detail edges at gates and where pavement meets shell or gravel. If the site has a rail spur, pipeline corridor, or security gate, keep those clearances and any shutdown windows in the plan.",
        ],
      },
      {
        heading: "Golden Triangle industrial context",
        paragraphs: [
          "A private yard still has to handle highway-weight trucks after they leave US-69, US-96, Highway 73, or I-10. Pavement at the gate and the first turn inside the fence is often the first place a light section fails.",
          "After heavy rain or a storm, inspect for pumping, edge washouts, and settled utility cuts before the next heavy delivery. Clear clogged drains so water does not sit on the yard.",
          "Industrial sites still need pedestrian routes, stop bars, fire access, and accessible parking for the office or guard building when parking is provided.",
        ],
      },
      {
        heading: "Scoping an industrial paving project",
        paragraphs: [
          "The estimate should state the design vehicle, thickness, base, concrete areas, demolition, and how the facility will keep operating. Phasing, night work, or a temporary bypass may be part of the price.",
          "On a yard with unknown history, cores can show whether the existing base can stay. Ask how joints at concrete docks will be handled, because a poor joint becomes the next pothole.",
          "Include the heaviest vehicle, approximate square footage, and whether the yard must stay open. That information separates an industrial price from a car-lot price.",
        ],
      },
    ],
    specs: [
      { label: "Design vehicle", value: "Name the heaviest truck, the daily trips, and where trailers turn or park" },
      { label: "Asphalt thickness", value: "Heavy truck areas often need about 4 inches or more, placed in lifts, over a stronger base" },
      { label: "Concrete details", value: "Consider concrete at docks, dumpster pads, and tight turning radii where shoving is likely" },
      { label: "Base and soil", value: "Undercut soft clay, compact the base in lifts, and proof-roll before paving" },
      { label: "Operations", value: "Plan phasing, gate access, and any plant shutdown window in the estimate" },
    ],
    steps: [
      { title: "Define the loads", detail: "List vehicle types, weights if known, turning areas, and whether the yard stays in service." },
      { title: "Investigate the section", detail: "Inspect drainage, cut cores or test soil where the existing yard history is unknown." },
      { title: "Build the base", detail: "Undercut weak clay, place and compact base, and stabilize where the design requires it." },
      { title: "Pave the heavy section", detail: "Place asphalt in the specified lifts, and use concrete where the design calls for it." },
      { title: "Open by phase", detail: "Keep trucks off fresh pavement for the agreed cure, then restore markings and gate access." },
    ],
    faqs: [
      {
        question: "How thick should asphalt be for 18-wheeler traffic?",
        answer:
          "Truck courts often need a thicker section than car parking, commonly about 4 inches or more of asphalt over a stronger base. The exact section depends on axle loads, trip counts, soil, and whether concrete is used at docks and turning areas.",
      },
      {
        question: "Is asphalt or concrete better for an industrial yard?",
        answer:
          "Asphalt is often used for yards and drives because it can be phased and repaired. Concrete is often better at docks, dumpster pads, and tight turns where trailers shove the surface. Many industrial sites use both.",
      },
      {
        question: "Can an industrial lot be paved without shutting down the facility?",
        answer:
          "Often yes, by phasing the work, using a temporary access route, or working around a planned shutdown. The estimate should include that operating constraint.",
      },
    ],
  },
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((service) => service.slug === slug);
}
