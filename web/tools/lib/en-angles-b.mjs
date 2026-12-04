/* ══════════════════════════════════════════════════════════════
   Article angles, set two: power and lighting, plumbing and
   waterproofing, approvals, programme, operation and maintenance.
   ══════════════════════════════════════════════════════════════ */

const r = (t, i) => t.rooms[i % t.rooms.length];
const m = (t, i) => t.materials[i % t.materials.length];
const x = (t, i) => t.risks[i % t.risks.length];
const o = (t, i) => t.ops[i % t.ops.length];

export const ANGLES_B = [
  {
    k: "lighting",
    cat: "Power and lighting",
    title: (t, c) => `Power and lighting in ${t.of} ${c.in}`,
    h1: (t, c) => `Power and lighting in ${t.of} ${c.in}`,
    desc: (t, c) =>
      `Planning power and lighting for ${t.of} ${c.in}: loads, circuit separation, lighting ${r(t, 0)}, colour temperature and rendering, and the operating scenes.`,
    intro: (t, c) => [
      `Lighting is the cheapest way to spoil ${t.of} and the cheapest way to rescue it. A room with mid-grade materials and considered lighting looks better than a room in expensive marble under evenly spaced downlights, because the eye reads the distribution rather than the price.`,
      `This article covers both halves: the electrical calculation that makes the installation safe and sufficient, and the visual decision that lets ${r(t, 0)} and ${r(t, 1)} be seen as they should be.`,
    ],
    sections: (t, c) => [
      {
        title: `Loads before layouts`,
        paras: [
          `The first sheet in the electrical package is not the lighting layout, it is the load schedule: ${o(t, 0)}, ${o(t, 1)}, what each machine needs, what runs simultaneously, and a margin for growth. Without it the board is chosen by guesswork.`,
          `On many sites the real constraint is the capacity of the existing meter, and it gets discovered late, after the equipment is bought. So the available load is checked at the start rather than at installation, and an increase is applied for early, because that process runs on a timetable no contractor controls.`,
        ],
        items: [
          `Ask for a load schedule including the spare margin, not a list of appliances.`,
          `Check the available meter capacity before committing to ${o(t, 0)}.`,
        ],
      },
      {
        title: `Circuit separation: why things get split`,
        paras: [
          `Circuits are separated for practical reasons, not tidy ones: a heavy machine on its own circuit so it cannot take everything else down, wet areas on residual-current protection, lighting split so part can be switched off without all, and service sockets kept off the circuits serving guests.`,
          `In ${t.the} there is one more: whatever has to keep running after hours — ventilation, or moisture purge — goes on a circuit that does not die with the main switch. That small detail prevents a category of problem that only shows in the morning.`,
        ],
        items: [
          `Put whatever must run after closing on its own circuit.`,
          `Residual-current protection on every circuit in a wet area.`,
        ],
      },
      {
        title: `Three layers of light`,
        paras: [
          `Good lighting has three layers: ambient for the general level, task light focused on the work at ${r(t, 0)}, and accent on a surface or detail worth looking at. A space with one layer looks like an office or a store regardless of its materials.`,
          `Control completes the layers: saved operating scenes — opening, trading, closing — instead of one switch taking everything to maximum. This needs no complex system, only a considered grouping of circuits and dimming where it earns its place.`,
        ],
        items: [],
      },
      {
        title: `Colour temperature and colour rendering`,
        paras: [
          `Colour temperature sets the mood of a room; colour rendering sets its honesty. In ${t.the} honesty matters wherever a face, a product or a material is judged: a poor-rendering source makes everything look flat even when the overall level is adequate.`,
          `The working rule: one colour temperature, held consistently through a single space; high rendering wherever colour is judged; and no mixing of widely different sources in one view. Mixing shows up in photographs before it shows to the eye.`,
        ],
        items: [
          `Hold one colour temperature within a single space.`,
          `Specify high colour rendering wherever colour is judged.`,
        ],
      },
      {
        title: `Recurring lighting mistakes`,
        paras: [
          `Three dominate: an even grid on the ceiling that erases all gradation, a source left in the seated person's line of sight, and light coming straight down onto a face, which carves a hard shadow under the eyes — fatal wherever someone looks in a mirror.`,
          `The cure is not more fittings but a different position, angle and optic. One trial on site with a temporary source, before the ceiling is closed, saves a complete rework.`,
        ],
        items: [
          `Trial the position with a temporary source before closing the ceiling.`,
          `Keep the source out of the seated line of sight.`,
        ],
      },
      {
        title: `Emergency lighting and safety`,
        paras: [
          `Emergency lighting and exit signs are not decorative items to be cut when the budget tightens: they are what is visible when the power fails. They sit on the escape route and are never obscured by decoration or signage.`,
          `And the system is tested for real, by cutting the supply and watching what lights and for how long. The test is logged and repeated periodically after opening, because the batteries in those units expire silently.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `How do I know the power supply is adequate for ${t.of}?`,
        a: `From a load schedule covering ${o(t, 0)}, every appliance, what runs simultaneously and a growth margin — then by checking the available meter capacity before the equipment is committed.`,
      },
      {
        q: `Why does the lighting look flat despite the number of fittings?`,
        a: `Because the layers are missing and the grid is even, or because colour rendering is low. Quantity alone does not make lighting; distribution, angle and quality do.`,
      },
      {
        q: `Which colour temperature should I use?`,
        a: `Whatever suits the function, provided it is held consistently within the space. Mixing widely different sources in one view is what spoils the impression, not the figure itself.`,
      },
      {
        q: `Do I need a smart control system?`,
        a: `Not necessarily. Grouping circuits into operating scenes — opening, trading, closing — with dimming where it earns its place delivers most of the benefit without added complexity or a system that itself needs support.`,
      },
    ],
  },

  {
    k: "plumbing",
    cat: "Plumbing and waterproofing",
    title: (t, c) => `Plumbing and waterproofing in ${t.of} ${c.in}`,
    h1: (t, c) => `Plumbing and waterproofing in ${t.of} ${c.in}`,
    desc: (t, c) =>
      `Plumbing and waterproofing decisions in ${t.of} ${c.in}: falls, drain positions, membrane continuity, and the pre-finish tests that prevent ${x(t, 0)}.`,
    intro: (t, c) => [
      `Water is the first adversary of ${t.of}. It finds the smallest gap, travels where nobody can see, and surfaces a long way from the fault. That is why repairing a leak after the finishes are on costs many times what preventing it would have cost.`,
      `This article covers reading the floor and wall as layers, how the membrane is inspected before it disappears, and which tests must never be deferred in ${t.the}.`,
    ],
    sections: (t, c) => [
      {
        title: `Falls before tile`,
        paras: [
          `A fall is not a cosmetic detail. It is what sends water to the drain instead of letting it stand. It is set from the furthest point to the gully, built into the screed, and checked with a level before anything is laid over it.`,
          `And it is tested with water rather than by eye: poured, then watched for where it goes and where it stops. In ${r(t, 0)} particularly, standing water is the beginning of ${x(t, 0)} and the source of an odour no cleaning removes.`,
        ],
        items: [
          `Test the falls with real water before tiling, and again after.`,
          `Do not rely on tile to correct a level screed.`,
        ],
      },
      {
        title: `Drains: how many, where, and what diameter`,
        paras: [
          `A single gully in the middle of a wide floor leaves corners the water never reaches. The number follows the area and the volume of water expected, and the position is chosen so it does not end up under a fixed fitting that prevents cleaning it.`,
          `Diameter follows the largest expected discharge, not the average. An undersized drain performs well in normal use and fails at the first large dump or deep clean — which is exactly when most problems appear.`,
        ],
        items: [
          `Confirm every gully can be opened and cleaned after the fit-out.`,
          `Size the diameter on the largest expected discharge, not the average.`,
        ],
      },
      {
        title: `Waterproofing as one continuous layer`,
        paras: [
          `Waterproofing does not fail mid-sheet; it fails at the edge: the floor-to-wall corner, the threshold, and around every pipe that passes through it. So it is turned up the wall to an adequate height and every penetration is treated with a collar compatible with the same system.`,
          `Mixing systems is a recurring error: membrane from one manufacturer, tape from another, adhesive chosen on site. The system should be one system with its own accessories, applied at the recommended thickness and number of coats rather than at whatever is judged on site.`,
        ],
        items: [
          `Use one waterproofing system with its own accessories, not mixed products.`,
          `Turn the membrane up the wall and collar every penetration.`,
        ],
      },
      {
        title: `Flood test and line pressure`,
        paras: [
          `The flood test is the decisive check: the drain is plugged, the area flooded and left for a sufficient period with the water level marked, then the difference is read and what lies below and beside it is inspected. Any drop in level means a path for water that has to be found.`,
          `Supply lines are pressure-tested before covering and left under pressure for a period with the reading recorded. Those two tests, with their photographs and dates, are what removes the argument later.`,
        ],
        items: [
          `Do not cover the membrane before a flood test documented with photograph and date.`,
          `Leave the supply lines under pressure for a period with the reading recorded.`,
        ],
      },
      {
        title: `Joints and the surrounding materials`,
        paras: [
          `Leaks happen where one surface ends and another begins: at the joint, at a door edge, around the fittings. Joint materials are chosen to resist both water and whatever cleans the place, and are applied at a width and depth that let them work instead of being forced in.`,
          `${m(t, 0)} and ${m(t, 3)} each need their own edge detail. That edge detail is the most neglected thing on a drawing and the most complained about once the place is running.`,
        ],
        items: [],
      },
      {
        title: `After commissioning: what to watch`,
        paras: [
          `The first weeks of operation are the real observation period: ceilings under wet areas, the adjoining walls, around the fittings, and the base of ${r(t, 0)}. Any trace of damp is logged with its position and date before it is treated.`,
          `Then it enters the maintenance schedule: clearing gullies, checking joints, reviewing the condition of ${o(t, 2)}. ${x(t, 0)} caught early is a small repair; caught late it is demolition.`,
        ],
        items: [
          `Inspect beneath wet areas during the first weeks of operation.`,
          `Put gully clearing and joint inspection into the maintenance schedule.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the most important test before finishing ${t.of}?`,
        a: `The flood test on the waterproofing, with the water level marked and the difference read after a sufficient period, followed by a pressure test on the supply lines. Both are photographed and dated.`,
      },
      {
        q: `Where does waterproofing usually fail?`,
        a: `At the edge rather than mid-surface: the floor-to-wall corner, the threshold, and around every pipe passing through the layer. That is why each penetration is collared with the system's own accessory.`,
      },
      {
        q: `How many drains does the space need?`,
        a: `It follows the area and the volume of water expected, not a fixed count. One gully in a wide floor leaves corners where water stands, and that is where odour and leaks begin.`,
      },
      {
        q: `Can a leak be fixed without demolition?`,
        a: `Sometimes, if the fault sits close to an exposed surface, but water usually travels well away from the fault, so reaching it means opening up. Preventing it before the finishes go on is far cheaper.`,
      },
    ],
  },

  {
    k: "permits",
    cat: "Approvals",
    title: (t, c) => `Approvals and authorities for ${t.of} ${c.in}`,
    h1: (t, c) => `Approvals and authorities for ${t.of} ${c.in}`,
    desc: (t, c) =>
      `What to check before fitting out ${t.of} ${c.in}: safety, exits and ventilation requirements, the documents to prepare, and how to keep an approval from delaying the opening.`,
    intro: (t, c) => [
      `Much of the delay on ${t.of} does not happen on site; it happens on paper. An approval waiting on a document, or a detail required to be changed after it was built. That kind of delay is the least excusable and the easiest to prevent, because it is managed from day one.`,
      `This article sets out the practical frame: what requirements to review before drawing, what documents to prepare, and how to sequence the work so nothing gets built that will be required to change. The precise detail is confirmed with the competent authority ${c.in}, because requirements differ and get updated.`,
    ],
    sections: (t, c) => [
      {
        title: `Read the requirements before you draw`,
        paras: [
          `Requirements are not a stamp at the end; they are constraints that enter the design at the start: escape route width, the number of exits and the travel distances, ventilation requirements, fire compartmentation, accessibility provisions, and specifications for certain materials.`,
          `Anyone who draws first and asks afterwards pays for the change twice: once on the drawing and once on site. For ${t.the}, the requirements for its own activity are what matter, because what is required in ${r(t, 0)} differs from what is required in a general space.`,
        ],
        items: [
          `Review the activity's requirements with the competent authority before the drawing is approved.`,
          `Put the escape route and its width into the first drawing, not the last.`,
        ],
      },
      {
        title: `Safety: the part that is never traded`,
        paras: [
          `Safety items are the last to be reduced and the first to be inspected: unobstructed exits, emergency lighting and signage, detection and suppression according to the activity, and finishes with an appropriate rating on escape routes.`,
          `Many breaches arise not from the construction but from the decoration afterwards: a panel covering a sign, furniture narrowing an exit route, a curtain across a fire door. So the route is reviewed after the space is fully furnished, not only after the finishes are done.`,
        ],
        items: [
          `Review the escape route after the furniture and decoration are in, not before.`,
          `Test the emergency lighting by actually cutting the supply.`,
        ],
      },
      {
        title: `Documents: what to prepare early`,
        paras: [
          `Prepare early whatever takes time outside your control: the lease and proof of standing, the architectural, electrical and mechanical drawings, material specifications and certificates where they are required, and details of the trades.`,
          `A single missing document stops a whole chain. The practical method is to write the document list in the first week and give every item an owner and a date, so the gap shows early while there is still time to close it.`,
        ],
        items: [],
      },
      {
        title: `Sequencing work around approvals`,
        paras: [
          `The rule: do not build what might be required to change. Work touching safety, exits, ventilation and compartmentation is approved before it is built; purely cosmetic work can proceed without waiting.`,
          `That sequencing turns waiting from a full stop into a partial one: the team works on what is not waiting while the approval runs its course. ${c.ar} gets the travel times and appointment realities it actually needs in the programme.`,
        ],
        items: [
          `Build nothing that touches safety before it is approved.`,
          `Order the programme so the team always has work that is not waiting.`,
        ],
      },
      {
        title: `Neighbours and working inside a complex`,
        paras: [
          `Working inside a mall or an occupied building has its own conditions: set hours, a defined route for materials and waste, protection to the common areas, and limits on noise and dusty work. Those conditions enter both the programme and the cost.`,
          `Building management approval is usually needed before the first day, together with insurance on the works. Ignoring this item produces the most disruptive kind of stoppage, because it arrives without warning.`,
        ],
        items: [],
      },
      {
        title: `Closing out: what is collected before opening`,
        paras: [
          `Before opening, one file is assembled: approvals, test reports, material certificates, as-built drawings, equipment manuals and warranties, and the maintenance schedule. That file is an asset of the place, not paperwork to be filed and forgotten.`,
          `Its value shows at the first breakdown, at the first inspection, and at any later sale or letting. Without it, the building gets rediscovered by guesswork every time something goes wrong.`,
        ],
        items: [
          `Collect approvals, tests and warranties into one file.`,
          `Keep the as-built drawings, not only the design set.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is reviewed first before fitting out ${t.of} ${c.in}?`,
        a: `The activity's requirements with the competent authority: exits and their routes, ventilation, fire compartmentation and accessibility. They are read before the drawing, because they are design constraints rather than a final stamp.`,
      },
      {
        q: `Can I start on site before approval?`,
        a: `You can start on work that does not touch safety, exits or ventilation. Building anything that might be required to change is a risk paid for twice.`,
      },
      {
        q: `What usually delays an approval?`,
        a: `A missing document, or a drawing that no longer matches what was built. A document list written in the first week, with an owner and a date per item, prevents most of it.`,
      },
      {
        q: `Do requirements differ between cities?`,
        a: `The detail can differ and gets updated, which is why it is confirmed with the competent authority ${c.in} rather than carried over from a project in another city.`,
      },
    ],
  },

  {
    k: "timeline",
    cat: "Programme",
    title: (t, c) => `Stages and programme for ${t.of} ${c.in}`,
    h1: (t, c) => `Stages and programme for ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How the stages of ${t.of} ${c.in} are sequenced from survey to commissioning, what really moves the duration, and how to stop one pending decision halting the whole site.`,
    intro: (t, c) => [
      `Duration on ${t.of} is not measured in working days but in the number of times the work waits. A capable crew stands idle for a week over a colour decision, or over a material nobody ordered in time, and the time disappears into a gap with no work in it.`,
      `This article sequences the stages in the order that never reopens finished work, explains what actually moves the duration, and how the programme is managed so it does not become a promise that gets broken.`,
    ],
    sections: (t, c) => [
      {
        title: `Before site: survey and decisions`,
        paras: [
          `The real clock starts before the first day on site: a survey, a measure of what exists, a drawing, material approvals, and orders for anything with a long lead time. Shortening this stage lengthens everything after it.`,
          `What gets forgotten here most often is the long-lead items: ${m(t, 0)} in a special size, or ${o(t, 0)} to a particular specification. These are ordered very early, because their arrival is in nobody's hands on site.`,
        ],
        items: [
          `Order the long-lead items before any work starts on site.`,
          `Approve the principal materials before the strip-out begins.`,
        ],
      },
      {
        title: `Strip-out and services: the stage nobody sees`,
        paras: [
          `After the strip-out and waste removal come the concealed services: water, drainage, power, air and whatever ${o(t, 0)} requires. The stage looks slow with nothing visible to show, and it is the most important stage in the project.`,
          `Compressing it to show fast progress is the root of most post-opening problems. Anything closed without a test gets opened later by breaking it out, and the time saved is paid back with interest.`,
        ],
        items: [
          `Do not accept visible progress in exchange for untested concealed work.`,
          `Document every test before covering.`,
        ],
      },
      {
        title: `Waterproofing, finishes and fittings`,
        paras: [
          `Once the tests pass, waterproofing comes first, then the finishes, then the fittings. These stages follow and partly overlap, but under one condition: no surface is finished before what lies beneath it is complete, and nothing is fitted to a surface that has not dried or been accepted.`,
          `This is where early material approval pays off: the crew does not stand waiting on a colour, and is not forced onto an available substitute because the approved product never came. Most delay in this stage is in supply rather than in the work.`,
        ],
        items: [],
      },
      {
        title: `What actually moves the duration`,
        paras: [
          `Four factors govern it: the condition of the site and how much remedial work it needs, the extent of mechanical and electrical work, the lead time on special items, and the speed of the owner's decisions. The first three can be estimated; the fourth is the one that surprises.`,
          `So it helps to put a column in the programme for the decisions required from the owner, with their dates. Once an owner sees that one late decision holds three stages, it gets settled in days instead of weeks.`,
        ],
        items: [
          `Ask for a programme that names the decisions required from you, with dates.`,
          `Appoint one person who holds the decision on your side.`,
        ],
      },
      {
        title: `Commissioning and the defects period`,
        paras: [
          `Before opening, the systems are run in conditions close to real operation and watched: ${o(t, 0)}, ${o(t, 1)}, the ventilation and the drainage. That stage is programmed; it is not left as a day added at the end.`,
          `Then a defects period opens, in which snags are logged and closed one at a time with a date. A project handed over without that period gets repaired in front of customers.`,
        ],
        items: [
          `Programme commissioning as a stage, not as an extra day.`,
          `Fix a defects period and a snag list closed item by item with dates.`,
        ],
      },
      {
        title: `How to read a promise of a short programme`,
        paras: [
          `A short duration is not a fault if it has an explanation: two crews, two shifts, locally available materials, or a smaller scope. The right question is not how long, but how.`,
          `A promise with no explanation is paid for later out of quality or out of scope: concealed work with no test, or an item dropped and later charged as a variation. ${c.ar} adds supply time and the working hours the site is allowed.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `How long does fitting out ${t.of} take?`,
        a: `It follows the condition of the site, the extent of mechanical and electrical work, the lead time on special items, and the speed of the owner's decisions. No duration is sound without a site visit and a written scope.`,
      },
      {
        q: `What is the biggest cause of delay?`,
        a: `A decision pending with the owner, or a material not ordered in time. That is why a programme naming the required decisions with dates, and one person holding the decision, helps so much.`,
      },
      {
        q: `Can the project be accelerated?`,
        a: `Yes, at a cost: two crews, two shifts, or locally available materials instead of imported ones. Acceleration that comes from dropping a test or compressing concealed work is not acceleration; it is a deferred problem.`,
      },
      {
        q: `When does work start on site?`,
        a: `After the drawing and the principal materials are approved and the long-lead items ordered. Starting before that produces a stoppage in the middle of the stages.`,
      },
    ],
  },

  {
    k: "maintenance",
    cat: "Operation and maintenance",
    title: (t, c) => `Operating and maintaining ${t.of} ${c.in}`,
    h1: (t, c) => `Operating and maintaining ${t.of} ${c.in}`,
    desc: (t, c) =>
      `An operation and maintenance plan for ${t.of} ${c.in}: what to check daily, weekly and annually, servicing ${o(t, 0)}, and how to stop ${x(t, 2)} recurring.`,
    intro: (t, c) => [
      `${t.the} is judged a year on, not at handover. What separates a place that keeps its appearance from one that wears out is not the materials alone but a written operating plan and somebody responsible for it.`,
      `This article sets out a practical plan: what gets checked at what interval, what gets logged, what needs a specialist and what the site team can handle. All of it rests on one idea: the cheap maintenance is the maintenance done before the failure.`,
    ],
    sections: (t, c) => [
      {
        title: `Daily: what the operating team sees`,
        paras: [
          `Some things are noticed every day with no instruments: an unfamiliar smell, standing water in ${r(t, 0)}, a new noise from ${o(t, 0)}, a surface changing colour. Those observations are the real early-warning system.`,
          `A simple sheet filled in daily by the site team helps, because a major failure is preceded by a small trace that gets seen and not recorded. The log is what turns a passing observation into a repair made in time.`,
        ],
        items: [
          `A short daily check sheet completed by the site team.`,
          `Log any new smell, noise or damp trace with its position and date.`,
        ],
      },
      {
        title: `Weekly: the cleaning that protects the materials`,
        paras: [
          `Cleaning is part of maintenance, not of appearance: gullies opened and cleared, filters reviewed, joints inspected, and surfaces cleaned with the recommended agent rather than the strongest one to hand.`,
          `The commonest cause of finish damage in ${t.the} is the wrong cleaning agent: it dulls the gloss, opens the joint, or shifts the colour. So the cleaning schedule is handed over with the project and whoever actually cleans is trained on it.`,
        ],
        items: [
          `Use only the recommended cleaning agents, and train whoever cleans.`,
          `Open and clear the gullies weekly, not when they block.`,
        ],
      },
      {
        title: `${o(t, 0)}: service by the manual`,
        paras: [
          `Every machine has an interval, consumables and indicators. ${o(t, 0)} and ${o(t, 1)} need periodic inspection and the replacement of defined parts. The manual states that precisely, and ignoring it is what shortens the life.`,
          `It helps to keep a record per machine: installation date, what was replaced and when, and the readings taken. When performance drifts, you can tell whether it is a fault or maintenance that never happened.`,
        ],
        items: [
          `Keep a service record per machine: installation, replacements, readings.`,
          `Buy consumables before they are needed, not after a stoppage.`,
        ],
      },
      {
        title: `Annual: the inspection that catches the drift`,
        paras: [
          `Some deterioration happens slowly enough that nobody notices daily: a joint opening slightly, a membrane tiring at the edge, a fixing loosening, a fall changing with settlement. An annual inspection is what catches it.`,
          `The inspection covers what cannot be seen: under the wet areas, above the suspended ceiling, and the condition of fixings in exposed positions. ${c.ar} adds to that inspection whatever its climate demands.`,
        ],
        items: [],
      },
      {
        title: `When to call a specialist`,
        paras: [
          `Some work is not for the site team: anything touching the waterproofing, the electrical circuits, equipment under warranty, or work needing measuring instruments. Attempting it in-house can void the warranty and raise the final cost.`,
          `That boundary is written into the maintenance plan in advance: what is done in-house, what is called in, and how quickly. Being clear here saves time at the moment when time is expensive.`,
        ],
        items: [
          `Write into the plan what is in-house and what needs a specialist.`,
          `Check the warranty conditions before any in-house repair.`,
        ],
      },
      {
        title: `How to stop ${x(t, 2)} recurring`,
        paras: [
          `If ${x(t, 2)} recurs, it is not a fault but a symptom: usually a construction detail or a wrong operating mode. Repeating the same repair without addressing the cause is repeated spending with no result.`,
          `The method: log each recurrence with its date and its circumstances, then read the pattern. If it recurs at a particular time or after a particular activity, the cause lies in the circumstances rather than in the part, and the fix belongs in the detail or in the operating mode.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the most important maintenance item in ${t.of}?`,
        a: `Filters, gullies and joints: three cheap items whose neglect raises the consumption of ${o(t, 0)} and starts ${x(t, 0)}. They are checked on a written interval, not when a problem appears.`,
      },
      {
        q: `Do I need a maintenance contract?`,
        a: `It helps where equipment needs measuring instruments or sits under warranty. What the site team can do — clean, watch and log — stays in-house under a written plan.`,
      },
      {
        q: `Why do finishes wear out so quickly?`,
        a: `Usually from the wrong cleaning agent or repeated cleaning with a harsh one, rather than a weak finish. That is why the cleaning schedule is handed over and whoever cleans is trained on it.`,
      },
      {
        q: `What should I ask for at handover so I can maintain the place?`,
        a: `As-built drawings, equipment manuals and warranties, a first maintenance schedule, the list of recommended and excluded cleaning agents, and the concealed-work photographs.`,
      },
    ],
  },
];
