// Static multi-page site generator for GVR Pest Control v2 — new brand kit, expanded sections.
// Writes directly into web/public/ — the Next.js app that's actually deployed
// (static pages + the /api/leads MongoDB route live together there).
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'web', 'public');

// Copies assets/ (css, js, images) into web/public/assets/ so a plain
// `node build.js` is the only step needed — no separate manual copy.
function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
copyDirSync(path.join(__dirname, 'assets'), path.join(OUT, 'assets'));
const PHONE_DISPLAY = '91545 66701';
const PHONE_TEL = '+919154566701';
const WA_BASE = 'https://wa.me/919154566701';

const ICONS = {
  phone: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>`,
  whatsapp: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 17.5c-1.49 0-2.96-.4-4.24-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.214 8.214 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.01 4.54-3.69 8.24-8.38 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.06 0 1.21.89 2.39 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.28z"/></svg>`,
  pin: `<svg class="icon icon-sm" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.5 6.5l2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2"/><circle cx="12" cy="12" r="2.5"/></svg>`
};

// ---------------- Services (expanded to 8; images sourced fresh, none reused from the old site) ----------------
const SERVICES = [
  { n: '01', slug: 'cockroach-control', name: 'Cockroach Control', img: 'cockroach-control-photo.webp',
    short: 'Gel-bait and residual spray treatment for kitchens, cafeterias and storage areas.',
    alt: 'Cockroach Control Service in Hyderabad',
    detail: 'Cockroaches spread fast in kitchens, drains and storage areas once they find a food or water source. Our technicians inspect the affected areas, identify entry points and nesting zones, and apply a targeted gel-bait and spray treatment that is safe for use around homes, restaurants and offices.',
    points: ['Odourless gel-bait treatment', 'Safe for kitchens and food-prep zones', 'Crack-and-crevice residual spray', 'Follow-up visit on request'],
    priceFrom: 1200, priceUnit: '1 BHK', prices: [1200, 1500, 1800, 2100] },
  { n: '02', slug: 'termite-control', name: 'Termite Control', img: 'termite-control-photo.webp',
    short: 'Pre- and post-construction anti-termite treatment with warranty.',
    alt: 'Termite Control Service in Hyderabad',
    detail: 'Termites cause structural damage long before it becomes visible, attacking wooden furniture, door frames, false ceilings and foundations. We run a soil and wood-structure inspection, then apply anti-termite treatment around the property perimeter and affected structures.',
    points: ['Pre- and post-construction treatment', 'Soil and wood-structure inspection', 'Perimeter barrier treatment', 'Written warranty with free re-treatment'],
    priceFrom: 2500, priceUnit: '1 BHK', prices: [2500, 3500, 4500, 5500] },
  { n: '03', slug: 'bed-bug-control', name: 'Bed Bug Control', img: 'bed-bug-control-photo.webp',
    short: 'Targeted treatment for mattresses, furniture and bedroom fittings.',
    alt: 'Bed Bug Control Service in Hyderabad',
    detail: 'Bed bugs hide in mattress seams, bed frames, sofas and cracks in furniture. We treat mattresses, furniture joints and skirting areas with a targeted residual spray, and advise on simple prep steps that make the treatment more effective.',
    points: ['Mattress, bed frame and sofa treatment', 'Residual spray for hiding spots', 'Child- and pet-safe formulations', 'Follow-up visit for severe cases'],
    priceFrom: 1500, priceUnit: '1 BHK', prices: [1500, 1800, 2100, 2400] },
  { n: '04', slug: 'mosquito-control', name: 'Mosquito Control', img: 'mosquito-control-photo.webp',
    short: 'Fogging and larvicide treatment for homes, offices and open compound areas.',
    alt: 'Mosquito Control Service in Hyderabad',
    detail: 'Mosquito activity usually comes from nearby stagnant water, drains or overgrown garden areas. We combine fogging and residual spraying around breeding and resting spots to bring down mosquito density indoors and in open compound areas.',
    points: ['Fogging and residual spray combination', 'Covers gardens, drains and compound walls', 'Suited for homes, offices and events', 'Recommended monthly for societies'],
    priceFrom: 1500, priceUnit: '1 BHK', prices: [1500, 2000, 2500, 3000] },
  { n: '05', slug: 'rodent-control', name: 'Rodent Control', img: 'rodent-control-photo.webp',
    short: 'Bait stations, trapping and entry-point sealing for homes and warehouses.',
    alt: 'Rodent Control Service in Hyderabad',
    detail: 'Rats and mice contaminate stored food, chew through wiring and spread quickly through kitchens and warehouses if left unchecked. We identify entry points and active runways, then place bait stations and traps suited to the property type.',
    points: ['Entry-point and runway identification', 'Tamper-proof bait stations', 'Safe placement for homes with kids/pets', 'Suited for kitchens, warehouses, offices'],
    priceFrom: 1200, priceUnit: '1 BHK', prices: [1200, 1500, 1800, 2100] },
  { n: '06', slug: 'ant-control', name: 'Ant Control', img: 'ant-control-photo.webp',
    short: 'Colony-targeted bait treatment for kitchen, garden and perimeter ant trails.',
    alt: 'Ant Control Service in Hyderabad',
    detail: 'Surface spraying alone rarely solves an ant problem since it does not reach the colony. We use bait-based treatment that worker ants carry back to the nest, clearing the colony at the root instead of just the visible trail.',
    points: ['Colony-elimination bait treatment', 'Indoor and garden perimeter coverage', 'Safe around food-prep areas', 'Effective on common black and red ants'],
    priceFrom: 1000, priceUnit: '1 BHK', prices: [1000, 1200, 1400, 1600] },
  { n: '07', slug: 'wood-borer-control', name: 'Wood Borer Control', img: 'wood-borer-control-photo.webp',
    short: 'Bore-hole injection treatment for furniture, doors and wooden structures.',
    alt: 'Wood Borer Control Service in Hyderabad',
    detail: 'Wood-boring beetles tunnel through furniture and structural wood, leaving fine powder trails behind. We inject treatment directly into bore holes to kill larvae inside the wood and apply a surface coating to prevent re-infestation.',
    points: ['Direct bore-hole injection', 'Furniture and door-frame treatment', 'Preventive surface coating', 'Warranty on treated furniture'],
    priceFrom: null, priceUnit: 'quoted after inspection' },
  { n: '08', slug: 'general-pest-control', name: 'General Pest Control', img: 'general-pest-control-photo.webp', contain: false,
    short: 'General pest treatment for common household pests, with pricing by home size.',
    alt: 'General Pest Control in Hyderabad',
    detail: 'Our technicians inspect the property and treat common household pest activity using a targeted plan. The service can be booked as a single visit for homes of different sizes. Ask our team about a separate annual maintenance plan if you need scheduled follow-up visits.',
    points: ['Inspection and targeted treatment', 'Covers common household pest activity', 'Price based on 1–4 BHK home size', 'Advice for preventing recurrence'],
    priceFrom: 1200, priceUnit: '1 BHK', prices: [1200, 1500, 1800, 2100] },
  { n: '09', slug: 'lizard-control', name: 'Lizard Control', icon: '🦎', img: 'lizard-control-photo.webp',
    short: 'Entry-point sealing and repellent treatment to keep geckos and lizards out of living spaces.',
    alt: 'Lizard Control Service in Hyderabad',
    detail: 'Lizards enter through gaps around windows, pipes and ventilation, usually drawn in by the insects they feed on. We combine insect control (removing their food source) with repellent application and entry-point sealing to reduce lizard activity indoors.',
    points: ['Entry-point and gap sealing', 'Repellent spray for walls and corners', 'Paired with insect control for lasting results', 'Safe for homes with kids and pets'],
    priceFrom: 1000, priceUnit: '1 BHK', prices: [1000, 1200, 1400, 1600] },
  { n: '10', slug: 'spider-control', name: 'Spider Control', icon: '🕷️', img: 'spider-control-photo.webp',
    short: 'Web removal and residual treatment for spiders in garages, storerooms and ceiling corners.',
    alt: 'Spider Control Service in Hyderabad',
    detail: 'Spiders build webs in undisturbed corners, garages, storerooms and false ceilings. We clear existing webs and egg sacs, then apply a residual treatment to commonly webbed areas to prevent regrowth.',
    points: ['Complete web and egg-sac removal', 'Residual treatment for ceilings and corners', 'Covers garages, storerooms and balconies', 'Follow-up visit for heavy infestations'],
    priceFrom: null, priceUnit: 'quoted after inspection' },
  { n: '11', slug: 'silverfish-control', name: 'Silverfish Control', icon: '🐛', img: 'silverfish-control-photo.webp',
    short: 'Targeted treatment for silverfish damaging books, wallpaper and stored documents.',
    alt: 'Silverfish Control Service in Hyderabad',
    detail: 'Silverfish thrive in damp, dark areas and feed on paper, book bindings, wallpaper paste and fabric. We treat storage areas, bookshelves and damp corners with a residual spray, and advise on moisture control to prevent recurrence.',
    points: ['Treats bookshelves, storage and damp corners', 'Protects documents, books and wallpaper', 'Moisture-control guidance included', 'Safe, low-odour application'],
    priceFrom: null, priceUnit: 'quoted after inspection' },
  { n: '12', slug: 'fly-control', name: 'Fly Control', icon: '🪰', img: 'fly-control-photo.webp',
    short: 'Fogging, UV trap placement and sanitation-based treatment for persistent fly problems.',
    alt: 'Fly Control Service in Hyderabad',
    detail: 'Flies breed quickly around kitchens, garbage areas and drains. We combine fogging, UV light trap placement and sanitation recommendations to bring down fly activity indoors and in outdoor dining or kitchen areas.',
    points: ['Fogging and residual treatment', 'UV light trap placement', 'Covers kitchens, drains and garbage areas', 'Suited for homes, restaurants and offices'],
    priceFrom: null, priceUnit: 'quoted after inspection' },
  { n: '13', slug: 'anti-termite-piping', name: 'Anti-Termite Piping System', icon: '🧱', img: 'anti-termite-piping-photo.webp',
    short: 'Reticulation piping installed during construction for long-term, re-treatable termite protection.',
    alt: 'Anti-Termite Piping System Installation in Hyderabad',
    detail: 'For new builds, a network of perforated pipes is laid into the foundation before flooring, connected to access points around the structure. This lets the soil barrier be topped up or re-treated for years without breaking the floor — a one-time investment that keeps termite protection renewable for the life of the building.',
    points: ['Installed before flooring during construction', 'Chemical barrier can be re-applied for years without digging', 'Covers the full foundation perimeter', 'Best suited for villas, gated communities and new commercial builds'],
    priceFrom: null, priceUnit: 'quoted after inspection' },
];

// ---------------- SERVICE PAGE EXTRA CONTENT (SEO: signs, prep, FAQs) ----------------
const SERVICE_EXTRA = {
  'cockroach-control': {
    signs: ['Cockroaches seen at night in the kitchen, sink or bathroom', 'Small dark droppings like pepper inside drawers and cabinets', 'Egg cases (small brown capsules) behind appliances', 'A musty, oily smell in kitchen cupboards'],
    prep: ['Clear kitchen counters and keep food in closed containers', 'Do not spray store-bought insecticide for 2–3 days before the visit, as it can make cockroaches avoid the gel', 'Avoid wiping the gel spots after treatment'],
    faqs: [
      ['Is cockroach gel treatment safe in the kitchen?', 'Yes. The gel is placed in small spots inside cracks, hinges and corners where cockroaches hide, not on open food surfaces, so it is suited to kitchens, restaurants and food-prep areas.'],
      ['Do I need to leave the house during cockroach treatment?', 'For gel-bait treatment you usually do not need to leave. If a residual spray is also used, our technician will tell you how long to keep the treated rooms closed.'],
      ['Why do I see more cockroaches right after treatment?', 'It is common to see cockroaches come out for a few days after treatment as the bait takes effect. Activity normally drops after that. If it does not, contact us for a follow-up visit.'],
    ],
  },
  'termite-control': {
    signs: ['Mud tubes on walls, along skirting or near the foundation', 'Hollow-sounding door frames, cupboards or wooden furniture', 'Small piles of wings near windows and lights after rain', 'Peeling paint or bubbling on walls and wooden surfaces'],
    prep: ['Note down every place where you have seen mud tubes or damaged wood', 'Clear space along walls and around wooden furniture so the team can drill and treat', 'Tell us if the building is under construction, as pre-construction treatment is done differently'],
    faqs: [
      ['What is the difference between pre- and post-construction termite treatment?', 'Pre-construction treatment is done on the soil before the flooring is laid, creating a barrier under the building. Post-construction treatment is for existing buildings and is done by drilling along walls and floors and injecting treatment into the soil and affected wood.'],
      ['Does termite treatment come with a warranty?', 'Yes. Termite treatment comes with a written warranty and free re-treatment if termites return within the warranty period. Ask our team for the warranty terms for your property.'],
      ['Can termites damage concrete buildings?', 'Termites do not eat concrete, but they travel through cracks and gaps in it to reach door frames, cupboards, false ceilings and furniture. That is why the treatment covers the soil and wall base, not just the wood.'],
    ],
  },
  'bed-bug-control': {
    signs: ['Itchy red bites in a line or cluster after sleeping', 'Small dark spots or blood stains on bedsheets and mattress seams', 'Live bugs or shed skins in mattress edges, bed joints or sofa folds', 'A sweet, musty smell in the bedroom in heavy cases'],
    prep: ['Wash bedsheets, pillow covers and curtains in hot water and dry them in the sun', 'Clear the area under the bed and empty bedside drawers', 'Keep mattresses and sofas accessible so seams and joints can be treated'],
    faqs: [
      ['How many visits does bed bug treatment need?', 'Light cases are often handled in one visit. Heavy infestations usually need a follow-up visit, because bed bug eggs can hatch after the first treatment.'],
      ['Do I have to throw away my mattress?', 'In most cases, no. The mattress seams, bed frame and furniture joints are treated directly. Our technician will tell you if any item is too badly infested to save.'],
      ['Is bed bug treatment safe for children and pets?', 'We use child- and pet-safe formulations. Our technician will tell you how long to keep children and pets out of the treated rooms.'],
    ],
  },
  'mosquito-control': {
    signs: ['Mosquitoes indoors during the day or evening', 'Stagnant water in pots, coolers, tanks, drains or construction areas', 'Overgrown garden areas or damp corners near the house', 'Frequent bites even with doors and windows closed'],
    prep: ['Empty stagnant water from pots, trays, coolers and buckets', 'Cover water tanks and storage drums', 'Keep windows closed during and just after fogging, as advised by the technician'],
    faqs: [
      ['How often should mosquito treatment be done?', 'For societies, offices and homes near open drains or gardens, monthly treatment is recommended, especially in the monsoon season.'],
      ['What is the difference between fogging and residual spray?', 'Fogging kills flying mosquitoes quickly. Residual spray stays on walls, drains and resting spots for longer and keeps working on mosquitoes that land there. We combine both for better results.'],
      ['Do you treat gated communities and apartments?', 'Yes. We treat homes, apartment blocks, gated communities, offices and event venues across Hyderabad.'],
    ],
  },
  'rodent-control': {
    signs: ['Droppings near food, in kitchen cabinets or along walls', 'Chewed wires, packets, doors or plastic pipes', 'Scratching sounds in the ceiling or walls at night', 'Grease marks and runways along walls and corners'],
    prep: ['Store food in closed containers and clear open waste', 'Note where you have seen droppings or chewed items', 'Keep kitchen and store-room areas accessible for bait station placement'],
    faqs: [
      ['Is rat control safe in a house with children and pets?', 'Yes. We use tamper-proof bait stations and place them where children and pets cannot reach them.'],
      ['How long does it take to get rid of rats?', 'It depends on the size of the property and how many rodents there are. Homes often need one visit plus follow-up checks; larger properties like warehouses may need several visits and entry-point sealing.'],
      ['Do you handle rodent control for restaurants and warehouses?', 'Yes. We treat homes, restaurants, kitchens, offices and warehouses, with bait stations and traps chosen for the property type.'],
    ],
  },
  'ant-control': {
    signs: ['Lines of ants on kitchen counters, walls or floors', 'Ants around sugar, sweets or pet food', 'Small soil piles near walls, tiles or the garden', 'Ants coming back a few days after spraying'],
    prep: ['Keep sweets, sugar and food in sealed containers', 'Do not spray insecticide on ant trails before the visit, because the bait works by ants carrying it back', 'Show the technician where ant trails start and end'],
    faqs: [
      ['Why do ants come back after spraying?', 'Spraying kills only the ants you see. The colony stays alive and sends more ants. Bait treatment is carried back to the nest by worker ants and clears the colony.'],
      ['Is ant bait safe near food?', 'Yes. The bait is placed in small amounts along trails and in cracks, away from open food, so it is safe around kitchens.'],
      ['Do you treat garden and outdoor ants?', 'Yes. The treatment covers indoor areas and the garden or building perimeter where ants enter.'],
    ],
  },
  'wood-borer-control': {
    signs: ['Fine powder (like sawdust) under furniture or door frames', 'Small round holes on wooden surfaces', 'Weak or crumbling wood in old furniture', 'New powder piles appearing after cleaning'],
    prep: ['Do not clean the powder piles before the visit, as they show active spots', 'Empty cupboards and drawers that need treatment', 'Keep the furniture accessible on all sides'],
    faqs: [
      ['Is wood borer the same as termite?', 'No. Wood borers are beetle larvae that tunnel inside wood and leave fine powder. Termites live in colonies in the soil and build mud tubes. The treatment for each is different.'],
      ['How is wood borer treated?', 'Treatment is injected directly into the bore holes to kill the larvae inside the wood, followed by a surface coating to prevent re-infestation.'],
      ['How much does wood borer treatment cost?', 'The price depends on how many pieces of furniture or wooden structures need treatment. We give a quote after a free inspection.'],
    ],
  },
  'general-pest-control': {
    signs: ['Cockroaches, ants, spiders or silverfish seen at home', 'Moving into a new home or flat', 'Pests seen in more than one room', 'Pest activity returning every few months'],
    prep: ['Clear kitchen counters and cover food and utensils', 'Move small items away from walls and corners', 'Tell the technician which pests you have seen and where'],
    faqs: [
      ['What pests does general pest control cover?', 'It covers common household pests such as cockroaches, ants, spiders and silverfish. Termites, bed bugs and rodents need their own treatments.'],
      ['How often should general pest control be done?', 'For most homes in Hyderabad, every three to six months is a good routine. Ask our team about an annual maintenance plan with scheduled visits.'],
      ['Do I need to leave the house during treatment?', 'Usually not for long. Our technician will tell you which rooms to keep closed and for how long, based on the treatment used.'],
    ],
  },
  'lizard-control': {
    signs: ['Lizards on walls and ceilings, especially near lights', 'Droppings with a white tip on floors and window sills', 'Many insects around lights at night, which attract lizards', 'Gaps around windows, pipes and AC lines'],
    prep: ['Note the rooms and windows where lizards are seen', 'Clear corners behind furniture and curtains', 'Keep windows accessible for gap checks'],
    faqs: [
      ['Does lizard control kill lizards?', 'The treatment focuses on keeping lizards away: repellent on walls and corners, sealing entry gaps and reducing the insects they feed on.'],
      ['Why do lizards keep coming inside?', 'Lizards follow insects. If there are many insects near lights and windows, lizards will come in. Combining insect control with repellent and gap sealing gives better results.'],
      ['Is the treatment safe at home?', 'Yes. The products are safe for homes with children and pets when used as directed by our technician.'],
    ],
  },
  'spider-control': {
    signs: ['Webs in ceiling corners, garages and storerooms', 'Egg sacs in corners or behind furniture', 'Webs coming back soon after cleaning', 'Many small insects, which spiders feed on'],
    prep: ['Do not remove webs before the visit, so active areas are easy to find', 'Clear storerooms and garages enough to reach corners', 'Point out balconies and false ceilings with webs'],
    faqs: [
      ['Will spiders come back after treatment?', 'The residual treatment on corners and ceilings helps stop webs from coming back. For heavy infestations, a follow-up visit is recommended.'],
      ['Do you remove the webs too?', 'Yes. We clear existing webs and egg sacs before applying the treatment.'],
      ['How much does spider control cost?', 'The price depends on the area and the level of infestation. We give a quote after a free inspection.'],
    ],
  },
  'silverfish-control': {
    signs: ['Small silver, fish-shaped insects in bathrooms, cupboards or bookshelves', 'Yellow stains or small holes in books, papers and clothes', 'Damage to wallpaper or photo albums', 'Damp, dark storage areas'],
    prep: ['Clear bookshelves and storage boxes so the corners can be treated', 'Point out damp areas such as bathrooms, store rooms and wardrobes', 'Keep important documents in sealed boxes'],
    faqs: [
      ['Are silverfish harmful?', 'Silverfish do not bite, but they damage books, papers, wallpaper and fabric, so it is better to treat them early.'],
      ['Why do silverfish keep coming back?', 'Silverfish like damp places. Reducing moisture in bathrooms, cupboards and store rooms, along with treatment, keeps them away.'],
      ['How much does silverfish control cost?', 'The price depends on the area to be treated. We give a quote after a free inspection.'],
    ],
  },
  'fly-control': {
    signs: ['Many flies in the kitchen or dining area', 'Flies near garbage bins, drains or outdoor kitchens', 'Small flies around fruit or waste', 'Flies returning daily even after cleaning'],
    prep: ['Empty and close garbage bins before the visit', 'Clean drains and wet areas if possible', 'Tell us if it is a home, restaurant or commercial kitchen'],
    faqs: [
      ['Do you install UV fly traps?', 'Yes. We place UV light traps where they work best, along with fogging and residual treatment.'],
      ['Is fly control suitable for restaurants?', 'Yes. We treat homes, restaurants, commercial kitchens and offices, and give sanitation advice to stop flies from breeding.'],
      ['How much does fly control cost?', 'The price depends on the property and the problem. We give a quote after a free inspection.'],
    ],
  },
  'anti-termite-piping': {
    signs: ['You are building a new house, villa or commercial building', 'The foundation and plinth work is done but flooring is not yet laid', 'You want termite protection that can be renewed without breaking floors', 'The site is in an area with known termite problems'],
    prep: ['Contact us before the flooring stage so the pipes can be laid in time', 'Share the building plan or plinth layout if available', 'Plan an accessible spot for the injection points around the building'],
    faqs: [
      ['When should the anti-termite piping system be installed?', 'It must be installed during construction, after the plinth work and before the flooring is laid. It cannot be fitted under a finished floor.'],
      ['How is it different from normal termite treatment?', 'Normal treatment is done once on the soil. With the piping system, the treatment can be pumped in again through the access points for years, without drilling or breaking the floor.'],
      ['How much does the piping system cost?', 'The price depends on the building size and layout. We give a quote after checking the site and plan.'],
    ],
  },
};

// Renders a service's photo, or — for services without a licensed photo yet
// (icon-based placeholders until real photos are provided) — a branded icon
// tile in its place, matching the original image's box so layout never shifts.
function serviceMedia(s, rel, cls, w, h) {
  if (s.img) {
    const photo = cls === 'service-card__img' ? s.img.replace('-photo.webp', '-wide.webp') : cls === 'gallery-item__media' ? (s.galleryImg || s.img) : s.img;
    if (s.galleryImg && photo === s.img) cls += " treatment-photo";
    return `<img src="${rel}assets/images/optimized/services/${photo}" alt="${s.alt}" class="${cls}" loading="lazy" width="${w}" height="${h}">`;
  }
  return `<div class="${cls} icon-placeholder" role="img" aria-label="${s.alt}"><span class="icon-placeholder__badge"><span class="icon-placeholder__emoji">${s.icon}</span></span></div>`;
}

// Informational showcase only — not a store. No prices, no cart, no fake
// reviews: these are the categories of products/equipment our technicians
// use during treatment, grouped by the pest they target, each linking to
// the related service and a WhatsApp enquiry.
const PRODUCTS = [
  { category: 'Cockroach', icon: '🪳', name: 'Gel Bait & Residual Spray', desc: 'Low-odour gel bait placed at harbourage points, paired with a residual spray for kitchens and storage areas.', relatedSlug: 'cockroach-control' },
  { category: 'Termite', icon: '🪵', name: 'Anti-Termite Soil Treatment', desc: 'Approved chemical barrier applied to soil and foundations, backed by a written warranty.', relatedSlug: 'termite-control' },
  { category: 'Termite', icon: '🧱', name: 'Reticulation Piping System', desc: 'Pre-installed pipe network for new builds, letting the termite barrier be re-applied for years without breaking the floor.', relatedSlug: 'anti-termite-piping' },
  { category: 'Rodent', icon: '🐀', name: 'Bait Stations & Glue Traps', desc: 'Tamper-resistant bait stations and glue traps placed along rodent runs, entry points and storage areas.', relatedSlug: 'rodent-control' },
  { category: 'Mosquito', icon: '🦟', name: 'Fogging & Larvicide Treatment', desc: 'Space fogging for adult mosquitoes plus larvicide treatment at breeding sources like drains and stagnant water.', relatedSlug: 'mosquito-control' },
  { category: 'Bed Bug', icon: '🛏️', name: 'Residual Spray & Steam Treatment', desc: 'Targeted spray and steam treatment for mattresses, bed frames and furniture joints where bed bugs hide.', relatedSlug: 'bed-bug-control' },
  { category: 'Ant', icon: '🐜', name: 'Colony Bait Treatment', desc: 'Bait formulated to be carried back to the colony, treating the nest rather than just visible trails.', relatedSlug: 'ant-control' },
  { category: 'Wood Borer', icon: '🪱', name: 'Injection & Surface Treatment', desc: 'Chemical injected into borer holes plus a surface coat to protect furniture, doors and wooden fittings.', relatedSlug: 'wood-borer-control' },
  { category: 'Lizard', icon: '🦎', name: 'Repellent Spray', desc: 'Repellent application for walls and corners, paired with entry-point sealing to reduce lizard activity.', relatedSlug: 'lizard-control' },
  { category: 'Fly', icon: '🪰', name: 'UV Light Trap', desc: 'UV trap installation for kitchens and dining areas, combined with residual spray and sanitation guidance.', relatedSlug: 'fly-control' },
  { category: 'General Pest', icon: '🛡️', name: 'General Pest Treatment Kit', desc: 'The combined products used for targeted general pest control visits. Scheduled maintenance is available separately.', relatedSlug: 'general-pest-control' },
];

const SECTORS = [
  { icon: '🏠', name: 'Residential Homes & Villas' },
  { icon: '🏢', name: 'Apartments & Gated Communities' },
  { icon: '💼', name: 'Offices & Corporate Buildings' },
  { icon: '🍽️', name: 'Restaurants, Hotels & Cafes' },
  { icon: '🏥', name: 'Hospitals & Healthcare Centers' },
  { icon: '🎓', name: 'Schools & Educational Institutions' },
  { icon: '📦', name: 'Warehouses & Godowns' },
  { icon: '🏭', name: 'Factories & Manufacturing Units' },
  { icon: '🛍️', name: 'Shopping Malls & Retail Outlets' },
  { icon: '🚧', name: 'Pre & Post Construction Sites' },
];

const WHY_US = [
  { t: 'Free Property Inspection', d: 'No-cost inspection and clear quote before any treatment begins.' },
  { t: 'Low-Odour, Safer Formulations', d: 'Treatments chosen to be mindful of homes with kids and pets wherever possible.' },
  { t: 'Fast Local Response', d: 'Based in Golconda Fort — quick turnaround across Hyderabad.' },
  { t: 'Written Service Warranty', d: 'Termite and major treatments backed by a warranty with free re-visits.' },
  { t: 'Trained In-House Technicians', d: 'Our own trained team handles every job, not outsourced contractors.' },
  { t: 'Residential & Commercial', d: 'From single homes to offices, restaurants and warehouses.' },
];

const PROCESS = [
  { n: '01', t: 'Book a Visit', d: 'Call, WhatsApp or fill the booking form with your pest issue and area.' },
  { n: '02', t: 'Free Inspection', d: 'Our technician inspects the property and identifies the extent of the problem.' },
  { n: '03', t: 'Clear Treatment Plan', d: 'You get a clear quote and treatment plan before any work starts.' },
  { n: '04', t: 'Safe Treatment', d: 'Treatment is carried out using approved, low-odour products.' },
  { n: '05', t: 'Follow-Up & Warranty', d: 'Scheduled follow-up visits as per the service warranty.' },
];

const PRICING = SERVICES.filter(s => s.prices);
const formatRupees = amount => `₹${amount.toLocaleString('en-IN')}`;
const bhkPriceRows = s => `<ul class="bhk-price-list" aria-label="${s.name} prices by home size">${s.prices.map((amount, index) => `<li><span>${index + 1} BHK</span><strong>${formatRupees(amount)}</strong></li>`).join('')}</ul>`;
const priceCard = s => `<div class="pricing-card">
  <div class="pricing-card__name">${s.name}</div>
  <div class="pricing-card__price">${formatRupees(s.prices[0])}<span> / 1 BHK</span></div>
  ${bhkPriceRows(s)}
  <a href="services/${s.slug}.html" class="btn btn--secondary-outline btn--full"><span>View Service</span></a>
</div>`;

// ---------------- Deep Cleaning (second service vertical, alongside pest control) ----------------
const CLEANING_SERVICES = [
  { slug: 'full-home-deep-cleaning', name: 'Full Home Deep Cleaning', icon: '🏠', category: 'Residential', img: 'full-home-deep-cleaning.webp',
    short: 'Room-by-room deep clean for apartments and independent houses — floors, fittings, switchboards and corners included.' },
  { slug: 'kitchen-deep-cleaning', name: 'Kitchen Deep Cleaning', icon: '🍳', category: 'Residential', img: 'kitchen-deep-cleaning.webp',
    short: 'Degreasing of chimneys, hobs, tiles and cabinets — cuts through built-up kitchen grime that routine wiping misses.' },
  { slug: 'bathroom-deep-cleaning', name: 'Bathroom Deep Cleaning', icon: '🚿', category: 'Residential', img: 'bathroom-deep-cleaning.webp',
    short: 'Descaling, mould and soap-scum removal for tiles, fittings and drains, finished with a sanitising wipe-down.' },
  { slug: 'sofa-carpet-mattress-cleaning', name: 'Sofa, Carpet & Mattress Cleaning', icon: '🛋️', category: 'Residential', img: 'sofa-carpet-cleaning.webp',
    short: 'Vacuum, shampoo and extraction cleaning for upholstery, carpets and mattresses — lifts dust mites, stains and odour.' },
  { slug: 'water-tank-cleaning', img: 'water-tank-cleaning.webp', name: 'Water Tank Cleaning', icon: '💧', category: 'Residential',
    short: 'Draining, scrubbing and sanitising of overhead and underground tanks to clear sediment and keep stored water safer.' },
  { slug: 'move-in-move-out-cleaning', name: 'Move-In / Move-Out Cleaning', icon: '📦', category: 'Residential', img: 'move-in-move-out-cleaning.webp',
    short: 'A full top-to-bottom clean before you move in, or a handover-ready clean before you move out.' },
  { slug: 'post-construction-cleaning', img: 'post-construction-cleaning.webp', name: 'Post-Construction Cleaning', icon: '🧱', category: 'Residential',
    short: 'Clears cement film, paint spots, dust and debris left behind after renovation or a new build, before first use.' },
  { slug: 'sump-and-balcony-cleaning', name: 'Sump & Balcony Cleaning', icon: '🪟', category: 'Residential', img: 'balcony-window-cleaning.webp',
    short: 'Exterior-facing clean for balconies, grilles, windows and sump areas that regular housekeeping tends to skip.' },
  { slug: 'office-corporate-cleaning', name: 'Office & Corporate Cleaning', icon: '🏢', category: 'Commercial',
    short: 'Scheduled or one-time deep cleaning for workstations, pantries, washrooms and common areas in offices.' },
  { slug: 'commercial-retail-cleaning', name: 'Commercial & Retail Space Cleaning', icon: '🏬', category: 'Commercial',
    short: 'Deep cleaning for shops, showrooms, restaurants and warehouses, scheduled around your business hours.' },
];

// Common cleaning problems, framed the same way as the pest "signs" section —
// a quick self-check, not a sales claim.
const CLEANING_PROBLEMS = [
  { code: 'GREASE', name: 'Kitchen Grease', icon: '🍳', sign: 'Sticky film on tiles, hobs and chimney filters that a quick wipe no longer removes.' },
  { code: 'MOULD', name: 'Bathroom Mould', icon: '🚿', sign: 'Dark patches in grout lines and corners, plus a musty smell that keeps coming back.' },
  { code: 'ODOUR', name: 'Sofa & Mattress Odour', icon: '🛋️', sign: 'A stale or musty smell in upholstery that air-freshener only covers up, not removes.' },
  { code: 'SCALE', name: 'Hard-Water Scale', icon: '💧', sign: 'White, chalky build-up on taps, showerheads and tank walls from Hyderabad\'s hard water.' },
  { code: 'DUST', name: 'Post-Renovation Dust', icon: '🧱', sign: 'Fine cement dust settling back onto surfaces for days after painting or construction work.' },
  { code: 'FLOOR', name: 'Tired Office Floors', icon: '🏢', sign: 'Carpets and floors looking dull between routine housekeeping, especially in high-footfall areas.' },
];

const CLEANING_PROCESS = [
  { n: '01', t: 'Book a Visit', d: 'Call, WhatsApp or fill the booking form with the space and cleaning service you need.' },
  { n: '02', t: 'Site Assessment', d: 'Our team checks the space and confirms the scope and a clear quote before starting.' },
  { n: '03', t: 'Deep Clean', d: 'Trained staff carry out the clean using the right equipment and solutions for each surface.' },
  { n: '04', t: 'Quality Check & Handover', d: 'A final walk-through with you before we call the job done.' },
];

const CLEANING_PRICING = [
  { name: 'Kitchen or Bathroom Deep Clean', price: 1499, unit: 'starting', desc: 'Single-room deep clean for degreasing, descaling and sanitising.',
    features: ['1 room covered', 'Degreasing / descaling', 'Sanitising wipe-down', 'Same-day slots on request'], highlight: false },
  { name: 'Full Home Deep Clean', price: 4999, unit: 'starting', desc: 'Our most-booked plan — a complete room-by-room clean for the whole home.',
    features: ['Every room covered', 'Kitchen & bathroom degreasing included', 'Sofa/carpet add-on available', 'Free re-visit for missed spots'], highlight: true, badge: 'Most Popular' },
  { name: 'Sofa, Carpet & Mattress', price: 599, unit: 'starting / item', desc: 'Vacuum, shampoo and extraction cleaning, priced per seat, item or sq.ft.',
    features: ['Fabric & leather handled', 'Stain-focused treatment', 'Low-moisture drying', 'Odour treatment included'], highlight: false },
  { name: 'Office / Commercial', price: null, unit: 'custom quote', desc: 'For offices, shops, restaurants and warehouses — one-time or scheduled contracts.',
    features: ['Site-specific scope & quote', 'After-hours scheduling available', 'GST invoicing on request', 'AMC contracts available'], highlight: false },
];

const CLEANING_FAQS = [
  ['What does a deep cleaning service actually include?', 'It covers everything a routine clean skips — degreasing kitchen surfaces, descaling bathroom fittings, cleaning behind and under furniture, light fixtures, switchboards, window tracks and skirting. The exact scope is confirmed with you after the site assessment.'],
  ['Are your cleaning products safe for kids and pets?', 'We use cleaning solutions chosen to be safe for daily households, and flag anything that needs extra ventilation or drying time before the space is used again.'],
  ['How long does a deep clean take?', 'A standard 2-3 BHK apartment typically takes 4-6 hours for a full home deep clean; single-room services like a kitchen or bathroom are usually done in 1.5-2.5 hours. Office and commercial jobs are scoped individually.'],
  ['Do you offer office or commercial cleaning contracts?', 'Yes — one-time deep cleans or scheduled AMC-style contracts for offices, shops, restaurants and warehouses, with after-hours scheduling available so it doesn\'t disrupt business.'],
  ['Is the price fixed, or does it depend on the space?', 'We share an indicative starting price upfront, then confirm the final quote after seeing the space (size, condition and any specific problem areas) — no surprise charges after the work starts.'],
  ['Can I book pest control and deep cleaning in the same visit?', 'Yes — many customers combine a General Pest Control visit with a Full Home Deep Clean. Mention both when you book and we\'ll coordinate the scheduling.'],
];

const BRANCHES = [
  { name: 'Golconda Fort (Main Office)', address: '9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008', mapQuery: '9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008' },
];

// Links to the local area landing pages (kept in sync with AREA_PAGES below).
const AREA_LINK_LIST = [['pest-control-golconda', 'Golconda'], ['pest-control-kukatpally', 'Kukatpally'], ['pest-control-miyapur', 'Miyapur'], ['pest-control-lb-nagar', 'LB Nagar'], ['pest-control-katora-houz', 'Katora Houz']];
const AREA_LINKS = rel => AREA_LINK_LIST.map(([slug, name]) => `<a href="${rel}${slug}.html">Pest control in ${name}</a>`).join(' · ');

const LOCALITIES = ['Golconda Chowrastha','Banjara Hills','Jubilee Hills','Gachibowli','Hitec City','Madhapur','Kukatpally','Secunderabad','Ameerpet','Begumpet','Dilsukhnagar','Mehdipatnam','Tolichowki','Manikonda','Kondapur','Charminar Area','Uppal','LB Nagar','Miyapur','Chandanagar','Bachupally','Alwal','Malkajgiri','Attapur','Nizampet','Shamshabad','Patancheru','Vanasthalipuram','Nagole','Kompally','Kothapet','Tarnaka','Habsiguda','Narsingi','Nanakramguda','Kokapet','Tellapur','Serilingampally','Rajendranagar','Falaknuma','Himayat Nagar','Khairatabad','Abids','Punjagutta','Somajiguda','Sainikpuri','Bowenpally','ECIL','Nacharam'];

// All 33 districts of Telangana — service outside core Hyderabad coverage
// is on request for larger bookings; confirm availability before promising a visit.
const TELANGANA_TOWNS = ['Rangareddy','Medchal-Malkajgiri','Sangareddy','Medak','Siddipet','Vikarabad','Nalgonda','Suryapet','Yadadri Bhuvanagiri','Warangal','Hanumakonda','Jangaon','Mahabubabad','Bhadradri Kothagudem','Khammam','Mahabubnagar','Nagarkurnool','Wanaparthy','Jogulamba Gadwal','Narayanpet','Nirmal','Nizamabad','Jagtial','Peddapalli','Rajanna Sircilla','Kamareddy','Adilabad','Kumuram Bheem Asifabad','Mancherial','Jayashankar Bhupalapally','Mulugu','Karimnagar'];

const FAQS = [
  ['What pest control services does GVR Pest Control provide?', 'We provide cockroach, termite, bed bug, mosquito, rodent, ant, wood borer and general pest control services for homes and businesses across Hyderabad.'],
  ['Do you offer a free inspection before treatment?', 'Yes. We inspect the property and share a clear treatment plan and quote before any work begins — there is no charge for the inspection visit.'],
  ['How soon can you send a technician?', 'For most areas inside Hyderabad we aim to schedule a visit within 24–48 hours. Mention if it is urgent when you call or WhatsApp us.'],
  ['Do you provide commercial pest control?', 'Yes — offices, restaurants, hospitals, schools, warehouses and other commercial sites, with scheduled or AMC-based plans.'],
  ['Do you offer Annual Maintenance Contracts (AMC)?', 'Yes. Ask us for a separate scheduled maintenance quote. The BHK prices shown on this site are for a general pest control visit.'],
  [`How can I contact GVR Pest Control?`, `Call <a href="tel:${PHONE_TEL}" class="text-link">${PHONE_DISPLAY}</a> or use the booking form to request a free inspection.`],
  ['Do you serve areas across Hyderabad and Telangana?', 'Yes, we serve customers across Hyderabad, and travel to all 33 districts of Telangana on request for larger bookings. Contact our team to confirm availability for your exact location.'],
];

// Early-warning signs, shown per pest so visitors can self-identify a problem
// before it's visible to the naked eye (general pest-biology facts, not
// GVR-specific claims).
const SIGNS = [
  { code: 'ROACH', name: 'Cockroach', icon: '🪳', sign: 'Grease trails near skirting boards, most active after dark.' },
  { code: 'TRMT', name: 'Termite', icon: '🪵', sign: 'Mud tubes on walls, or wood that sounds hollow when tapped.' },
  { code: 'ROD', name: 'Rodent', icon: '🐀', sign: 'Droppings in corners, chewed wiring, packaging or skirting.' },
  { code: 'BED', name: 'Bed Bug', icon: '🛏️', sign: 'Rust-coloured spotting along mattress seams and bed frames.' },
  { code: 'MOSQ', name: 'Mosquito', icon: '🦟', sign: 'Standing water nearby, bites worsening indoors around dusk.' },
  { code: 'ANT', name: 'Ant', icon: '🐜', sign: 'Visible trails to food, usually starting from the kitchen.' },
];

// Simple, honest comparison — not disparaging any specific brand, just
// explaining why a shop-bought spray alone often doesn't solve the problem.
const COMPARISON = [
  { label: 'Reaches the nest, not just visible pests', gvr: true, diy: false, diyNote: 'Rarely' },
  { label: 'Safer, low-odour application for homes with kids & pets', gvr: true, diy: null, diyNote: 'Depends on product' },
  { label: 'Follow-up visit if pests return', gvr: true, diy: false, diyNote: 'None' },
  { label: 'Identifies entry points & root cause', gvr: true, diy: false, diyNote: 'No' },
  { label: 'Clear quote before any work starts', gvr: true, diy: false, diyNote: 'N/A' },
];

const GUARANTEE_POINTS = [
  'Free re-inspection if the same pest problem reappears during the warranty window on covered treatments',
  'Low-odour, approved products — treated areas are safe to re-enter the same day as advised by the technician',
  'Clear written quote before any work starts — no surprise charges after the visit',
  'Service report shared after every visit, so there is a record of what was treated',
];

// Real 5-star Google reviews for GVR Pest Control (4.7★, 99 reviews),
// lightly cleaned up for spelling/punctuation only — wording and meaning
// are the reviewer's own. Pulled from the business's own Google listing.
const TESTIMONIALS = [
  { quote: 'The work of GVR Pest Control was stunning and they worked well. My friend suggested this pest control company, and I too suggest it.', name: 'Sai Rohit' },
  { quote: 'Very good service at a very affordable price.', name: 'Kareem M.' },
  { quote: 'Very good and prompt service.', name: 'Uttam Singh' },
  { quote: 'Very professional team and good response. 5 stars for the team.', name: 'K. Ramakrishna' },
  { quote: 'Very nice service.', name: 'Nani Swamy' },
  { quote: 'Cockroach service — super good service.', name: 'Suman Singh' },
];

const SERVICE_NAV_ICONS = {
  'cockroach-control': '🪳', 'termite-control': '🪵', 'bed-bug-control': '🛏️',
  'mosquito-control': '🦟', 'rodent-control': '🐀', 'ant-control': '🐜',
  'wood-borer-control': '🪱', 'general-pest-control': '🛡️',
};

function nav(rel, active) {
  const items = [
    ['Home', 'index.html'], ['About', 'about.html'], ['Services', 'services.html'],
    ['Cleaning', 'cleaning-services.html'],
    ['Products', 'products.html'], ['Gallery', 'gallery.html'], ['Sectors', 'sectors.html'],
    ['Pricing', 'pricing.html'], ['Contact Us', 'contact.html']
  ];
  const servicesDropdown = `
      <div class="nav-dropdown">
        ${SERVICES.map(s => `<a href="${rel}services/${s.slug}.html" class="nav-dropdown__item"><span class="nav-dropdown__icon">${s.icon || SERVICE_NAV_ICONS[s.slug] || '🛡️'}</span><span>${s.name}</span></a>`).join('')}
        <a href="${rel}services.html" class="nav-dropdown__item nav-dropdown__item--all"><span>View All Services</span><span aria-hidden="true">→</span></a>
      </div>`;
  const cleaningDropdown = `
      <div class="nav-dropdown">
        ${CLEANING_SERVICES.map(s => `<a href="${rel}cleaning-services.html#${s.slug}" class="nav-dropdown__item"><span class="nav-dropdown__icon">${s.icon}</span><span>${s.name}</span></a>`).join('')}
        <a href="${rel}cleaning-services.html" class="nav-dropdown__item nav-dropdown__item--all"><span>View All Cleaning Services</span><span aria-hidden="true">→</span></a>
      </div>`;
  const li = (label, href) => `<li class="${label==='Services'||label==='Cleaning'?'nav-item--has-dropdown':''}"><a href="${rel}${href}" class="nav-link${active===href?' active':''}">${label}</a>${label==='Services'?servicesDropdown:label==='Cleaning'?cleaningDropdown:''}</li>`;
  const mli = (label, href) => `<li><a href="${rel}${href}" class="mobile-nav__link${active===href?' active':''}">${label}</a></li>`;
  return {
    desktop: items.map(([l,h]) => li(l,h)).join('\n          '),
    mobile: items.map(([l,h]) => mli(l,h)).join('\n          ')
  };
}

function textLogo(rel, variant) {
  const cls = variant === 'footer' ? 'logo-img logo-img--footer' : variant === 'drawer' ? 'logo-img logo-img--drawer' : 'logo-img';
  return `<img src="${rel}assets/images/optimized/logo-lockup.webp" alt="GVR Pest Control" class="${cls}" loading="eager" width="320" height="343">`;
}

function head({ title, description, canonical, rel }) {
  return `<!DOCTYPE html>
<html lang="en" class="js-anim">
<head>
  <script async fetchpriority="low" src="https://www.googletagmanager.com/gtm.js?id=GTM-K84KTXPT"></script>
  <!-- Google Ads conversion tag — loads the real gtag.js library so the
       conversion calls in assets/js/script.js (call click + form submit)
       actually reach Google Ads, instead of only queuing into dataLayer. -->
  <script async fetchpriority="low" src="https://www.googletagmanager.com/gtag/js?id=AW-17058381185"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-17058381185');
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">

  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="GVR Pest Control">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://www.gvrpestcontrol.com/${canonical}">
${canonical === '' ? `  <link rel="preload" as="image" media="(max-width: 480px)" type="image/avif" href="${rel}assets/images/optimized/hero-mobile.avif" fetchpriority="high">
  <link rel="preload" as="image" media="(width > 480px)" href="${rel}assets/images/optimized/banner.webp" fetchpriority="high">\n` : ''}
  <link rel="icon" type="image/png" href="${rel}assets/images/optimized/logo.png">
  <link rel="apple-touch-icon" href="${rel}assets/images/optimized/logo.png">

  <meta property="og:type" content="website">
  <meta property="og:url" content="https://www.gvrpestcontrol.com/${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://www.gvrpestcontrol.com/assets/images/optimized/banner.webp">
  <meta property="og:image:width" content="1600">
  <meta property="og:image:height" content="1200">
  <meta property="og:locale" content="en_IN">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://www.gvrpestcontrol.com/assets/images/optimized/banner.webp">

  <script type="speculationrules">
    {"prefetch":[{"source":"document","where":{"or":[{"href_matches":"/services/*.html"},{"href_matches":"/booking.html"},{"href_matches":"/services.html"}]},"eagerness":"moderate"}]}
  </script>
  <meta name="theme-color" content="#927554">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap" rel="stylesheet"></noscript>

  <link rel="stylesheet" href="${rel}assets/css/style.css">
  <link rel="stylesheet" href="${rel}assets/css/brand-additions.css">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.gvrpestcontrol.com/#business",
    "name": "GVR Pest Control",
    "description": "Professional pest control services for homes, offices and commercial properties in Hyderabad.",
    "logo": "https://www.gvrpestcontrol.com/assets/images/optimized/logo.png",
    "image": "https://www.gvrpestcontrol.com/assets/images/optimized/banner.webp",
    "url": "https://www.gvrpestcontrol.com/",
    "telephone": "${PHONE_TEL}",
    "address": { "@type": "PostalAddress", "streetAddress": "9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple", "addressLocality": "Hyderabad", "addressRegion": "Telangana", "postalCode": "500008", "addressCountry": "IN" },
    "areaServed": { "@type": "City", "name": "Hyderabad" },
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "99" },
    "priceRange": "$$",
    "openingHoursSpecification": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "08:00", "closes": "20:00" }
  }
  </script>
</head>`;
}

function headerChrome(rel, active) {
  const n = nav(rel, active);
  return `<body>
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K84KTXPT" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>

  <aside class="top-bar" aria-label="Announcement Bar">
    <div class="container top-bar__inner">
      <div class="top-bar__location">
        <a href="tel:${PHONE_TEL}" class="top-bar__phone">${ICONS.phone} ${PHONE_DISPLAY}</a>
      </div>
      <div class="top-bar__cta">
        <a href="${WA_BASE}?text=Hello%20GVR%20Pest%20Control" class="top-bar__wa-icon" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">${ICONS.whatsapp}</a>
        <a href="${rel}booking.html" class="top-bar__book-btn"><span>Book Free Inspection</span></a>
      </div>
    </div>
  </aside>

  <header class="header" id="header">
    <div class="container header__inner">
      <a href="${rel}index.html" class="logo" aria-label="GVR Pest Control Homepage">${textLogo(rel)}</a>

      <nav class="nav-desktop" aria-label="Main Navigation">
        <ul class="nav-desktop__list">
          ${n.desktop}
        </ul>
      </nav>

      <div class="header__actions">
        <a href="tel:${PHONE_TEL}" class="btn btn--header-call" aria-label="Call Now">
          <span class="btn__icon-wrapper">${ICONS.phone}</span>
          <span class="btn__call-info"><span class="btn__call-label">Call Now</span><span class="btn__call-number">${PHONE_DISPLAY}</span></span>
        </a>
        <button class="hamburger-btn" id="hamburgerBtn" aria-label="Toggle Navigation Menu" aria-expanded="false" aria-controls="mobileNav">
          <span class="hamburger-btn__bar"></span><span class="hamburger-btn__bar"></span><span class="hamburger-btn__bar"></span>
        </button>
      </div>
    </div>

    <div class="mobile-nav" id="mobileNav" aria-hidden="true">
      <div class="mobile-nav__backdrop" id="mobileNavBackdrop"></div>
      <div class="mobile-nav__panel">
        <div class="mobile-nav__header">
          <a href="${rel}index.html" class="logo mobile-nav__logo" aria-label="GVR Pest Control Homepage">${textLogo(rel, 'drawer')}</a>
          <button class="mobile-nav__close" id="mobileNavClose" aria-label="Close Navigation Menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <ul class="mobile-nav__list">
          ${n.mobile}
          <li><a href="${rel}booking.html" class="mobile-nav__link">Book Free Inspection</a></li>
        </ul>
        <div class="mobile-nav__cta">
          <a href="tel:${PHONE_TEL}" class="btn btn--gold btn--full">${ICONS.phone}<span>Call: ${PHONE_DISPLAY}</span></a>
          <a href="${WA_BASE}?text=Hello%20GVR%20Pest%20Control" class="btn btn--whatsapp btn--full" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp Enquiry</span></a>
        </div>
      </div>
    </div>
  </header>

  <main>`;
}

function sectionTag(label, light) {
  return `<div class="section-tag${light ? ' section-tag--light' : ''}">${label}</div>`;
}

function footerAndChrome(rel, activeHref) {
  return `
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__col footer__col--brand">
          <a href="${rel}index.html" class="logo logo--footer" aria-label="GVR Pest Control Homepage">${textLogo(rel, 'footer')}</a>
          <p class="footer__text">Professional pest-control services for residential and commercial properties in Hyderabad.</p>
          <div class="footer__highlight-badge"><span class="badge-dot"></span><span>Serving All Hyderabad Locations</span></div>
        </div>

        <div class="footer__col">
          <h3 class="footer__title">Quick Links</h3>
          <ul class="footer__links">
            <li><a href="${rel}about.html">About</a></li>
            <li><a href="${rel}services.html">Pest Control Services</a></li>
            <li><a href="${rel}cleaning-services.html">Deep Cleaning Services</a></li>
            <li><a href="${rel}products.html">Products</a></li>
            <li><a href="${rel}sectors.html">Sectors We Serve</a></li>
            <li><a href="${rel}pricing.html">Pricing</a></li>
            <li><a href="${rel}branches.html">Branches</a></li>
            <li><a href="${rel}areas-we-serve.html">Areas We Serve</a></li>
            <li><a href="${rel}gallery.html">Gallery</a></li>
            <li><a href="${rel}faq.html">FAQs</a></li>
            <li><a href="${rel}booking.html">Book Free Inspection</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__title">Pest Services</h3>
          <ul class="footer__links">
            ${SERVICES.slice(0,6).map(s => `<li><a href="${rel}services/${s.slug}.html">${s.name}</a></li>`).join('\n            ')}
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__title">Contact</h3>
          <ul class="footer__contact-list">
            <li><div class="footer__contact-item">${ICONS.phone.replace('icon','icon icon-gold')}<a href="tel:${PHONE_TEL}" class="footer__phone-link">${PHONE_DISPLAY}</a></div></li>
            <li><div class="footer__contact-item">${ICONS.whatsapp.replace('icon','icon icon-gold')}<a href="${WA_BASE}?text=Hello%20GVR%20Pest%20Control" target="_blank" rel="noopener noreferrer" class="footer__phone-link">Chat on WhatsApp</a></div></li>
            <li><div class="footer__contact-item"><svg class="icon icon-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008</span></div></li>
            <li><div class="footer__contact-item"><svg class="icon icon-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><span>Monday &ndash; Sunday: 8:00 AM &ndash; 8:00 PM</span></div></li>
          </ul>
        </div>
      </div>

      <div class="footer__area-strip">
        <span class="footer__area-strip__label">Pest Control Across Hyderabad</span>
        <p class="footer__area-strip__list">${LOCALITIES.join(' &bull; ')}</p>
      </div>
      <div class="footer__area-strip">
        <span class="footer__area-strip__label">Serving Every District in Telangana</span>
        <p class="footer__area-strip__list">${TELANGANA_TOWNS.join(' &bull; ')}</p>
      </div>

      <div class="footer__bottom">
        <p class="footer__copyright">&copy; 2026 GVR Pest Control. All Rights Reserved.</p>${activeHref === 'index.html' ? `
        <p>Website by <a href="https://www.unitywebworks.com/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">UnityWebWorks</a></p>` : ''}
        <div class="footer__legal">
          <a href="${rel}privacy.html">Privacy Policy</a>
          <span class="divider">|</span>
          <a href="${rel}terms.html">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>

  <aside class="mobile-floating-bar" aria-label="Quick Action Buttons">
    <div class="mobile-floating-bar__grid">
      <a href="tel:${PHONE_TEL}" class="floating-btn floating-btn--call">
        <span class="floating-btn__icon-wrap floating-btn__icon-wrap--call">${ICONS.phone}</span>
        <span class="floating-btn__text"><span class="floating-btn__label">CALL NOW</span><span class="floating-btn__sub">${PHONE_DISPLAY}</span></span>
      </a>
      <a href="${WA_BASE}?text=Hello%20GVR%20Pest%20Control" class="floating-btn floating-btn--whatsapp" target="_blank" rel="noopener noreferrer">
        <span class="floating-btn__icon-wrap floating-btn__icon-wrap--wa">${ICONS.whatsapp}</span>
        <span class="floating-btn__text"><span class="floating-btn__label">WHATSAPP</span><span class="floating-btn__sub">Instant Chat</span></span>
      </a>
    </div>
  </aside>

  <a href="${WA_BASE}?text=Hello%20GVR%20Pest%20Control" class="desktop-whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat with GVR Pest Control on WhatsApp">
    <span class="desktop-whatsapp-float__icon"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true">${ICONS.whatsapp.match(/<path[^>]*>/)[0]}</svg></span>
    <span class="desktop-whatsapp-float__tooltip">Chat on WhatsApp</span>
  </a>

  <button class="back-to-top" id="backToTop" aria-label="Back to top of page">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
  </button>

  <script src="${rel}assets/js/script.js"></script>
</body>
</html>`;
}

function jsonLd(data) {
  return `
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>
`;
}

function page(rel, activeHref, { title, description, canonical, body }) {
  const html = head({ title, description, canonical, rel }) + headerChrome(rel, activeHref) + body + footerAndChrome(rel, activeHref);
  // The homepage canonical is "/", so internal links must not point at /index.html.
  return html.replace(/href="(?:\.\.\/)?index\.html"/g, 'href="/"');
}

const render = require('./delivery')(OUT);
function writeFile(rel, content) {
  content = render(rel, content);
  const full = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log('wrote', rel);
}

const statsStrip = `
    <section class="stats-strip" aria-label="Trust Stats">
      <div class="container stats-strip__grid">
        <div class="stat-item"><span class="stat-item__value">${ICONS.star}<span class="stat-item__number" data-count-to="4.7" data-decimals="1">0</span>★</span><span class="stat-item__label">Google Rating (99 reviews)</span></div>
        <div class="stat-item"><span class="stat-item__value"><span class="stat-item__number" data-count-to="15">0</span>+ Years</span><span class="stat-item__label">In Business</span></div>
        <div class="stat-item"><span class="stat-item__value"><span class="stat-item__number" data-count-to="10000">0</span>+</span><span class="stat-item__label">Customers Served</span></div>
        <div class="stat-item"><span class="stat-item__value"><span class="stat-item__number" data-count-to="100">0</span>%</span><span class="stat-item__label">Hyderabad Local Service</span></div>
      </div>
    </section>`;

const sectorsStripSection = `
    <section class="sectors-strip" aria-label="Sectors We Serve">
      <div class="sectors-strip__track">
        ${[...SECTORS, ...SECTORS].map(s => `<span class="sector-chip"><span class="sector-chip__icon">${s.icon}</span>${s.name}</span>`).join('')}
      </div>
    </section>`;

// ---------------- HOME ----------------
const homeBody = `
    <section class="hero hero--bg-banner" id="home">
      <div class="hero__bg-slides" aria-hidden="true">
        <div class="hero__bg-slide is-active hero__bg-first"></div>
        <div class="hero__bg-slide" data-slide="assets/images/optimized/banner-2.webp"></div>
        <div class="hero__bg-slide" data-slide="assets/images/optimized/banner-3.webp"></div>
      </div>
      <div class="hero__bg-overlay" aria-hidden="true"></div>
      <div class="hero__pattern" aria-hidden="true"></div>
      <div class="container hero__inner hero__inner--centered">
        <div class="hero__content hero__content--centered text-center">
          <div class="hero__badge hero__badge--dark"><span class="hero__badge-dot"></span><span>PEST CONTROL SERVICES IN HYDERABAD</span></div>
          <h1 class="hero__headline hero__headline--light">Professional Pest Control Services in <span class="highlight-gold">Hyderabad</span></h1>
          <p class="hero__copy hero__copy--light">Protect your home, office or business from cockroaches, termites, bed bugs and rodents — book a free inspection and get a clear plan before any work starts.</p>
          <div class="hero__actions hero__actions--centered">
            <a href="booking.html" class="btn btn--gold btn--lg">${ICONS.shield}<span>Book Free Inspection</span></a>
          </div>
          <div class="hero__trust-badges hero__trust-badges--centered">
            <div class="trust-badge trust-badge--light"><span class="trust-badge__icon trust-badge__icon--gold">✓</span><span>Free Inspection</span></div>
            <div class="trust-badge trust-badge--light"><span class="trust-badge__icon trust-badge__icon--gold">✓</span><span>Residential &amp; Commercial</span></div>
            <div class="trust-badge trust-badge--light"><span class="trust-badge__icon trust-badge__icon--gold">✓</span><span>4.7★ Rated on Google</span></div>
          </div>
        </div>
      </div>
    </section>

    ${statsStrip}
    ${sectorsStripSection}

    <section class="section services-section" id="services">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Complete Pest Control Services')}
          <h2 class="section-title">Our Pest Control Services</h2>
          <p class="section-subtitle">Practical, warranty-backed pest-control solutions for homes, workplaces and commercial properties.</p>
        </div>
        <div class="services-grid">
          ${SERVICES.map((s, i) => `
          <article class="service-card" data-service="${s.name}">
            <div class="service-card__media">
              ${serviceMedia(s, '', 'service-card__img', 400, 220)}
              <span class="service-card__number">${s.n}</span>
            </div>
            <div class="service-card__body">
              <h3 class="service-card__title">${s.name}</h3>
              <p class="service-card__desc">${s.short}</p>
              <div class="service-card__action"><a href="services/${s.slug}.html" class="service-card__link" aria-label="Learn more about ${s.name}"><span>Learn More<span class="sr-only"> about ${s.name}</span></span>${ICONS.arrow}</a></div>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section signs-section" id="signs" aria-label="Signs of a Pest Problem">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Spot It Early')}
          <h2 class="section-title">Six Signs Worth Checking For</h2>
          <p class="section-subtitle">Catch these early and treatment is quicker — before the problem spreads through the property.</p>
        </div>
        <div class="signs-grid">
          ${SIGNS.map(s => `
          <article class="sign-card">
            <div class="sign-card__icon">${s.icon}</div>
            <div class="sign-card__code">${s.code}</div>
            <h3 class="sign-card__name">${s.name}</h3>
            <p class="sign-card__desc">${s.sign}</p>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="cta-banner" aria-label="Quick Phone Consultation">
      <div class="cta-banner__pattern" aria-hidden="true"></div>
      <div class="container cta-banner__inner">
        <div class="cta-banner__content">
          <div class="cta-banner__tag">Fast Response • Hyderabad Local</div>
          <h2 class="cta-banner__title">Pests Taking Over Your Space?</h2>
          <p class="cta-banner__text">Book a free inspection and get a clear treatment plan today.</p>
        </div>
        <div class="cta-banner__actions"><a href="booking.html" class="btn btn--gold btn--lg"><span>Book Free Inspection</span></a></div>
      </div>
    </section>

    <section class="section pest-showcase" id="pest-showcase" aria-label="Pests We Protect You From">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('12 Pests, One Call')}
          <h2 class="section-title">Pests We Protect You From</h2>
          <p class="section-subtitle">Every treatment GVR Pest Control carries out across Hyderabad and Telangana, at a glance.</p>
        </div>
        <div class="pest-showcase__grid">
          ${SERVICES.map((s, i) => `
          <a href="services/${s.slug}.html" class="pest-showcase__item" style="--float-delay:${(i % 6) * 0.35}s">
            <span class="pest-showcase__icon">${s.icon || SERVICE_NAV_ICONS[s.slug] || '🛡️'}</span>
            <span class="pest-showcase__name">${s.name}</span>
          </a>`).join('')}
        </div>
      </div>
    </section>

    <section class="section why-section" id="why-us-teaser">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('The GVR Advantage')}
          <h2 class="section-title">Why Hyderabad Customers Choose GVR</h2>
        </div>
        <div class="why-grid">
          ${WHY_US.slice(0,3).map(w => `<article class="feature-card"><div class="feature-card__icon-box">${ICONS.shield}</div><h3 class="feature-card__title">${w.t}</h3><p class="feature-card__desc">${w.d}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section comparison-section" id="comparison" aria-label="Professional Treatment vs DIY Spray">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('The Honest Comparison')}
          <h2 class="section-title">Professional Treatment vs. a Shop-Bought Spray</h2>
          <p class="section-subtitle">A spray kills what you can see. It rarely reaches the nest — which is where the problem actually lives.</p>
        </div>
        <div class="comparison-table-wrap">
          <table class="comparison-table">
            <thead>
              <tr><th>What Matters</th><th class="comparison-table__gvr-col">GVR Pest Control</th><th>DIY Spray</th></tr>
            </thead>
            <tbody>
              ${COMPARISON.map(c => `
              <tr>
                <td>${c.label}</td>
                <td class="comparison-table__gvr-col">${c.gvr === true ? '<span class="comparison-check">✓</span>' : c.gvr === false ? '<span class="comparison-cross">✕</span>' : '—'}</td>
                <td>${c.diy === true ? '<span class="comparison-check">✓</span>' : c.diy === false ? '<span class="comparison-cross">✕</span>' : c.diyNote}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="section-footer-cta text-center" style="margin-top:2rem;"><a href="tel:${PHONE_TEL}" class="btn btn--primary">${ICONS.phone}<span>Skip the Guesswork — Call ${PHONE_DISPLAY}</span></a></div>
      </div>
    </section>

    <section class="section guarantee-section" id="guarantee" aria-label="Our Guarantee">
      <div class="container guarantee__grid">
        <div class="guarantee__visual" aria-hidden="true">${ICONS.shield}</div>
        <div class="guarantee__content">
          ${sectionTag('Our Promise', true)}
          <h2 class="section-title">If It Doesn't Work, We Come Back.</h2>
          <p class="section-desc">Every treatment comes with a clear, written commitment — not just a verbal assurance.</p>
          <ul class="guarantee__list">
            ${GUARANTEE_POINTS.map(g => `<li><span class="guarantee__tick">✓</span><span>${g}</span></li>`).join('')}
          </ul>
          <div class="guarantee__cta"><a href="booking.html" class="btn btn--gold">${ICONS.shield}<span>Book Free Inspection</span></a></div>
        </div>
      </div>
    </section>

    <section class="section" id="pricing-teaser">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Transparent Pricing')}
          <h2 class="section-title">Simple, Upfront Pricing</h2>
          <p class="section-subtitle">Pest treatment prices by home size. Confirm the scope and final quote before booking.</p>
        </div>
        <div class="pricing-grid">
          ${PRICING.map(priceCard).join('')}
        </div>
        <p class="pricing-note">Prices shown cover the listed home sizes. Treatment scope and any additional work are confirmed before booking.</p>
      </div>
    </section>

    <section class="section testimonials-section" id="testimonials" aria-label="Customer Reviews">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Customer Reviews')}
          <h2 class="section-title">What Hyderabad Customers Say</h2>
          <p class="section-subtitle">4.7★ on Google — real reviews from real customers</p>
        </div>
      </div>
      <div class="testimonials-marquee" aria-label="Scrolling customer reviews">
        <div class="testimonials-track">
          ${TESTIMONIALS.concat(TESTIMONIALS).map(t => `
          <article class="testimonial-card">
            <div class="testimonial-card__stars">★★★★★</div>
            <p class="testimonial-card__quote">&ldquo;${t.quote}&rdquo;</p>
            <div class="testimonial-card__author">${t.name} <span class="testimonial-card__source">— Google Review</span></div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="home-faq" aria-label="Frequently Asked Questions">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Got Questions?')}
          <h2 class="section-title">Pest Control FAQs</h2>
          <p class="section-subtitle">The questions we hear most.</p>
        </div>
        <div class="faq-accordion" id="homeFaqAccordion">
          ${FAQS.slice(0, 5).map(([q,a]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${a}</p></div></div>
          </div>`).join('')}
        </div>
        <div class="section-footer-cta text-center" style="margin-top:2rem;"><a href="faq.html" class="btn btn--secondary-outline"><span>View All FAQs</span>${ICONS.arrow}</a></div>
      </div>
    </section>

    <section class="final-cta" aria-label="Final Conversion Banner">
      <div class="container final-cta__inner">
        <div class="final-cta__content text-center">
          <h2 class="final-cta__title">Don't Let Pest Problems Grow</h2>
          <p class="final-cta__text">Book a free pest inspection with GVR today.</p>
          <div class="final-cta__buttons">
            <a href="booking.html" class="btn btn--gold btn--lg"><span>Book Free Inspection</span></a>
          </div>
        </div>
      </div>
    </section>
`;
writeFile('index.html', page('', 'index.html', {
  title: 'Pest Control Services in Hyderabad | GVR Pest Control',
  description: 'Professional cockroach, termite, bed bug, mosquito and rodent control in Hyderabad for homes and businesses. Book a free inspection today.',
  canonical: '', body: homeBody
}));

// ---------------- ABOUT (with founder section) ----------------
const aboutBody = `
    <section class="section about-section" style="padding-top:3rem;">
      <div class="container">
        <div class="about__grid">
          <div class="about__visual"><div class="about__image-card"><img src="assets/images/optimized/founder-portrait.webp" alt="Ganta Raju, Founder of GVR Pest Control" class="about__img" loading="lazy" width="640" height="480"></div></div>
          <div class="about__content">
            ${sectionTag('About GVR Pest Control')}
            <h1 class="section-title">About GVR Pest Control</h1>
            <p class="section-desc about__lead">GVR Pest Control provides professional pest-control services for homes, offices, shops and commercial properties across Hyderabad.</p>
            <p class="about__paragraph">Our focus is simple — understand the pest problem, provide the right treatment approach and help customers maintain a cleaner, healthier, pest-free environment, backed by a free inspection and a clear quote before any work begins.</p>
            <div class="about__cta-wrap"><a href="booking.html" class="btn btn--primary">${ICONS.shield}<span>Book a Free Inspection</span></a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="founder" style="padding-top:0;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Meet the Team')}
          <h2 class="section-title">Led By Someone Who Knows Hyderabad's Pest Problems</h2>
        </div>
        <div class="founder-card">
          <img src="assets/images/optimized/team/ganta-raju.webp" alt="Ganta Raju, Founder of GVR Pest Control" class="founder-card__avatar" loading="lazy" width="92" height="92">
          <div>
            <div class="founder-card__name">Ganta Raju</div>
            <div class="founder-card__title">Founder, GVR Pest Control</div>
            <p class="founder-card__text">With over 15 years in the pest control industry, Ganta Raju founded GVR Pest Control to bring honest, warranty-backed treatment to Hyderabad homes and businesses — built on a simple rule: diagnose the real problem first, then treat it properly, with no shortcuts.</p>
            <div class="founder-card__stats">
              <div class="founder-card__stat"><span class="founder-card__stat-icon">${ICONS.star}</span><span>15+ Years Experience</span></div>
              <div class="founder-card__stat"><span class="founder-card__stat-icon">${ICONS.shield}</span><span>10,000+ Customers Served</span></div>
              <div class="founder-card__stat"><span class="founder-card__stat-icon">✓</span><span>Hands-On, Licensed Operator</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section why-section" id="why-us">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('The GVR Pest Control Advantage')}
          <h2 class="section-title">Why Hyderabad Customers Choose GVR Pest Control</h2>
          <p class="section-subtitle">Reliable, responsive and practical pest solutions tailored to your requirements.</p>
        </div>
        <div class="why-grid">
          ${WHY_US.map(w => `<article class="feature-card"><div class="feature-card__icon-box">${ICONS.shield}</div><h3 class="feature-card__title">${w.t}</h3><p class="feature-card__desc">${w.d}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section process-section" id="process">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('How It Works')}
          <h2 class="section-title">Our Simple Pest Control Process</h2>
        </div>
        <div class="process-steps">
          ${PROCESS.map((p,i) => `
          <article class="process-step">
            <div class="process-step__node"><span class="process-step__number">${p.n}</span>${i<PROCESS.length-1?'<div class="process-step__line" aria-hidden="true"></div>':''}</div>
            <div class="process-step__body"><span class="process-step__label">Step ${p.n}</span><h3 class="process-step__title">${p.t}</h3><p class="process-step__desc">${p.d}</p></div>
          </article>`).join('')}
        </div>
      </div>
    </section>
`;
writeFile('about.html', page('', 'about.html', {
  title: 'About Us | GVR Pest Control Hyderabad',
  description: 'Learn about GVR Pest Control, our founder, why Hyderabad customers choose us, and our simple pest control process.',
  canonical: 'about.html', body: aboutBody
}));

// ---------------- SERVICES HUB ----------------
const servicesBody = `
    <section class="section services-section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Comprehensive Protection')}
          <h1 class="section-title">Our Pest Control Services</h1>
          <p class="section-subtitle">Practical pest-control solutions for homes, workplaces and commercial properties across Hyderabad.</p>
        </div>
        <h2 class="sr-only">All pest control services</h2>
        <div class="services-grid">
          ${SERVICES.map((s, i) => `
          <article class="service-card" data-service="${s.name}">
            <div class="service-card__media">${i === 0 ? serviceMedia(s, '', 'service-card__img', 400, 220).replace('loading="lazy"', 'loading="eager" fetchpriority="high"') : serviceMedia(s, '', 'service-card__img', 400, 220)}<span class="service-card__number">${s.n}</span></div>
            <div class="service-card__body">
              <h3 class="service-card__title">${s.name}</h3>
              <p class="service-card__desc">${s.short}</p>
              <p style="font-weight:700;color:var(--color-secondary);margin-bottom:.6rem;">${s.prices ? `${formatRupees(s.priceFrom)} / 1 BHK` : 'Request a quote'}</p>
              <div class="service-card__action"><a href="services/${s.slug}.html" class="service-card__link"><span>View Details</span>${ICONS.arrow}</a></div>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>
`;
writeFile('services.html', page('', 'services.html', {
  title: 'All Pest Control Services &amp; Treatments | GVR Hyderabad',
  description: 'Cockroach, termite, bed bug, mosquito, rodent, ant, wood borer and general pest control services for homes and businesses in Hyderabad.',
  canonical: 'services.html', body: servicesBody + jsonLd({
    '@type': 'ItemList', name: 'Pest Control Services in Hyderabad',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem', position: i + 1, name: s.name, url: `https://www.gvrpestcontrol.com/services/${s.slug}.html`
    }))
  })
}));

// ---------------- DEEP CLEANING HUB ----------------
const cleaningBody = `
    <section class="section services-section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Residential & Commercial Deep Cleaning')}
          <h1 class="section-title">Deep Cleaning Services</h1>
          <p class="section-subtitle">A thorough, scheduled clean for homes, offices and commercial spaces across Hyderabad — the same GVR team you already trust for pest control.</p>
        </div>

        <h2 class="section-title" style="font-size:1.4rem;margin:2rem 0 1.25rem;">For Your Home</h2>
        <div class="services-grid">
          ${CLEANING_SERVICES.filter(s => s.category === 'Residential').map(s => `
          <article class="service-card" id="${s.slug}" data-service="${s.name}">
            <div class="service-card__media">
              ${s.img ? `<img src="assets/images/optimized/cleaning/${s.img}" alt="${s.name} in Hyderabad" class="service-card__img" loading="lazy" width="640" height="480">` : `<div class="service-card__img icon-placeholder" role="img" aria-label="${s.name}"><span class="icon-placeholder__badge"><span class="icon-placeholder__emoji">${s.icon}</span></span></div>`}
              <span class="service-card__number">RES</span>
            </div>
            <div class="service-card__body">
              <h3 class="service-card__title">${s.name}</h3>
              <p class="service-card__desc">${s.short}</p>
              <div class="service-card__action"><a href="${WA_BASE}?text=${encodeURIComponent('Hi GVR Pest Control, I want to book ' + s.name + '.')}" class="service-card__link" target="_blank" rel="noopener noreferrer"><span>Enquire</span>${ICONS.arrow}</a></div>
            </div>
          </article>`).join('')}
        </div>

        <h2 class="section-title" style="font-size:1.4rem;margin:3rem 0 1.25rem;">For Your Business</h2>
        <div class="services-grid">
          ${CLEANING_SERVICES.filter(s => s.category === 'Commercial').map(s => `
          <article class="service-card" id="${s.slug}" data-service="${s.name}">
            <div class="service-card__media">
              <div class="service-card__img icon-placeholder" role="img" aria-label="${s.name}"><span class="icon-placeholder__badge"><span class="icon-placeholder__emoji">${s.icon}</span></span></div>
              <span class="service-card__number">OFC</span>
            </div>
            <div class="service-card__body">
              <h3 class="service-card__title">${s.name}</h3>
              <p class="service-card__desc">${s.short}</p>
              <div class="service-card__action"><a href="${WA_BASE}?text=${encodeURIComponent('Hi GVR Pest Control, I want to enquire about ' + s.name + '.')}" class="service-card__link" target="_blank" rel="noopener noreferrer"><span>Enquire</span>${ICONS.arrow}</a></div>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="book" style="padding-top:1rem;">
      <div class="container">
        <div style="max-width:640px;margin:0 auto;">
          <div class="contact-form-wrapper">
            <div class="form-card">
              <h3 class="form-card__title">Book a Deep Cleaning Visit</h3>
              <p class="form-card__subtitle">Fill in your details below and our team will confirm a slot and a clear quote.</p>
              <form id="leadForm" class="lead-form" novalidate data-source="booking">
                <div class="hp-field" aria-hidden="true">
                  <label for="website">Leave this field empty</label>
                  <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
                </div>
                <div class="form-group">
                  <label for="fullName" class="form-label">Full Name <span class="required">*</span></label>
                  <input type="text" id="fullName" name="fullName" class="form-input" placeholder="e.g. Ramesh Kumar" required>
                  <span class="form-error" id="fullNameError">Please enter your full name.</span>
                </div>
                <div class="form-group">
                  <label for="phoneNumber" class="form-label">Phone Number <span class="required">*</span></label>
                  <div class="phone-input-wrapper"><span class="phone-prefix">+91</span><input type="tel" id="phoneNumber" name="phoneNumber" class="form-input form-input--phone" placeholder="91545 66701" maxlength="10" required></div>
                  <span class="form-error" id="phoneNumberError">Please enter a valid 10-digit mobile number.</span>
                </div>
                <div class="form-group">
                  <label for="serviceRequired" class="form-label">Cleaning Service Required <span class="required">*</span></label>
                  <select id="serviceRequired" name="serviceRequired" class="form-select" required>
                    <option value="" disabled selected>Select a Service</option>
                    ${CLEANING_SERVICES.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
                  </select>
                  <span class="form-error" id="serviceRequiredError">Please select a service.</span>
                </div>
                <div class="form-group">
                  <label for="message" class="form-label">Property Type / Address Details</label>
                  <textarea id="message" name="message" class="form-textarea" rows="3" placeholder="e.g. 3BHK apartment in Kondapur, or office in Gachibowli..."></textarea>
                </div>
                <button type="submit" class="btn btn--gold btn--full btn--submit" id="leadFormSubmitBtn">${ICONS.sparkle}<span class="btn__text">Submit Booking Request</span></button>
                <p class="form-privacy-note">🔒 Your information is confidential and used only for your cleaning enquiry.</p>
              </form>
              <div id="formSuccessMessage" class="form-success-box" style="display: none;">
                <div class="form-success-box__icon">✓</div><h4>Booking Request Received!</h4>
                <p class="form-success-box__default-msg">Your booking is saved and our team has been notified — we'll call or WhatsApp you shortly to confirm the slot.</p>
                <p class="form-success-box__fallback-msg">We couldn't reach our booking system just now, so we're opening WhatsApp with your details instead — our team will confirm from there.</p>
                <div class="form-success-box__actions">
                  <a id="successWhatsAppBtn" href="#" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Message Us on WhatsApp</span></a>
                  <button type="button" id="resetFormBtn" class="btn btn--secondary-outline btn--sm">Edit / New Form</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section signs-section" aria-label="Common Cleaning Problems">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Problems We Fix')}
          <h2 class="section-title">When It's Time for a Deep Clean</h2>
        </div>
        <div class="signs-grid">
          ${CLEANING_PROBLEMS.map(s => `
          <article class="sign-card">
            <div class="sign-card__icon">${s.icon}</div>
            <div class="sign-card__code">${s.code}</div>
            <h3 class="sign-card__name">${s.name}</h3>
            <p class="sign-card__desc">${s.sign}</p>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section process-section" id="cleaning-process">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('How It Works')}
          <h2 class="section-title">Our Deep Cleaning Process</h2>
        </div>
        <div class="process-steps">
          ${CLEANING_PROCESS.map((p,i) => `
          <article class="process-step">
            <div class="process-step__node"><span class="process-step__number">${p.n}</span>${i<CLEANING_PROCESS.length-1?'<div class="process-step__line" aria-hidden="true"></div>':''}</div>
            <div class="process-step__body"><span class="process-step__label">Step ${p.n}</span><h3 class="process-step__title">${p.t}</h3><p class="process-step__desc">${p.d}</p></div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="cleaning-pricing">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Transparent Pricing')}
          <h2 class="section-title">Simple, Upfront Pricing</h2>
          <p class="section-subtitle">Indicative starting prices — final quote confirmed after the site assessment.</p>
        </div>
        <div class="pricing-grid">
          ${CLEANING_PRICING.map(p => `
          <div class="pricing-card${p.highlight?' pricing-card--highlight':''}">
            ${p.badge?`<span class="pricing-card__badge">${p.badge}</span>`:''}
            <div class="pricing-card__name">${p.name}</div>
            <div class="pricing-card__price">${p.price?`₹${p.price}`:'Custom'}<span> / ${p.unit}</span></div>
            <p class="pricing-card__desc">${p.desc}</p>
            <ul class="pricing-card__features">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
            <a href="${p.price?`${WA_BASE}?text=${encodeURIComponent('Hi GVR Pest Control, I want to book the '+p.name+' plan.')}`:'contact.html'}" class="btn ${p.highlight?'btn--gold':'btn--secondary-outline'} btn--full" target="${p.price?'_blank':'_self'}" rel="noopener noreferrer"><span>${p.price?'Enquire on WhatsApp':'Get Custom Quote'}</span></a>
          </div>`).join('')}
        </div>
        <p class="pricing-note">Prices shown are indicative starting rates and vary by space size and condition — confirmed in writing after the site assessment.</p>
      </div>
    </section>

    <section class="section" id="cleaning-faq" aria-label="Deep Cleaning FAQs">
      <div class="container">
        <div class="section-header text-center">${sectionTag('Got Questions?')}<h2 class="section-title">Deep Cleaning FAQs</h2></div>
        <div class="faq-accordion">
          ${CLEANING_FAQS.map(([q,a]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${a}</p></div></div>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="cta-banner" aria-label="Quick Phone Consultation">
      <div class="cta-banner__pattern" aria-hidden="true"></div>
      <div class="container cta-banner__inner">
        <div class="cta-banner__content">
          <div class="cta-banner__tag">Fast Response • Hyderabad Local</div>
          <h2 class="cta-banner__title">Ready for a Deep Clean?</h2>
          <p class="cta-banner__text">Tell us the space and service — we'll confirm a slot and a clear quote.</p>
        </div>
        <div class="cta-banner__actions"><a href="${WA_BASE}?text=${encodeURIComponent('Hi GVR Pest Control, I want to book a deep cleaning service.')}" class="btn btn--gold btn--lg" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Book on WhatsApp</span></a></div>
      </div>
    </section>
`;
writeFile('cleaning-services.html', page('', 'cleaning-services.html', {
  title: 'Deep Cleaning Services in Hyderabad | GVR Pest Control',
  description: 'Home and office deep cleaning in Hyderabad — kitchen, bathroom, sofa, carpet, mattress and water tank cleaning. Clear pricing, free site assessment.',
  canonical: 'cleaning-services.html', body: cleaningBody
}));

// FAQ list for a service page: a price question built from the real price list, then the service's own FAQs.
function serviceFaqs(s) {
  const extra = SERVICE_EXTRA[s.slug];
  const priceQ = [`How much does ${s.name.toLowerCase()} cost in Hyderabad?`,
    s.prices
      ? `${s.name} at GVR Pest Control starts at ${formatRupees(s.prices[0])} for a 1 BHK home. ${s.prices.map((a, i) => `${i + 1} BHK: ${formatRupees(a)}`).join(', ')}. Larger homes and commercial properties are quoted after a free inspection.`
      : `${s.name} is priced after a free inspection, because the cost depends on the size of the property and the level of the problem. Call or WhatsApp 91545 66701 to book the inspection.`];
  return [priceQ, ...extra.faqs];
}

function serviceExtraSections(s) {
  const extra = SERVICE_EXTRA[s.slug];
  const lower = s.name.toLowerCase();
  const list = items => `<ul class="benefit-list">${items.map(p => `<li class="benefit-item"><span class="benefit-item__check">✓</span><span>${p}</span></li>`).join('')}</ul>`;
  return `
    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <div class="about__grid">
          <div class="about__content">
            <h2 class="section-title" style="font-size:1.5rem;">Signs You Need ${s.name}</h2>
            ${list(extra.signs)}
          </div>
          <div class="about__content">
            <h2 class="section-title" style="font-size:1.5rem;">How to Prepare for the Visit</h2>
            ${list(extra.prep)}
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">How Our ${s.name} Service Works</h2>
        </div>
        <div class="process-steps">
          ${PROCESS.map((p, i) => `
          <article class="process-step">
            <div class="process-step__node"><span class="process-step__number">${p.n}</span>${i < PROCESS.length - 1 ? '<div class="process-step__line" aria-hidden="true"></div>' : ''}</div>
            <div class="process-step__body"><span class="process-step__label">Step ${p.n}</span><h3 class="process-step__title">${p.t}</h3><p class="process-step__desc">${p.d}</p></div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section telangana-section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;">${s.name} Across Hyderabad</h2>
        <p class="about__paragraph">We provide ${lower} for homes, apartments, offices, restaurants and commercial properties across Hyderabad and Secunderabad, including:</p>
        <div class="localities__chips">${LOCALITIES.slice(0, 24).map(l => `<span class="chip">${l}</span>`).join('')}</div>
        <p class="localities__note">Area pages: ${AREA_LINKS('../')}</p>
        <p class="localities__note"><a href="../areas-we-serve.html">See all areas we serve</a> · Call or WhatsApp <a href="tel:${PHONE_TEL}">91545 66701</a> to check a slot in your area.</p>
      </div>
    </section>

    <section class="section faq-section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;margin-bottom:1.25rem;">${s.name} FAQs</h2>
        <div class="faq-accordion">
          ${serviceFaqs(s).map(([q, a]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${a}</p></div></div>
          </div>`).join('')}
        </div>
        <p class="about__paragraph" style="margin-top:1.25rem;">More questions? Read our <a href="../faq.html">full FAQ</a> or see <a href="../pricing.html">all prices</a>.</p>
      </div>
    </section>`;
}

// ---------------- SERVICE DETAIL PAGES ----------------
SERVICES.forEach((s, idx) => {
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const body = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="about__grid">
          <div class="about__visual"><div class="about__image-card">${serviceMedia(s, '../', 'about__img', 600, 420)}</div></div>
          <div class="about__content">
            ${sectionTag('Service ' + s.n + ' of ' + String(SERVICES.length).padStart(2, '0'))}
            <h1 class="section-title">${s.name} in Hyderabad</h1>
            <p style="font-weight:600;margin-bottom:.75rem;">★ 4.7 on Google (99 reviews) · 15+ years · 10,000+ customers served</p>
            <p class="section-desc about__lead">${s.short}</p>
            <p class="about__paragraph">${s.detail}</p>
            <p style="font-family:var(--font-heading);font-weight:700;color:var(--color-secondary);font-size:1.2rem;">${s.prices ? `From ${formatRupees(s.priceFrom)} / 1 BHK` : 'Request a quote'}</p>
${s.prices ? `            ${bhkPriceRows(s)}
` : ''}            <div class="about__benefits"><ul class="benefit-list">${s.points.map(p => `<li class="benefit-item"><span class="benefit-item__check">✓</span><span>${p}</span></li>`).join('')}</ul></div>
            <div class="about__cta-wrap">
              <a href="../booking.html" class="btn btn--primary">${ICONS.shield}<span>Book Free Inspection</span></a>
              <a href="${WA_BASE}?text=${encodeURIComponent(`Hi GVR Pest Control, I'd like to enquire about ${s.name} in Hyderabad.`)}" class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp Enquiry</span></a>
            </div>
          </div>
        </div>
        <div style="margin-top:3rem; display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
          <a href="${prev.slug}.html" class="btn btn--secondary-outline">&larr; <span>${prev.name}</span></a>
          <a href="../services.html" class="btn btn--secondary-outline"><span>All Services</span></a>
          <a href="${next.slug}.html" class="btn btn--secondary-outline"><span>${next.name}</span> &rarr;</a>
        </div>
      </div>
    </section>
${serviceExtraSections(s)}`;
  writeFile(`services/${s.slug}.html`, page('../', `services/${s.slug}.html`, {
    title: `${s.name} in Hyderabad | GVR Pest Control`,
    description: `${s.name} in Hyderabad. ${s.prices ? `Prices from ${formatRupees(s.priceFrom)} for 1 BHK.` : 'Request a quote after inspection.'} ${s.short}`,
    canonical: `services/${s.slug}.html`, body: body + jsonLd({
      '@type': 'FAQPage',
      mainEntity: serviceFaqs(s).map(([q, a]) => ({
        '@type': 'Question', name: q,
        acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') }
      }))
    })
  }));
});

// ---------------- SECTORS ----------------
const sectorsBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Sectors We Serve')}
          <h1 class="section-title">Pest Control Across Every Property Type</h1>
          <p class="section-subtitle">From single homes to large commercial sites — GVR Pest Control services residential and commercial sectors across Hyderabad.</p>
        </div>
        <div class="sectors-grid">
          ${SECTORS.map(s => `<div class="sector-card"><span class="sector-card__icon">${s.icon}</span><div class="sector-card__title">${s.name}</div></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="cta-banner" aria-label="Quick Phone Consultation">
      <div class="cta-banner__pattern" aria-hidden="true"></div>
      <div class="container cta-banner__inner">
        <div class="cta-banner__content"><h2 class="cta-banner__title">Not Sure Which Category You Fall Under?</h2><p class="cta-banner__text">Call us — we'll help identify the right treatment plan for your property type.</p></div>
        <div class="cta-banner__actions"><a href="tel:${PHONE_TEL}" class="btn btn--gold btn--lg">${ICONS.phone}<span>Call ${PHONE_DISPLAY}</span></a></div>
      </div>
    </section>
`;
writeFile('sectors.html', page('', 'sectors.html', {
  title: 'Sectors We Serve | GVR Pest Control Hyderabad',
  description: 'GVR Pest Control serves residential homes, apartments, offices, restaurants, hospitals, schools, warehouses, factories and more across Hyderabad.',
  canonical: 'sectors.html', body: sectorsBody
}));

// ---------------- PRICING ----------------
const pricingBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Transparent Pricing')}
          <h1 class="section-title">Simple, Upfront Pricing</h1>
          <p class="section-subtitle">Pest treatment prices by home size. Confirm the scope and final quote before booking.</p>
        </div>
        <div class="pricing-grid">
          ${PRICING.map(priceCard).join('')}
        </div>
        <p class="pricing-note needs-confirm">Prices shown cover the listed home sizes. Treatment scope and any additional work are confirmed before booking.</p>
      </div>
    </section>
`;
writeFile('pricing.html', page('', 'pricing.html', {
  title: 'Pricing | GVR Pest Control Hyderabad',
  description: 'Transparent starting prices for cockroach, termite, bed bug, mosquito, rodent control and general pest control in Hyderabad.',
  canonical: 'pricing.html', body: pricingBody
}));

// ---------------- BOOKING ----------------
const bookingBody = `
    <section class="booking-hero">
      <div class="container"><h1>Book a Free Inspection</h1><p>Tell us about the pest issue and we'll confirm a visit slot, or message us directly on WhatsApp.</p></div>
    </section>
    <section class="section" style="padding-top:2.5rem;">
      <div class="container">
        <div style="max-width:640px;margin:0 auto;">
          <div class="contact-form-wrapper">
            <div class="form-card">
              <h2 class="form-card__title">Request a Free Inspection</h2>
              <p class="form-card__subtitle">Fill in your details below and our team will confirm a visit slot.</p>
              <form id="leadForm" class="lead-form" novalidate data-source="booking">
                <div class="hp-field" aria-hidden="true">
                  <label for="website">Leave this field empty</label>
                  <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
                </div>
                <div class="form-group">
                  <label for="fullName" class="form-label">Full Name <span class="required">*</span></label>
                  <input type="text" id="fullName" name="fullName" class="form-input" placeholder="e.g. Ramesh Kumar" required>
                  <span class="form-error" id="fullNameError">Please enter your full name.</span>
                </div>
                <div class="form-group">
                  <label for="phoneNumber" class="form-label">Phone Number <span class="required">*</span></label>
                  <div class="phone-input-wrapper"><span class="phone-prefix">+91</span><input type="tel" id="phoneNumber" name="phoneNumber" class="form-input form-input--phone" placeholder="91545 66701" maxlength="10" required></div>
                  <span class="form-error" id="phoneNumberError">Please enter a valid 10-digit mobile number.</span>
                </div>
                <div class="form-group">
                  <label for="serviceRequired" class="form-label">Service Required <span class="required">*</span></label>
                  <select id="serviceRequired" name="serviceRequired" class="form-select" required>
                    <option value="" disabled selected>Select a Service</option>
                    ${SERVICES.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
                  </select>
                  <span class="form-error" id="serviceRequiredError">Please select a service.</span>
                </div>
                <div class="form-group">
                  <label for="message" class="form-label">Property Type / Address Details</label>
                  <textarea id="message" name="message" class="form-textarea" rows="3" placeholder="e.g. 2BHK apartment in Kukatpally, or office in Madhapur..."></textarea>
                </div>
                <button type="submit" class="btn btn--gold btn--full btn--submit" id="leadFormSubmitBtn">${ICONS.shield}<span class="btn__text">Submit Booking Request</span></button>
                <p class="form-privacy-note">🔒 Your information is confidential and used only for your pest control enquiry.</p>
              </form>
              <div id="formSuccessMessage" class="form-success-box" style="display: none;">
                <div class="form-success-box__icon">✓</div><h4>Booking Request Received!</h4>
                <p class="form-success-box__default-msg">Your booking is saved and our team has been notified — we'll call or WhatsApp you shortly to confirm the visit slot.</p>
                <p class="form-success-box__fallback-msg">We couldn't reach our booking system just now, so we're opening WhatsApp with your details instead — our team will confirm from there.</p>
                <div class="form-success-box__actions">
                  <a id="successWhatsAppBtn" href="#" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Message Us on WhatsApp</span></a>
                  <button type="button" id="resetFormBtn" class="btn btn--secondary-outline btn--sm">Edit / New Form</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
`;
writeFile('booking.html', page('', 'booking.html', {
  title: 'Book a Free Inspection | GVR Pest Control Hyderabad',
  description: 'Book a free pest control inspection with GVR Pest Control in Hyderabad. Call, WhatsApp or fill the booking form.',
  canonical: 'booking.html', body: bookingBody
}));

// ---------------- BRANCHES ----------------
const branchesBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Our Branches')}
          <h1 class="section-title">GVR Pest Control Locations</h1>
        </div>
        <div class="branch-grid">
          ${BRANCHES.map(b => `
          <div class="branch-card">
            <div class="branch-card__name">${b.name}</div>
            <p class="branch-card__address">${b.address}</p>
            <a href="https://maps.google.com/?q=${encodeURIComponent(b.mapQuery)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary-outline btn--sm">${ICONS.pin}<span>View on Map</span></a>
          </div>`).join('')}
        </div>
      </div>
    </section>
`;
writeFile('branches.html', page('', 'branches.html', {
  title: 'Our Branches | GVR Pest Control Hyderabad',
  description: 'Find GVR Pest Control branch locations in Hyderabad, Telangana. See addresses and directions, or call 91545 66701 to book a free inspection.',
  canonical: 'branches.html', body: branchesBody
}));

// ---------------- AREAS WE SERVE ----------------
const areasBody = `
    <section class="section service-area-section" style="padding-top:3rem;">
      <div class="container">
        <div class="service-area__card">
          <div class="service-area__inner">
            <div class="service-area__content">
              ${sectionTag('Service Coverage', true)}
              <h1 class="section-title text-white">Pest Control Services Across Hyderabad</h1>
              <p class="service-area__lead text-offwhite">GVR Pest Control serves residential and commercial customers across Hyderabad, Telangana.</p>
              <div class="service-area__location-pill">${ICONS.pin.replace('icon-sm','icon-gold')}<span>Golconda Fort &bull; Hyderabad &bull; Telangana</span></div>
              <div class="service-area__address-box"><span class="address-box__label">Main Operating Office:</span><p class="address-box__value">9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008</p></div>
              <div class="service-area__action"><a href="booking.html" class="btn btn--gold">${ICONS.shield}<span>Book Free Inspection</span></a></div>
            </div>
            <div class="service-area__localities">
              <h3 class="localities__heading">Serving Major Localities in Hyderabad:</h3>
              <div class="localities__chips">${LOCALITIES.map(l => `<span class="chip">${l}</span>`).join('')}</div>
              <p class="localities__note">Need service in another location in Hyderabad? Contact our team directly to verify immediate slot availability.</p>
              <p class="localities__note" style="margin-top:.75rem;">Area pages: ${AREA_LINKS('')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section telangana-section">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Beyond Hyderabad')}
          <h2 class="section-title">Statewide Service Across All 33 Districts of Telangana</h2>
          <p class="section-subtitle">Based in Hyderabad, our team travels across Telangana on request for larger residential and commercial bookings.</p>
        </div>
        <div class="localities__chips localities__chips--center">${TELANGANA_TOWNS.map(t => `<span class="chip">${t}</span>`).join('')}</div>
        <p class="localities__note text-center">Outside Hyderabad, service depends on property size and distance — call or WhatsApp us to confirm availability and scheduling before booking.</p>
        <div class="section-footer-cta text-center" style="margin-top:1.5rem;"><a href="tel:${PHONE_TEL}" class="btn btn--gold">${ICONS.phone}<span>Call to Confirm Service in Your District</span></a></div>
      </div>
    </section>
`;
writeFile('areas-we-serve.html', page('', 'areas-we-serve.html', {
  title: 'Areas We Serve in Hyderabad | GVR Pest Control',
  description: 'GVR Pest Control serves Golconda, Banjara Hills, Jubilee Hills, Gachibowli, Hitec City, Kukatpally, Secunderabad and more across Hyderabad.',
  canonical: 'areas-we-serve.html', body: areasBody
}));

// ---------------- FAQ ----------------
const faqBody = `
    <section class="section faq-section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">${sectionTag('Got Questions?')}<h1 class="section-title">Frequently Asked Questions</h1></div>
        <h2 class="section-title" style="font-size:1.3rem;margin:0 0 1.25rem;">Pest Control</h2>
        <div class="faq-accordion" id="faqAccordion">
          ${FAQS.map(([q,a]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${a}</p></div></div>
          </div>`).join('')}
        </div>
        <h2 class="section-title" style="font-size:1.3rem;margin:2.5rem 0 1.25rem;">Deep Cleaning</h2>
        <div class="faq-accordion">
          ${CLEANING_FAQS.map(([q,a]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${a}</p></div></div>
          </div>`).join('')}
        </div>
      </div>
    </section>
`;
writeFile('faq.html', page('', 'faq.html', {
  title: 'FAQs | GVR Pest Control & Deep Cleaning Hyderabad',
  description: 'Frequently asked questions about GVR Pest Control and deep cleaning services, free inspections, booking and Hyderabad coverage areas.',
  canonical: 'faq.html', body: faqBody + jsonLd({
    '@type': 'FAQPage',
    mainEntity: [...FAQS, ...CLEANING_FAQS].map(([q, a]) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') }
    }))
  })
}));

// ---------------- CONTACT (with map embed) ----------------
const mapQuery = encodeURIComponent('9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008');
const contactBody = `
    <section class="section contact-section" style="padding-top:3rem;">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            ${sectionTag('Direct Communication')}
            <h1 class="section-title">Let's Solve Your Pest Problem</h1>
            <p class="contact-info__lead">Need pest-control assistance in Hyderabad? Contact GVR Pest Control today.</p>
            <div class="contact-visual">
              <div class="contact-visual__icon">${ICONS.whatsapp}</div>
              <div class="contact-visual__body">
                <strong>We typically reply within 15 minutes</strong>
                <span>Reach us on call or WhatsApp — our team is on standby for new enquiries.</span>
              </div>
            </div>
            <div class="contact-cards">
              <div class="contact-card"><div class="contact-card__icon">${ICONS.phone}</div><div class="contact-card__body"><span class="contact-card__title">Phone</span><a href="tel:${PHONE_TEL}" class="contact-card__link">${PHONE_DISPLAY}</a></div></div>
              <div class="contact-card"><div class="contact-card__icon">${ICONS.pin.replace('icon-sm','')}</div><div class="contact-card__body"><span class="contact-card__title">Location</span><p class="contact-card__text">9-10-14, Golconda Fort, Mohalla Gunj,<br>Bada Bazar Road, Near Hanuman Temple,<br>Hyderabad, Telangana 500008</p></div></div>
              <div class="contact-card"><div class="contact-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div class="contact-card__body"><span class="contact-card__title">Hours</span><p class="contact-card__text">Monday – Sunday: 8:00 AM – 8:00 PM</p></div></div>
            </div>
            <div class="contact-direct-actions">
              <a href="tel:${PHONE_TEL}" class="btn btn--primary">${ICONS.phone}<span>Call Directly</span></a>
              <a href="${WA_BASE}?text=Hi%20GVR%20Pest%20Control,%20I%20would%20like%20to%20enquire%20about%20pest%20control%20services%20in%20Hyderabad." class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp Us</span></a>
            </div>
            <div class="map-embed">
              <iframe src="https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="GVR Pest Control location map"></iframe>
            </div>
          </div>

          <div class="contact-form-wrapper">
            <div class="form-card">
              <h2 class="form-card__title">Request a Quick Callback</h2>
              <p class="form-card__subtitle">Fill in your details below and our team will get back to you promptly.</p>
              <form id="leadForm" class="lead-form" novalidate data-source="contact">
                <div class="hp-field" aria-hidden="true">
                  <label for="website">Leave this field empty</label>
                  <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
                </div>
                <div class="form-group">
                  <label for="fullName" class="form-label">Full Name <span class="required">*</span></label>
                  <input type="text" id="fullName" name="fullName" class="form-input" placeholder="e.g. Ramesh Kumar" required>
                  <span class="form-error" id="fullNameError">Please enter your full name.</span>
                </div>
                <div class="form-group">
                  <label for="phoneNumber" class="form-label">Phone Number <span class="required">*</span></label>
                  <div class="phone-input-wrapper"><span class="phone-prefix">+91</span><input type="tel" id="phoneNumber" name="phoneNumber" class="form-input form-input--phone" placeholder="91545 66701" maxlength="10" required></div>
                  <span class="form-error" id="phoneNumberError">Please enter a valid 10-digit mobile number.</span>
                </div>
                <div class="form-group">
                  <label for="serviceRequired" class="form-label">Service Required <span class="required">*</span></label>
                  <select id="serviceRequired" name="serviceRequired" class="form-select" required>
                    <option value="" disabled selected>Select a Service</option>
                    ${SERVICES.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
                  </select>
                  <span class="form-error" id="serviceRequiredError">Please select a service.</span>
                </div>
                <div class="form-group">
                  <label for="message" class="form-label">Message / Details (Optional)</label>
                  <textarea id="message" name="message" class="form-textarea" rows="3" placeholder="Describe the affected area, property type (2BHK, Villa, Office), or specific concerns..."></textarea>
                </div>
                <button type="submit" class="btn btn--gold btn--full btn--submit" id="leadFormSubmitBtn">${ICONS.shield}<span class="btn__text">Submit Enquiry</span></button>
                <p class="form-privacy-note">🔒 Your information is confidential and used exclusively for your pest control enquiry in Hyderabad.</p>
              </form>
              <div id="formSuccessMessage" class="form-success-box" style="display: none;">
                <div class="form-success-box__icon">✓</div><h4>Enquiry Received!</h4>
                <p class="form-success-box__default-msg">Your enquiry is saved and our team has been notified — we'll call or WhatsApp you shortly.</p>
                <p class="form-success-box__fallback-msg">We couldn't reach our system just now, so we're opening WhatsApp with your details instead — our team will assist you from there.</p>
                <div class="form-success-box__actions">
                  <a id="successWhatsAppBtn" href="#" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Message Us on WhatsApp</span></a>
                  <button type="button" id="resetFormBtn" class="btn btn--secondary-outline btn--sm">Edit / New Form</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section gallery-section" aria-label="Our Work Gallery" style="padding-top:0;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Our Work')}
          <h2 class="section-title">Treatments We Carry Out</h2>
        </div>
        <div class="gallery-grid">
          ${SERVICES.filter(s => s.img).slice(0, 8).map(s => `
          <a href="services/${s.slug}.html" class="gallery-item">
            <img src="assets/images/optimized/services/${s.galleryImg || s.img}" alt="${s.alt}" loading="lazy" width="320" height="240">
            <span class="gallery-item__label">${s.name}</span>
          </a>`).join('')}
        </div>
        <div class="section-footer-cta text-center" style="margin-top:2rem;"><a href="gallery.html" class="btn btn--secondary-outline"><span>View Full Gallery</span>${ICONS.arrow}</a></div>
      </div>
    </section>
`;
writeFile('contact.html', page('', 'contact.html', {
  title: 'Contact Us | GVR Pest Control Hyderabad',
  description: 'Call, WhatsApp or send an enquiry to GVR Pest Control for pest control services across Hyderabad. Phone: 91545 66701.',
  canonical: 'contact.html', body: contactBody
}));

// ---------------- GALLERY (full photo grid of every service) ----------------
const galleryBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Our Work')}
          <h1 class="section-title">Treatment Gallery</h1>
          <p class="section-subtitle">A look at the pest problems GVR Pest Control treats across Hyderabad. Tap any photo to see full service details.</p>
        </div>
        <div class="gallery-grid">
          ${SERVICES.map(s => `
          <a href="services/${s.slug}.html" class="gallery-item">
            ${serviceMedia(s, '', 'gallery-item__media', 320, 240)}
            <span class="gallery-item__label">${s.name}</span>
          </a>`).join('')}
        </div>
        <div class="section-footer-cta text-center" style="margin-top:2.5rem;"><a href="booking.html" class="btn btn--gold">${ICONS.shield}<span>Book Free Inspection</span></a></div>
      </div>
    </section>
`;
writeFile('gallery.html', page('', 'gallery.html', {
  title: 'Treatment Gallery | GVR Pest Control Hyderabad',
  description: 'Photos of cockroach, termite, bed bug, mosquito, rodent and other pest treatments carried out by GVR Pest Control across Hyderabad.',
  canonical: 'gallery.html', body: galleryBody
}));

// ---------------- PRODUCTS (informational showcase, not a store) ----------------
const PRODUCT_CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
// Cycle each category through the brand's 4-color palette (blue removed)
// instead of one flat tint, so the grid reads as organized, branded groups.
const PRODUCT_COLOR_VARIANTS = ['c1', 'c2', 'c3', 'c4'];
const productCategoryVariant = c => PRODUCT_COLOR_VARIANTS[PRODUCT_CATEGORIES.indexOf(c) % PRODUCT_COLOR_VARIANTS.length];
const productsBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('What We Use')}
          <h1 class="section-title">Products We Use</h1>
          <p class="section-subtitle">The categories of treatment products and equipment our technicians carry on every visit — grouped by the pest they target. This is an informational guide, not a store; for pricing or to book a treatment, contact our team.</p>
        </div>
        <div class="localities__chips localities__chips--center" style="margin-bottom:2.5rem;">${PRODUCT_CATEGORIES.map(c => `<span class="chip">${c}</span>`).join('')}</div>
        <div class="product-grid">
          ${PRODUCTS.map(p => `
          <div class="product-card product-card--${productCategoryVariant(p.category)}">
            <div class="product-card__icon">${p.icon}</div>
            <span class="product-card__category product-card__category--${productCategoryVariant(p.category)}">${p.category}</span>
            <h3 class="product-card__name">${p.name}</h3>
            <p class="product-card__desc">${p.desc}</p>
            <div class="product-card__actions">
              <a href="services/${p.relatedSlug}.html" class="product-card__link">Related Service ${ICONS.arrow}</a>
              <a href="${WA_BASE}?text=${encodeURIComponent('Hi GVR Pest Control, I would like to know more about: ' + p.name)}" class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>Enquire</span></a>
            </div>
          </div>`).join('')}
        </div>
        <div class="section-footer-cta text-center" style="margin-top:2.5rem;"><a href="booking.html" class="btn btn--gold">${ICONS.shield}<span>Book Free Inspection</span></a></div>
      </div>
    </section>
`;
writeFile('products.html', page('', 'products.html', {
  title: 'Products We Use | GVR Pest Control Hyderabad',
  description: 'Pest control products and equipment GVR Pest Control uses for cockroach, termite, rodent, mosquito and bed bug treatments in Hyderabad.',
  canonical: 'products.html', body: productsBody
}));

// ---------------- PRIVACY POLICY (real page) ----------------
const privacyBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container legal-content">
        ${sectionTag('Legal')}
        <h1 class="section-title">Privacy Policy</h1>
        <p><strong>Effective Date:</strong> January 2026</p>
        <p>At GVR Pest Control (gvrpestcontrol.com), accessible from Hyderabad, Telangana, one of our main priorities is the privacy of our visitors and customers.</p>
        <h2>Information We Collect</h2>
        <p>When you contact us via phone, enquiry form, booking form or WhatsApp, we collect only the necessary details such as your name, phone number, required pest control service, property type and location in Hyderabad to coordinate your service request.</p>
        <h2>How We Use Your Information</h2>
        <ul>
          <li>Provide pest control consultations, inspections and schedule treatments.</li>
          <li>Communicate with you regarding service availability and inspection times.</li>
          <li>Answer your queries and provide customer support.</li>
        </ul>
        <h2>Data Protection</h2>
        <p>We do not sell, rent, or trade your personal information to third parties. All enquiries are handled confidentially.</p>
        <h2>Advertising and Measurement</h2>
        <p>We advertise on Google Ads and use Google's tags on this website to measure which ads lead to enquiries. When you submit our booking or contact form, your phone number is converted in your browser into a one-way hashed (encrypted) code before it is sent to Google, so Google can match the enquiry to an ad click without receiving your number in readable form. Google processes this data under its own <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. You can manage ad personalisation at <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">My Ad Center</a>.</p>
        <h2>Contact Us</h2>
        <p>For any questions regarding our privacy practices, call us directly at <strong>${PHONE_DISPLAY}</strong> or visit our office at 9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad, Telangana 500008.</p>
      </div>
    </section>
`;
writeFile('privacy.html', page('', 'privacy.html', {
  title: 'Privacy Policy | GVR Pest Control',
  description: 'Privacy policy for GVR Pest Control, Hyderabad. Read how we handle the details you share through our website, booking form, phone calls and WhatsApp.',
  canonical: 'privacy.html', body: privacyBody
}));

// ---------------- TERMS & CONDITIONS (real page) ----------------
const termsBody = `
    <section class="section" style="padding-top:3rem;">
      <div class="container legal-content">
        ${sectionTag('Legal')}
        <h1 class="section-title">Terms &amp; Conditions</h1>
        <p><strong>Effective Date:</strong> January 2026</p>
        <h2>1. Services Overview</h2>
        <p>GVR Pest Control provides professional pest-control services for residential and commercial premises across Hyderabad, Telangana, including treatment for cockroaches, termites, bed bugs, mosquitoes, rodents, ants, wood borers and general pest issues.</p>
        <h2>2. Free Inspection &amp; Treatment</h2>
        <p>Service appointments and treatment recommendations are determined after a free property inspection and client consultation. We advise clients to follow pre- and post-treatment guidelines provided by our technicians.</p>
        <h2>3. Pricing &amp; Enquiries</h2>
        <p>Pricing shown on this site is indicative and depends on the size of the premises, pest type and severity of infestation. A final quote is confirmed in writing after inspection. Enquiries can be made via phone (${PHONE_DISPLAY}), WhatsApp or the booking form.</p>
        <h2>4. Warranty</h2>
        <p>Termite and select major treatments carry a written warranty period with free re-treatment if the issue reappears within that window, as specified at the time of booking.</p>
        <h2>5. Jurisdiction</h2>
        <p>All service engagements are governed by the local laws applicable in Hyderabad, Telangana, India.</p>
      </div>
    </section>
`;
writeFile('terms.html', page('', 'terms.html', {
  title: 'Terms & Conditions | GVR Pest Control',
  description: 'Terms and conditions for GVR Pest Control services in Hyderabad. Please read them before you book a pest control or deep cleaning service with us.',
  canonical: 'terms.html', body: termsBody
}));

// ---------------- INTERNAL: ADMIN LEADS VIEWER (not linked from public nav) ----------------
// Standalone page, not wrapped in the public page() chrome. Talks to the
// server/ API (see server/README.md) to list enquiries saved from the
// booking/contact forms. Protected by an admin key entered on the page.
const adminLeadsBody = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<title>GVR Pest Control — Enquiries (Internal)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  :root { --ink:#16231D; --muted:#6B7570; --border:#E6E8E2; --accent:#8AA83D; --accent-dark:#6B873B; --lime:#B5CE64; --wa:#25D366; }
  * { box-sizing: border-box; }
  body { margin:0; font-family: 'Inter', -apple-system, 'Segoe UI', Roboto, sans-serif; background:#F3F5EF; color:var(--ink); }
  header { background: linear-gradient(135deg, #16231D 0%, #223429 60%, #1A2A20 100%); color:#fff; padding:20px 28px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; box-shadow: 0 2px 16px rgba(0,0,0,.18); border-bottom: 2px solid var(--lime); }
  header h1 { margin:0; font-family: 'Poppins', sans-serif; font-size:17px; font-weight:700; letter-spacing: .01em; }
  header h1::before { content: '🛡️'; margin-right: 8px; }
  header button { padding:8px 16px; border:1px solid rgba(255,255,255,.35); border-radius:8px; background:rgba(255,255,255,.06); color:#fff; font-size:12.5px; font-weight:600; cursor:pointer; transition: background .15s ease, transform .15s ease; }
  header button:hover { background:rgba(255,255,255,.16); transform: translateY(-1px); }
  .wrap { max-width:1180px; margin:0 auto; padding:28px 24px; }
  .key-bar { display:flex; gap:10px; margin-bottom:18px; flex-wrap:wrap; }
  .key-bar input { flex:1; min-width:220px; padding:11px 14px; border:1px solid var(--border); border-radius:9px; font-size:14px; background:#fff; }
  .key-bar input:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(138,168,61,.15); }
  .key-bar button { padding:11px 20px; border:none; border-radius:9px; background: linear-gradient(135deg, var(--lime), var(--accent-dark)); color:#16231D; font-weight:700; cursor:pointer; box-shadow: 0 3px 10px rgba(138,168,61,.3); transition: transform .15s ease; }
  .key-bar button:hover { transform: translateY(-1px); }
  .stats-grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:18px; margin-bottom:26px; }
  .stat-card { background:#fff; border-radius:16px; padding:20px 22px; box-shadow:0 3px 14px rgba(22,35,29,.07); display:flex; align-items:center; gap:14px; border-left:4px solid var(--border); transition: transform .2s ease, box-shadow .2s ease; }
  .stat-card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(22,35,29,.1); }
  .stat-card__icon { width:44px; height:44px; min-width:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; }
  .stat-card__icon svg { width:22px; height:22px; }
  .stat-card__value { font-family: 'Poppins', sans-serif; font-size:25px; font-weight:800; line-height:1.1; }
  .stat-card__label { font-size:11.5px; color:var(--muted); font-weight:600; text-transform:uppercase; letter-spacing:.04em; margin-top:3px; }
  .stat-card--total { border-left-color:#8893FF; } .stat-card--total .stat-card__icon { background:#EEF0FF; color:#5661E0; }
  .stat-card--booking { border-left-color:var(--accent); } .stat-card--booking .stat-card__icon { background:#EFF5DC; color:var(--accent-dark); }
  .stat-card--contacted { border-left-color:#1a6fb8; } .stat-card--contacted .stat-card__icon { background:#EAF4FD; color:#1a6fb8; }
  .stat-card--completed { border-left-color:#1a9448; } .stat-card--completed .stat-card__icon { background:#EAFBF1; color:#1a9448; }
  @media (max-width: 760px) { .stats-grid { grid-template-columns:repeat(2, 1fr); } }
  .toolbar { display:flex; gap:10px; margin-bottom:16px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
  .tabs { display:flex; gap:6px; flex-wrap:wrap; }
  .tab { padding:8px 16px; border:1px solid var(--border); border-radius:999px; background:#fff; color:var(--muted); font-size:13px; font-weight:600; cursor:pointer; transition: all .15s ease; }
  .tab:hover { border-color: var(--accent); color: var(--accent-dark); }
  .tab.active { background: linear-gradient(135deg, #223429, var(--ink)); color:#fff; border-color:var(--ink); }
  .filters { display:flex; gap:8px; flex-wrap:wrap; }
  .filters input, .filters select { padding:9px 12px; border:1px solid var(--border); border-radius:9px; font-size:13px; background:#fff; }
  .filters input { min-width:200px; }
  table { width:100%; border-collapse: collapse; background:#fff; border-radius:14px; overflow:hidden; box-shadow:0 3px 14px rgba(22,35,29,.07); }
  th, td { text-align:left; padding:13px 15px; border-bottom:1px solid var(--border); font-size:13.5px; vertical-align: top; }
  th { background:#EFF5DC; font-size:11.5px; text-transform:uppercase; letter-spacing:.04em; color:var(--accent-dark); font-weight:700; }
  tbody tr:nth-child(even) { background: #FAFBF8; }
  tbody tr:hover { background: #F2F6E9; }
  tr:last-child td { border-bottom:none; }
  .badge { display:inline-block; padding:3px 10px; border-radius:999px; font-size:11px; font-weight:700; text-transform:uppercase; }
  .badge--booking { background:#EFF5DC; color:var(--accent-dark); }
  .badge--contact { background:rgba(37,211,102,.12); color:#1a9448; }
  .badge--other { background:#EEE; color:#666; }
  .status-select { padding:6px 10px; border-radius:7px; border:1px solid var(--border); font-size:12px; font-weight:600; cursor:pointer; background:#fff; }
  .status-select[data-status="new"] { color:#B8860B; border-color:#F0D98C; background:#FEF8E7; }
  .status-select[data-status="contacted"] { color:#1a6fb8; border-color:#AFD4F0; background:#EAF4FD; }
  .status-select[data-status="booked"] { color:#1a9448; border-color:#B9E6CB; background:#EAFBF1; }
  .status-select[data-status="closed"] { color:#666; border-color:var(--border); background:#F1F1EF; }
  .muted { color:var(--muted); font-size:12px; }
  .status { padding:30px; text-align:center; color:var(--muted); }
  .error { color:#C0392B; }
  a.wa-link { color:#1a9448; text-decoration:none; font-weight:600; }
  .pager { display:flex; align-items:center; justify-content:center; gap:14px; margin-top:18px; }
  .pager button { padding:9px 18px; border:1px solid var(--border); border-radius:9px; background:#fff; cursor:pointer; font-weight:600; font-size:13px; transition: all .15s ease; }
  .pager button:hover:not(:disabled) { border-color: var(--accent); color: var(--accent-dark); }
  .pager button:disabled { opacity:.4; cursor:not-allowed; }

  .login-screen { min-height: calc(100vh - 68px); display:flex; align-items:center; justify-content:center; padding: 40px 20px; }
  .login-card { width:100%; max-width:440px; background:#fff; border-radius:20px; padding:38px 36px 34px; box-shadow: 0 20px 50px rgba(22,35,29,.1), 0 2px 8px rgba(22,35,29,.06); border: 1px solid var(--border); }
  .login-card__icon { width:56px; height:56px; border-radius:14px; background: linear-gradient(135deg, var(--lime), var(--accent-dark)); display:flex; align-items:center; justify-content:center; margin:0 auto 18px; box-shadow: 0 6px 16px rgba(138,168,61,.3); }
  .login-card__icon svg { width:28px; height:28px; color:#16231D; }
  .login-card__title { font-family:'Poppins', sans-serif; font-size:21px; font-weight:700; text-align:center; margin:0 0 6px; color:var(--ink); }
  .login-card__subtitle { font-size:13px; line-height:1.6; color:var(--muted); text-align:center; margin:0 0 28px; }
  .login-card__subtitle code { background:#F1F1EF; padding:1px 5px; border-radius:4px; font-size:12px; }
  .login-field { margin-bottom:16px; }
  .login-field label { display:block; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); margin-bottom:6px; }
  .login-field input { width:100%; padding:12px 14px; border:1px solid var(--border); border-radius:10px; font-size:14px; background:#FAFBF8; transition: border-color .15s ease, box-shadow .15s ease, background .15s ease; }
  .login-field input:focus { outline:none; border-color:var(--accent); background:#fff; box-shadow: 0 0 0 3px rgba(138,168,61,.15); }
  .login-card__submit { width:100%; padding:13px 20px; border:none; border-radius:10px; background: linear-gradient(135deg, var(--lime), var(--accent-dark)); color:#16231D; font-weight:700; font-size:14.5px; cursor:pointer; box-shadow: 0 6px 16px rgba(138,168,61,.3); transition: transform .15s ease, box-shadow .15s ease; margin-top:6px; }
  .login-card__submit:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(138,168,61,.38); }
  .login-card__submit:active { transform: translateY(0); }
  .login-card__footnote { display:flex; align-items:center; justify-content:center; gap:6px; margin-top:20px; font-size:11.5px; color:var(--muted); }
  .login-card__footnote svg { width:13px; height:13px; }
</style>
</head>
<body>
<header>
  <h1>GVR Pest Control — Enquiries (Internal Tool, not public)</h1>
  <button id="signOutBtn" style="display:none;">Sign Out</button>
</header>
<div class="wrap">
  <div id="loginView" class="login-screen">
    <div class="login-card">
      <div class="login-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg></div>
      <h2 class="login-card__title">Admin Sign In</h2>
      <p class="login-card__subtitle">Lists bookings and contact-form enquiries stored in MongoDB. Your key is saved on this device only, until you sign out.</p>
      <div class="login-field">
        <label for="apiBase">API Base URL</label>
        <input type="text" id="apiBase" placeholder="Leave blank for same-origin" value="">
      </div>
      <div class="login-field">
        <label for="adminKey">Admin Key</label>
        <input type="password" id="adminKey" placeholder="Enter your admin key">
      </div>
      <button id="loadBtn" class="login-card__submit">Sign In &amp; Load Enquiries</button>
      <div class="login-card__footnote"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Internal tool — not accessible publicly</div>
    </div>
  </div>
  <div id="dashView" style="display:none;">
    <div class="stats-grid" id="statsGrid">
      <div class="stat-card stat-card--total">
        <div class="stat-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
        <div><div class="stat-card__value" id="statTotal">—</div><div class="stat-card__label">Total Enquiries</div></div>
      </div>
      <div class="stat-card stat-card--booking">
        <div class="stat-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></div>
        <div><div class="stat-card__value" id="statBookings">—</div><div class="stat-card__label">Bookings</div></div>
      </div>
      <div class="stat-card stat-card--contacted">
        <div class="stat-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
        <div><div class="stat-card__value" id="statContacted">—</div><div class="stat-card__label">Contacted</div></div>
      </div>
      <div class="stat-card stat-card--completed">
        <div class="stat-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg></div>
        <div><div class="stat-card__value" id="statCompleted">—</div><div class="stat-card__label">Completed</div></div>
      </div>
    </div>
    <div class="toolbar">
      <div class="tabs" id="tabs">
        <button class="tab active" data-source="">All</button>
        <button class="tab" data-source="booking">Bookings</button>
        <button class="tab" data-source="contact">Enquiries</button>
        <button class="tab" data-source="other">Other</button>
      </div>
      <div class="filters">
        <input type="text" id="searchBox" placeholder="Search name, phone, service...">
        <select id="statusFilter">
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="booked">Booked</option>
          <option value="closed">Closed</option>
        </select>
        <button id="refreshBtn" style="padding:8px 14px;border:1px solid var(--border);border-radius:8px;background:#fff;cursor:pointer;font-size:13px;font-weight:600;">Refresh</button>
      </div>
    </div>
  </div>
  <div id="output"><div class="status">Enter the API URL and admin key, then click Load Enquiries.</div></div>
  <div class="pager" id="pager" style="display:none;">
    <button id="prevBtn">&larr; Prev</button>
    <span class="muted" id="pageInfo"></span>
    <button id="nextBtn">Next &rarr;</button>
  </div>
</div>
<script>
  const out = document.getElementById('output');
  const loadBtn = document.getElementById('loadBtn');
  const loginView = document.getElementById('loginView');
  const dashView = document.getElementById('dashView');
  const signOutBtn = document.getElementById('signOutBtn');
  const tabsEl = document.getElementById('tabs');
  const searchBox = document.getElementById('searchBox');
  const statusFilter = document.getElementById('statusFilter');
  const refreshBtn = document.getElementById('refreshBtn');
  const pager = document.getElementById('pager');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageInfo = document.getElementById('pageInfo');

  const LS_BASE = 'gvr_admin_base';
  const LS_KEY = 'gvr_admin_key';
  const LIMIT = 50;

  let state = { base: '', key: '', page: 1, total: 0, items: [], source: '', status: '', search: '' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  const dateFormatter = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  // Only coalesce active GETs in this login session. Mutations invalidate both reads.
  const pending = new Map();
  let epoch = 0;
  function invalidateReads() {
    epoch++;
    pending.clear();
  }
  function readOnce(path, apply) {
    const url = state.base + path;
    if (pending.has(url)) return pending.get(url);
    const version = epoch;
    const request = fetch(url, { cache: 'no-store', headers: { 'x-admin-key': state.key } })
      .then(async res => {
        const data = await res.json();
        if (version === epoch) apply(res, data);
      }).catch(err => { if (version === epoch) throw err; })
      .finally(() => { if (pending.get(url) === request) pending.delete(url); });
    pending.set(url, request);
    return request;
  }
  function renderRows() {
    let items = state.items;
    if (state.source) items = items.filter(l => l.source === state.source);
    if (state.status) items = items.filter(l => (l.status || 'new') === state.status);
    const q = state.search.trim().toLowerCase();
    if (q) {
      items = items.filter(l =>
        String(l.fullName || '').toLowerCase().includes(q) ||
        String(l.phoneNumber || '').toLowerCase().includes(q) ||
        String(l.serviceRequired || '').toLowerCase().includes(q) ||
        String(l.message || '').toLowerCase().includes(q)
      );
    }
    if (!items.length) { out.innerHTML = '<div class="status">No enquiries match.</div>'; return; }
    const statuses = ['new', 'contacted', 'booked', 'closed'];
    const rows = items.map(l => {
      const when = dateFormatter.format(new Date(l.createdAt));
      const waHref = 'https://wa.me/91' + l.phoneNumber;
      const curStatus = l.status || 'new';
      const options = statuses.map(s => '<option value="' + s + '"' + (s === curStatus ? ' selected' : '') + '>' + s.charAt(0).toUpperCase() + s.slice(1) + '</option>').join('');
      return '<tr>' +
        '<td>' + esc(when) + '</td>' +
        '<td>' + esc(l.fullName) + '</td>' +
        '<td><a class="wa-link" target="_blank" rel="noopener" href="' + waHref + '">+91 ' + esc(l.phoneNumber) + '</a></td>' +
        '<td>' + esc(l.serviceRequired) + '</td>' +
        '<td>' + esc(l.message) + '</td>' +
        '<td><span class="badge badge--' + esc(l.source) + '">' + esc(l.source) + '</span></td>' +
        '<td><select class="status-select" data-status="' + curStatus + '" data-id="' + esc(l._id) + '">' + options + '</select></td>' +
        '</tr>';
    }).join('');
    out.innerHTML = '<table><thead><tr><th>Received</th><th>Name</th><th>Phone</th><th>Service</th><th>Notes</th><th>Source</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="muted" style="margin-top:10px;">Showing ' + items.length + ' of ' + state.items.length + ' loaded (page ' + state.page + ').</p>';
  }
  out.addEventListener('change', event => {
    if (event.target.matches('.status-select')) updateStatus(event.target);
  });

  async function updateStatus(sel) {
    const id = sel.getAttribute('data-id');
    const newStatus = sel.value;
    const prevStatus = sel.getAttribute('data-status');
    const session = state;
    sel.disabled = true;
    try {
      const res = await fetch(state.base + '/api/leads/' + id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': state.key },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || ('HTTP ' + res.status));
      if (state !== session) return;
      const refreshing = Array.from(pending.keys()).some(url => url.includes('/api/leads?'));
      invalidateReads();
      if (refreshing) loadLeads(state.page);
      sel.setAttribute('data-status', newStatus);
      const item = state.items.find(l => l._id === id);
      if (item) item.status = newStatus;
      loadStats();
    } catch (e) {
      alert('Could not update status: ' + e.message);
      sel.value = prevStatus;
    } finally {
      sel.disabled = false;
    }
  }

  async function loadLeads(page) {
    state.page = page || 1;
    out.innerHTML = '<div class="status">Loading…</div>';
    pager.style.display = 'none';
    try {
      await readOnce('/api/leads?view=table&limit=' + LIMIT + '&page=' + state.page, (res, data) => {
      if (page !== state.page) return;
      if (!res.ok || !data.ok) { out.innerHTML = '<div class="status error">' + esc(data.error || ('HTTP ' + res.status)) + '</div>'; return; }
      state.items = data.items;
      state.total = data.total;
      if (!data.items.length) { out.innerHTML = '<div class="status">No enquiries yet.</div>'; return; }
      renderRows();
      const totalPages = Math.max(1, Math.ceil(state.total / LIMIT));
      pageInfo.textContent = 'Page ' + state.page + ' of ' + totalPages + ' — ' + state.total + ' total';
      prevBtn.disabled = state.page <= 1;
      nextBtn.disabled = state.page >= totalPages;
      pager.style.display = 'flex';
      });
    } catch (e) {
      out.innerHTML = '<div class="status error">Could not reach the API: ' + esc(e.message) + '</div>';
    }
  }

  async function loadStats() {
    try {
      await readOnce('/api/leads/stats', (res, data) => {
      if (!res.ok || !data.ok) return;
      document.getElementById('statTotal').textContent = data.total;
      document.getElementById('statBookings').textContent = data.bySource.booking;
      document.getElementById('statContacted').textContent = data.byStatus.contacted;
      document.getElementById('statCompleted').textContent = data.byStatus.booked + data.byStatus.closed;
      });
    } catch (e) { /* stats are a nice-to-have; leave the dashes on failure */ }
  }

  function showDashboard() {
    loginView.style.display = 'none';
    dashView.style.display = 'block';
    signOutBtn.style.display = 'inline-block';
    loadStats();
    loadLeads(1);
  }

  function signIn() {
    invalidateReads();
    const base = document.getElementById('apiBase').value.trim().replace(/\\/$/, '');
    const key = document.getElementById('adminKey').value.trim();
    if (!base && base !== '') { /* allow blank = same-origin */ }
    if (!key) { out.innerHTML = '<div class="status error">Enter the admin key.</div>'; return; }
    state.base = base;
    state.key = key;
    localStorage.setItem(LS_BASE, base);
    localStorage.setItem(LS_KEY, key);
    showDashboard();
  }

  function signOut() {
    invalidateReads();
    localStorage.removeItem(LS_BASE);
    localStorage.removeItem(LS_KEY);
    state = { base: '', key: '', page: 1, total: 0, items: [], source: '', status: '', search: '' };
    dashView.style.display = 'none';
    signOutBtn.style.display = 'none';
    pager.style.display = 'none';
    loginView.style.display = 'block';
    document.getElementById('adminKey').value = '';
    out.innerHTML = '<div class="status">Enter the API URL and admin key, then click Load Enquiries.</div>';
  }

  loadBtn.addEventListener('click', signIn);
  signOutBtn.addEventListener('click', signOut);
  refreshBtn.addEventListener('click', () => { loadStats(); loadLeads(state.page); });
  prevBtn.addEventListener('click', () => { if (state.page > 1) loadLeads(state.page - 1); });
  nextBtn.addEventListener('click', () => { const tp = Math.max(1, Math.ceil(state.total / LIMIT)); if (state.page < tp) loadLeads(state.page + 1); });
  searchBox.addEventListener('input', () => { state.search = searchBox.value; renderRows(); });
  statusFilter.addEventListener('change', () => { state.status = statusFilter.value; renderRows(); });
  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    tabsEl.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    state.source = btn.getAttribute('data-source');
    renderRows();
  });

  // Auto sign-in if a key was saved on this device.
  const savedBase = localStorage.getItem(LS_BASE);
  const savedKey = localStorage.getItem(LS_KEY);
  if (savedKey !== null) {
    state.base = savedBase || '';
    state.key = savedKey;
    showDashboard();
  }
</script>
</body>
</html>`;
writeFile('admin-leads.html', adminLeadsBody);

// ---------------- SITEMAP (auto-generated from real pages + SERVICES) ----------------
// ---------------- AREA LANDING PAGES (local SEO) ----------------
const AREA_PAGES = [
  {
    slug: 'pest-control-golconda', area: 'Golconda',
    title: 'Pest Control in Golconda, Hyderabad | GVR Pest Control',
    description: 'Pest control in Golconda, Hyderabad from our local Golconda Fort office. Termite, cockroach, rodent and bed bug treatment. Free inspection, call 91545 66701.',
    lead: 'Our main office is on Bada Bazar Road at Golconda Fort, so homes and shops across Golconda are served by a team that is close by.',
    intro: 'Golconda has a mix of old family houses, newer apartment blocks and busy markets. Older buildings with wooden doors, windows and cupboards are prone to termites and wood borers, while shops, hotels and homes near the market lanes often deal with cockroaches and rats. Our team inspects the property first, explains what is causing the problem and then gives a clear quote before any treatment.',
    nearby: ['Golconda Fort', 'Katora Houz', 'Langar Houz', 'Tolichowki', 'Shaikpet', 'Karwan', 'Mehdipatnam', 'Nanal Nagar', 'Gudimalkapur'],
    problems: [
      ['Termites and wood borers', 'Common in older houses with wooden doors, frames and cupboards.'],
      ['Cockroaches', 'Seen in kitchens, shops and eateries near the market lanes.'],
      ['Rats and mice', 'Enter from drains and storage areas in shops and godowns.'],
      ['Mosquitoes', 'Breed in stagnant water in open plots and drains, especially after rain.'],
    ],
    services: ['termite-control', 'cockroach-control', 'rodent-control', 'wood-borer-control'],
    faqs: [
      ['Is GVR Pest Control located in Golconda?', 'Yes. Our main office is at 9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad 500008.'],
      ['Do you treat old houses in Golconda for termites?', 'Yes. We inspect the walls, wooden frames and cupboards, then treat the soil and affected wood. Termite treatment comes with a written warranty and free re-treatment.'],
      ['Do you provide pest control for shops and hotels in Golconda?', 'Yes. We treat homes, shops, hotels, restaurants and godowns across Golconda and nearby areas.'],
    ],
  },
  {
    slug: 'pest-control-kukatpally', area: 'Kukatpally',
    title: 'Pest Control in Kukatpally, Hyderabad | GVR Pest Control',
    description: 'Pest control in Kukatpally and KPHB: cockroach, bed bug, termite and rodent treatment for flats, PGs and offices. Clear prices, free inspection. Call 91545 66701.',
    lead: 'Cockroach, bed bug, termite and rodent control for flats, independent houses, PGs and offices in Kukatpally and KPHB.',
    intro: 'Kukatpally is one of the busiest residential areas in Hyderabad, with large apartment communities, independent houses, hostels and PGs. In closely built apartments, cockroaches and bed bugs spread easily from one flat to the next through shared drains and walls, and PGs and hostels with many people moving in and out often need bed bug treatment. We inspect each property and plan the treatment for that building, not a one-size-fits-all spray.',
    nearby: ['KPHB Colony', 'JNTU', 'Moosapet', 'Balanagar', 'Vivekananda Nagar', 'Allwyn Colony', 'Hydernagar', 'Nizampet', 'Pragathi Nagar'],
    problems: [
      ['Cockroaches', 'Spread between flats through shared drains, shafts and kitchens.'],
      ['Bed bugs', 'Common in PGs, hostels and rented flats where furniture and luggage move often.'],
      ['Termites', 'Attack wooden wardrobes, kitchen cabinets and door frames in flats and houses.'],
      ['Rats', 'Found in independent houses, shops and restaurants near busy roads.'],
    ],
    services: ['cockroach-control', 'bed-bug-control', 'termite-control', 'general-pest-control'],
    faqs: [
      ['Do you provide pest control in KPHB Colony?', 'Yes. We cover KPHB Colony, JNTU area, Moosapet, Nizampet and all of Kukatpally.'],
      ['Do you treat PGs and hostels in Kukatpally for bed bugs?', 'Yes. We treat beds, mattresses and furniture joints in PGs and hostels. Heavy cases usually need a follow-up visit.'],
      ['Can you treat a whole apartment block?', 'Yes. For apartment associations we can plan treatment for common areas, drains and individual flats. Call us for a quote after a free inspection.'],
    ],
  },
  {
    slug: 'pest-control-miyapur', area: 'Miyapur',
    title: 'Pest Control in Miyapur, Hyderabad | GVR Pest Control',
    description: 'Pest control in Miyapur, Chandanagar and Bachupally: termite, cockroach, mosquito and anti-termite piping for new homes and gated communities. Call 91545 66701.',
    lead: 'Termite, cockroach and mosquito control for gated communities, new flats and independent houses in Miyapur and nearby areas.',
    intro: 'Miyapur and its surrounding areas have grown fast, with many new gated communities, villas and apartment projects. New construction is the right time for pre-construction anti-termite treatment and the anti-termite piping system, which protect the building for years. For families already living in Miyapur, open plots and construction sites nearby can bring mosquitoes, cockroaches and rats into homes.',
    nearby: ['Hafeezpet', 'Chandanagar', 'Madinaguda', 'Bachupally', 'Nizampet', 'Pragathi Nagar', 'Mathrusri Nagar', 'Deepthisri Nagar', 'BHEL'],
    problems: [
      ['Termites', 'A risk for new and existing buildings; best handled during construction.'],
      ['Mosquitoes', 'Breed in water collected at open plots and construction sites.'],
      ['Cockroaches', 'Common in kitchens and drains of apartments and villas.'],
      ['Rats', 'Come in from open land and construction areas nearby.'],
    ],
    services: ['termite-control', 'anti-termite-piping', 'mosquito-control', 'cockroach-control'],
    faqs: [
      ['Do you do pre-construction termite treatment in Miyapur?', 'Yes. We do pre-construction anti-termite treatment and install the anti-termite piping system for new houses, villas and apartment projects in Miyapur and nearby areas.'],
      ['Do you treat gated communities in Miyapur?', 'Yes. We treat individual villas and flats as well as common areas like gardens, drains and clubhouses.'],
      ['Which areas near Miyapur do you cover?', 'We cover Hafeezpet, Chandanagar, Madinaguda, Bachupally, Nizampet, BHEL and nearby areas.'],
    ],
  },
  {
    slug: 'pest-control-lb-nagar', area: 'LB Nagar',
    title: 'Pest Control in LB Nagar, Hyderabad | GVR Pest Control',
    description: 'Pest control in LB Nagar, Dilsukhnagar and Vanasthalipuram: cockroach, rodent, termite and bed bug treatment for homes, shops and restaurants. Call 91545 66701.',
    lead: 'Pest control for homes, shops, restaurants and offices in LB Nagar, Dilsukhnagar, Kothapet and Vanasthalipuram.',
    intro: 'LB Nagar and the nearby areas have many independent houses, apartment buildings and busy commercial streets with shops, restaurants and hostels. Restaurants and food shops need regular cockroach and rodent control to stay clean and pass hygiene checks, while homes often face cockroaches, termites and bed bugs. We inspect the property, find where the pests are coming from and treat the source.',
    nearby: ['Dilsukhnagar', 'Kothapet', 'Vanasthalipuram', 'Nagole', 'Saroornagar', 'Karmanghat', 'Chaitanyapuri', 'Mansoorabad', 'Hayathnagar'],
    problems: [
      ['Cockroaches', 'Common in restaurants, hostels and apartment kitchens.'],
      ['Rats and mice', 'Found in shops, godowns and houses near busy roads and drains.'],
      ['Termites', 'Attack wooden furniture and door frames in independent houses.'],
      ['Bed bugs', 'Seen in hostels and rented rooms with frequent changes of tenants.'],
    ],
    services: ['cockroach-control', 'rodent-control', 'termite-control', 'bed-bug-control'],
    faqs: [
      ['Do you provide pest control for restaurants in LB Nagar?', 'Yes. We treat restaurants, food shops and commercial kitchens for cockroaches, rats and flies, using gel-bait and treatments that are safe around food-prep areas.'],
      ['Do you cover Dilsukhnagar and Vanasthalipuram?', 'Yes. We cover Dilsukhnagar, Kothapet, Vanasthalipuram, Nagole, Saroornagar and all of LB Nagar.'],
      ['Do you offer regular pest control contracts for shops?', 'Yes. Ask our team about a maintenance plan with scheduled visits for shops, restaurants and offices.'],
    ],
  },
  {
    slug: 'pest-control-katora-houz', area: 'Katora Houz',
    title: 'GVR Pest Control in Katora Houz, Hyderabad | Local Office',
    description: 'GVR Pest Control near Katora Houz, Golconda: our local office on Bada Bazar Road. Termite, cockroach, rodent and bed bug control. Open 8 AM–8 PM, call 91545 66701.',
    lead: 'Looking for pest control near Katora Houz? Our office is close by at Golconda Fort, on Bada Bazar Road near Hanuman Temple.',
    intro: 'GVR Pest Control is based in the Golconda Fort area, close to Katora Houz. Homes, shops and offices in Katora Houz and the nearby lanes can call or WhatsApp us to book a free inspection, or visit our office on Bada Bazar Road. We handle cockroaches, termites, rats, bed bugs, mosquitoes and other common pests, with clear prices before any work starts.',
    nearby: ['Golconda Fort', 'Bada Bazar', 'Langar Houz', 'Tolichowki', 'Shaikpet', 'Karwan', 'Mehdipatnam', 'Gudimalkapur'],
    problems: [
      ['Cockroaches', 'In kitchens, shops and eateries in the old market lanes.'],
      ['Termites', 'In older buildings with wooden doors, frames and furniture.'],
      ['Rats', 'In shops, storage rooms and houses near drains.'],
      ['Mosquitoes', 'From stagnant water in drains and open areas.'],
    ],
    services: ['cockroach-control', 'termite-control', 'rodent-control', 'general-pest-control'],
    map: true,
    faqs: [
      ['Where is GVR Pest Control near Katora Houz?', 'Our office is at 9-10-14, Golconda Fort, Mohalla Gunj, Bada Bazar Road, Near Hanuman Temple, Hyderabad 500008, close to Katora Houz.'],
      ['What are your working hours?', 'We are open every day from 8 AM to 8 PM. Call or WhatsApp 91545 66701 to book.'],
      ['Can I visit the office to book a service?', 'Yes, you can visit the office, but the fastest way is to call or WhatsApp 91545 66701 to book a free inspection.'],
    ],
  },
];

function areaFaqs(a) {
  return [
    [`How much does pest control cost in ${a.area}?`, `Prices start at ₹1,000 for a 1 BHK depending on the pest. For example, cockroach control starts at ₹1,200 and termite control at ₹2,500 for a 1 BHK. Larger homes and commercial properties are quoted after a free inspection. See <a href="pricing.html">all prices</a>.`],
    ...a.faqs,
  ];
}

AREA_PAGES.forEach(a => {
  const svc = a.services.map(slug => SERVICES.find(s => s.slug === slug));
  const list = items => `<ul class="benefit-list">${items.map(p => `<li class="benefit-item"><span class="benefit-item__check">✓</span><span>${p}</span></li>`).join('')}</ul>`;
  const others = AREA_PAGES.filter(o => o.slug !== a.slug);
  const body = `
    <section class="section" style="padding-top:3rem;">
      <div class="container">
        <div class="section-header text-center">
          ${sectionTag('Local Service · ' + a.area)}
          <h1 class="section-title">${a.slug === 'pest-control-katora-houz' ? 'GVR Pest Control in Katora Houz, Hyderabad' : `Pest Control in ${a.area}, Hyderabad`}</h1>
          <p style="font-weight:600;margin-bottom:.75rem;">★ 4.7 on Google (99 reviews) · 15+ years · 10,000+ customers served</p>
          <p class="section-subtitle">${a.lead}</p>
        </div>
        <p class="about__paragraph" style="max-width:820px;margin:0 auto 1.5rem;">${a.intro}</p>
        <div class="about__cta-wrap" style="justify-content:center;">
          <a href="tel:${PHONE_TEL}" class="btn btn--primary">${ICONS.phone}<span>Call 91545 66701</span></a>
          <a href="${WA_BASE}?text=${encodeURIComponent(`Hi GVR Pest Control, I need pest control in ${a.area}.`)}" class="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">${ICONS.whatsapp}<span>WhatsApp Enquiry</span></a>
          <a href="booking.html" class="btn btn--secondary-outline">${ICONS.shield}<span>Book Free Inspection</span></a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;">Common Pest Problems in ${a.area}</h2>
        ${list(a.problems.map(([t, d]) => `<strong>${t}:</strong> ${d}`))}
      </div>
    </section>

    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;margin-bottom:1.25rem;">Popular Services in ${a.area}</h2>
        <div class="branch-grid">
          ${svc.map(s => `
          <div class="branch-card">
            <div class="branch-card__name">${s.name}</div>
            <p class="branch-card__address">${s.short}</p>
            <p style="font-weight:700;color:var(--color-secondary);margin:.5rem 0 1rem;">${s.prices ? `From ${formatRupees(s.priceFrom)} / 1 BHK` : 'Quote after free inspection'}</p>
            <a href="services/${s.slug}.html" class="btn btn--secondary-outline btn--sm"><span>${s.name} details</span></a>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <div class="section-header text-center"><h2 class="section-title">How We Work in ${a.area}</h2></div>
        <div class="process-steps">
          ${PROCESS.map((p, i) => `
          <article class="process-step">
            <div class="process-step__node"><span class="process-step__number">${p.n}</span>${i < PROCESS.length - 1 ? '<div class="process-step__line" aria-hidden="true"></div>' : ''}</div>
            <div class="process-step__body"><span class="process-step__label">Step ${p.n}</span><h3 class="process-step__title">${p.t}</h3><p class="process-step__desc">${p.d}</p></div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section telangana-section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;">Areas Near ${a.area} We Cover</h2>
        <div class="localities__chips">${a.nearby.map(l => `<span class="chip">${l}</span>`).join('')}</div>
        <p class="localities__note">Also see: ${others.map(o => `<a href="${o.slug}.html">${o.slug === 'pest-control-katora-houz' ? 'Katora Houz' : 'Pest control in ' + o.area}</a>`).join(' · ')} · <a href="areas-we-serve.html">All areas</a></p>
      </div>
    </section>
${a.map ? `
    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;">Our Office</h2>
        <p class="about__paragraph"><strong>GVR Pest Control</strong><br>${BRANCHES[0].address}<br>Open every day, 8 AM – 8 PM · <a href="tel:${PHONE_TEL}">91545 66701</a></p>
        <div class="contact-map" style="border-radius:16px;overflow:hidden;height:340px;"><iframe src="https://maps.google.com/maps?q=${encodeURIComponent(BRANCHES[0].mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="340" style="border:0;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="GVR Pest Control office map near Katora Houz"></iframe></div>
      </div>
    </section>
` : ''}
    <section class="section faq-section" style="padding-top:1rem;">
      <div class="container">
        <h2 class="section-title" style="font-size:1.5rem;margin-bottom:1.25rem;">Pest Control in ${a.area}: FAQs</h2>
        <div class="faq-accordion">
          ${areaFaqs(a).map(([q, ans]) => `
          <div class="faq-item">
            <button class="faq-question" aria-expanded="false"><span class="faq-question__text">${q}</span><span class="faq-question__icon" aria-hidden="true">+</span></button>
            <div class="faq-answer"><div class="faq-answer__inner"><p>${ans}</p></div></div>
          </div>`).join('')}
        </div>
      </div>
    </section>`;
  writeFile(`${a.slug}.html`, page('', `${a.slug}.html`, {
    title: a.title, description: a.description, canonical: `${a.slug}.html`,
    body: body + jsonLd({
      '@type': 'FAQPage',
      mainEntity: areaFaqs(a).map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans.replace(/<[^>]+>/g, '') } }))
    }) + jsonLd({
      '@type': 'Service', serviceType: 'Pest control', name: `Pest Control in ${a.area}, Hyderabad`,
      provider: { '@id': 'https://www.gvrpestcontrol.com/#business' },
      areaServed: { '@type': 'Place', name: `${a.area}, Hyderabad, Telangana` }
    })
  }));
});

const SITE_ORIGIN = 'https://www.gvrpestcontrol.com';
const STATIC_PAGES = [
  '', 'about.html', 'services.html', 'cleaning-services.html', 'products.html', 'gallery.html', 'sectors.html', 'pricing.html',
  'booking.html', 'branches.html', 'areas-we-serve.html', 'faq.html', 'contact.html',
  'privacy.html', 'terms.html',
  ...AREA_PAGES.map(a => `${a.slug}.html`)
];
const sitemapUrls = [
  ...STATIC_PAGES.map(p => `${SITE_ORIGIN}/${p}`),
  ...SERVICES.map(s => `${SITE_ORIGIN}/services/${s.slug}.html`)
];
// lastmod: today if the built page differs from the committed copy, else the date of its last commit.
function lastmodFor(u) {
  const { execFileSync } = require('child_process');
  const rel = path.join(OUT, u.slice(SITE_ORIGIN.length + 1) || 'index.html');
  const git = args => { try { return execFileSync('git', args, { encoding: 'utf8', cwd: __dirname }).trim(); } catch (e) { return null; } };
  const changed = git(['diff', '--numstat', 'HEAD', '--', rel]);
  const last = git(['log', '-1', '--format=%cs', '--', rel]);
  return (changed || !last) ? new Date().toISOString().slice(0, 10) : last;
}
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(u => `  <url><loc>${u}</loc><lastmod>${lastmodFor(u)}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFile('sitemap.xml', sitemapXml);

console.log('\nDone. Pages written to', OUT);
