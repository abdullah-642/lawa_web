/* ══════════════════════════════════════════════════════════════
   Article angles, set one: execution, cost, choosing a contractor,
   common mistakes, materials, ventilation.

   Two rules hold across every angle:
   • No invented number — no price, no percentage, no project count,
     no guaranteed duration. What is not known is described by what
     determines it, never by a figure.
   • No promise of a service, licence or body the site does not
     already state.
   ══════════════════════════════════════════════════════════════ */

const r = (t, i) => t.rooms[i % t.rooms.length];
const m = (t, i) => t.materials[i % t.materials.length];
const x = (t, i) => t.risks[i % t.risks.length];
const o = (t, i) => t.ops[i % t.ops.length];

export const ANGLES_A = [
  {
    k: "execution",
    cat: "Fit-out guide",
    title: (t, c) => `Fitting out ${t.of} ${c.in} | drawing to handover`,
    h1: (t, c) => `Fitting out ${t.of} ${c.in}`,
    desc: (t, c) =>
      `A working guide to fitting out ${t.of} ${c.in}: the order of the stages, decisions about ${r(t, 0)} and ${r(t, 1)}, the checks before anything is covered, and what to review at handover.`,
    intro: (t, c) => [
      `Fitting out ${t.of} does not start with the look. It starts with ${t.pain}. A drawing that works on paper stands or falls at the first detail: the edge where a layer stops, the joint between two faces, an opening nobody routed a service to. ${c.ar} adds the climate to that calculation.`,
      `This guide covers how to read the space before anything is demolished, how to sequence the work so nothing finished has to be opened again, and which tests belong before the concealed work disappears. Every section is written in the names of ${t.the} itself rather than in language that would fit any project.`,
    ],
    sections: (t, c) => [
      {
        title: `Read the space before demolition`,
        paras: [
          `The first step is not laying out furniture. It is surveying what exists: real dimensions, clear height under the slab, column positions, the supply and drainage routes already available, and the capacity of the distribution board. That survey decides what is possible before anything is bought.`,
          `Then ${r(t, 0)}, ${r(t, 1)} and ${r(t, 2)} are set on the same drawing, and each is checked for the water, power and air it needs. Most late variations come from a space placed where its service cannot reach it, which forces the team to break open work already done.`,
        ],
        items: [
          `Record the clear height after the ceiling and service routes, not the structural height.`,
          `Confirm the board capacity before committing to ${o(t, 0)}.`,
        ],
      },
      {
        title: `Sequence it so nothing finished is reopened`,
        paras: [
          `The right order saves more than any discount: strip out, concealed services, tests, waterproofing and insulation, finishes, fittings, then commissioning. Skipping a step in that order is paid for later in breaking out and redoing.`,
          `In ${t.the} the concealed work is the dangerous part, because ${x(t, 0)} only appears once the place is running, and by then the finish is over the fault. So services are tested and photographed before insulation or tile is laid.`,
        ],
        items: [
          `Close no concealed work without a test and a dated photograph.`,
          `Put commissioning in the programme as a stage, not as a day bolted on at the end.`,
        ],
      },
      {
        title: `${r(t, 0)} and ${r(t, 1)}: the decisions you do not revisit`,
        paras: [
          `Some decisions get buried in concrete and blockwork and cannot be revisited without demolition: floor level and falls, drain positions, the supply route, where ${o(t, 1)} sits, and the width of openings. These are settled on the drawing and then marked out on site in chalk before anything is built.`,
          `What can be revisited later — colour, fabric, a replaceable light fitting, loose furniture — does not deserve to hold up the first stage. Separating the two is what protects the programme from waiting on a decision that could have waited.`,
        ],
        items: [],
      },
      {
        title: `${m(t, 0)} and ${m(t, 1)}: bought on a specification, not a photograph`,
        paras: [
          `A material is ordered against a written specification: type, thickness, absorption or slip rating where it matters, and the fixing system the manufacturer approves. A photograph on its own will not stop a lookalike arriving that does not do the same job.`,
          `Sample approval is recorded too: a signed sample stays on site until handover, and what is delivered is measured against it. ${c.ar} adds to the specification whatever the climate demands in resistance and in cleanability.`,
        ],
        items: [
          `Ask for the manufacturer's own fixing system, not an adhesive chosen on site.`,
          `Keep a signed sample of every principal material until handover.`,
        ],
      },
      {
        title: `Concealed work and the hold points`,
        paras: [
          `Before anything is covered, tests happen that cannot be deferred: pressure on the water lines, a real drainage test by pouring water and watching the falls, continuity of the waterproofing, and a check of cable routes and loads. Each test is logged with its result and its date.`,
          `Every penetration through a membrane or barrier is photographed before it is covered — a pipe, a stud, a ceiling hanger — because ${x(t, 1)} starts at exactly those points. That record is what makes maintenance a year later possible without guesswork.`,
        ],
        items: [
          `Photograph every penetration with its sealing detail before covering.`,
          `Repeat the drainage test after tiling, not only before.`,
        ],
      },
      {
        title: `Commissioning and handover`,
        paras: [
          `Handover is not a clean and a set of keys. ${o(t, 0)} and ${o(t, 2)} are run in conditions close to real operating conditions, and what happens is watched: temperature, humidity, noise, drainage, and anything that condenses, leaks or vibrates.`,
          `Then the paperwork is handed over with the keys: as-built drawings, equipment manuals, a first maintenance schedule, and a closed snag list. A project handed over without that file gets maintained by guesswork.`,
        ],
        items: [
          `Ask for as-built drawings, not the design drawings.`,
          `Fix a defects period after commissioning in which the snags are closed.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the first step in fitting out ${t.of} ${c.in}?`,
        a: `Surveying the existing space: real dimensions, clear height, drainage and supply routes, and the capacity of the distribution board. That survey decides what can be built before any look is drawn.`,
      },
      {
        q: `Which stage carries the most risk?`,
        a: `The concealed work, because ${x(t, 0)} only shows once the place is running and the finish is already over it. Testing and photographing before covering is what prevents that.`,
      },
      {
        q: `Can ${t.of} be fitted out in phases?`,
        a: `Yes, provided the concealed services and the waterproofing are completed in full in the first phase, and later phases are limited to work that can be added without breaking anything open.`,
      },
      {
        q: `How do I know handover is complete?`,
        a: `By commissioning in conditions close to real operation, and by holding as-built drawings, equipment manuals, a maintenance schedule and a closed snag list.`,
      },
    ],
  },

  {
    k: "cost",
    cat: "Cost",
    title: (t, c) => `What drives the cost of ${t.of} ${c.in}`,
    h1: (t, c) => `What drives the cost of ${t.of} ${c.in}`,
    desc: (t, c) =>
      `The factors that move the cost of ${t.of} ${c.in}: the condition of the space, the grade of ${m(t, 0)}, the work around ${o(t, 0)}, and the items left out of a quote that surface later.`,
    intro: (t, c) => [
      `The first question about any ${t.of} is what it costs, and the honest answer is that the figure follows decisions nobody has taken yet. Two identical floor areas can differ widely because one needs its substrate reworked and the other does not.`,
      `This article carries no prices, because a figure written without a site visit misleads more than it helps. It sets out instead what moves the figure up and down, so you can read a quote and know where to negotiate and where cutting is a false economy.`,
    ],
    sections: (t, c) => [
      {
        title: `The condition of the space, before any finish`,
        paras: [
          `The biggest gap between two quotes for the same ${t.of} comes from the state of the site. Does the floor need falls and waterproofing rebuilt? Does existing drainage reach ${r(t, 0)}? Will the board carry ${o(t, 0)}? Every no there is an added item.`,
          `A space that already carries an old fit-out can cost more than a bare shell, because the strip-out, the waste removal and whatever appears underneath are all work that has to be priced. A site visit before pricing is what turns those questions from a surprise into a written item.`,
        ],
        items: [
          `Ask for strip-out and substrate works as a separate item.`,
          `Confirm board capacity before the equipment is committed.`,
        ],
      },
      {
        title: `Material grade: three levels behind one look`,
        paras: [
          `${m(t, 0)} and ${m(t, 1)} come in grades far apart in price, and the finished look can be close to identical in a photograph while the service life is not. The difference does not show at handover; it shows in the third year.`,
          `The working rule: raise the grade on anything that cannot be replaced without demolition — waterproofing, concealed services, wet-area floors — and lower it on what swaps out easily, like loose furniture, fabric and replaceable fittings. Negotiating down on waterproofing is the most expensive saving in the project.`,
        ],
        items: [],
      },
      {
        title: `Mechanical and electrical: the underestimated line`,
        paras: [
          `Many owners read a quote as a finishing job, when ${o(t, 0)}, ${o(t, 1)}, ventilation and drainage can carry a large share of the figure. They are also the items hardest to add afterwards.`,
          `Trimming them shows quickly: ${x(t, 0)} and ${x(t, 1)} are direct results of saving on a stage nobody sees. Cutting here is paid back in maintenance and in downtime.`,
        ],
        items: [
          `Ask for the mechanical and electrical items itemised by quantity, not as a lump sum.`,
          `Check that the capacity of ${o(t, 0)} matches the volume of the space rather than falling short of it.`,
        ],
      },
      {
        title: `The items that get forgotten and return as an invoice`,
        paras: [
          `Incomplete quotes leave out the same things: waste removal, access equipment, night work where the site sits inside a mall, insurance, temporary services, correcting whatever appears under the old finish, and the cost of approvals.`,
          `Having those items in a quote is not expensive; it is clear. The cheaper quote without them becomes, once they are added, the more expensive one — with the difference that it also added time and an argument.`,
        ],
        items: [
          `Compare quotes only after the scope has been made identical.`,
          `Agree how a variation will be priced before signing, not when one arrives.`,
        ],
      },
      {
        title: `The programme and its effect on the figure`,
        paras: [
          `Speed is priced: two crews, materials bought locally instead of imported, extra hours. Delay is priced too, but to the owner: rent on a space that is not trading, and staff on payroll before opening.`,
          `So a quote is read together with its programme, not apart from it. A cheaper quote on a longer programme can be the more expensive one ${c.in} if the rent is running and the space is not producing.`,
        ],
        items: [],
      },
      {
        title: `How to read one quote against another`,
        paras: [
          `Level the scope first: the same items, the same quantities, the same specifications, the same limits of responsibility. Then compare. Any item present in one quote and absent in another is queried before the comparison, not after.`,
          `And read the payment terms with the figure. Instalments tied to accepted milestones protect both sides; a large first payment with nothing delivered against it moves the risk entirely to you.`,
        ],
        items: [
          `Tie every payment to a described, accepted milestone in the contract.`,
          `Ask for a priced schedule of quantities rather than one figure for "full fit-out".`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `How much does ${t.of} ${c.in} cost?`,
        a: `No figure is sound without a site visit: cost follows the condition of the space, the grade of materials, the extent of mechanical and electrical work, and the programme required. A visit, then a detailed schedule of quantities, is the route to a figure you can rely on.`,
      },
      {
        q: `Where should I not economise in ${t.the}?`,
        a: `On anything that cannot be replaced without demolition: waterproofing, concealed services, the capacity of ${o(t, 0)}, and wet-area floors. Savings there come back as maintenance and as downtime.`,
      },
      {
        q: `Why do quotes for the same project differ so much?`,
        a: `Usually because the scope differs: strip-out, substrate works, waste removal, specifications. Level the scope first and the gap generally narrows sharply.`,
      },
      {
        q: `Is the cheapest quote the best value?`,
        a: `Not if its scope is short or its programme is long. Missing items are added later at a higher price, and a long programme costs rent and salaries before the space trades.`,
      },
    ],
  },

  {
    k: "contractor",
    cat: "Choosing a contractor",
    title: (t, c) => `Choosing a contractor for ${t.of} ${c.in}`,
    h1: (t, c) => `Choosing a contractor for ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How to choose a contractor for ${t.of} ${c.in}: what to ask for before signing, how to read the quote, and the questions that reveal real experience of ${r(t, 0)} and ${o(t, 0)}.`,
    intro: (t, c) => [
      `Choosing the contractor decides the outcome of ${t.of} more than any other choice, because it precedes every detail and governs them all. The difficulty is that on paper every bid looks alike: good photographs, words about quality, and a figure at the end.`,
      `This article sets out specific questions only someone who has actually built ${t.of} can answer, what documents to ask for before signing, and what to read in the contract before you do.`,
    ],
    sections: (t, c) => [
      {
        title: `Documents before any talk of price`,
        paras: [
          `Ask for documents, not assurances: a valid commercial registration covering the activity, contact details for past projects you can visit, insurance on the works, and the name of the person who will actually run your project rather than a job title.`,
          `It helps to ask for a project that has been running for a while rather than one handed over yesterday. ${t.the} is judged a year into operation: has ${m(t, 0)} held up? Has ${x(t, 0)} appeared?`,
        ],
        items: [
          `Ask to visit a project that has been operating for a while, not only to see photographs.`,
          `Learn the project manager's name and how many projects they run at once.`,
        ],
      },
      {
        title: `Questions that reveal experience of ${t.the} specifically`,
        paras: [
          `A general contractor may finish a space well and still fail at ${t.of}, because ${t.pain} calls for particular knowledge. Ask what only experience answers: how do you deal with ${x(t, 0)}? Which fixing system do you use for ${m(t, 0)}, and why? How do you size ${o(t, 0)}?`,
          `A good answer is detailed and hedged: it names conditions and exceptions, says "it depends" and then explains on what. The answer that promises everything without a condition is the weakest answer of all.`,
        ],
        items: [],
      },
      {
        title: `Reading the quote: scope before figure`,
        paras: [
          `A good quote describes what will be built, in quantities and specifications, and states plainly what sits outside its scope. A weak one writes "complete fit-out" and a number, leaving every later disagreement open.`,
          `Look for the exclusions in particular: who carries the approvals? Who removes the waste? What happens if something is found under the old finish? Those lines, not the photographs, are what you compare.`,
        ],
        items: [
          `Ask for a written "not included" list in the quote.`,
          `Compare after levelling the scope, never on the bottom line.`,
        ],
      },
      {
        title: `The contract: payments, variations, warranty`,
        paras: [
          `Tie payments to described, accepted work rather than to dates, and give every stage a written acceptance criterion: what gets measured, and how. That protects both sides far better than any general clause about quality.`,
          `Agree in advance how a variation will be priced, how long the warranty runs and what it excludes, and that there is a defects period after commissioning in which snags are closed. ${c.ar} adds whatever the climate warrants to that warranty.`,
        ],
        items: [
          `Tie each payment to an accepted milestone, not to a date.`,
          `Fix the method for pricing anything added after signing.`,
        ],
      },
      {
        title: `Early warning signs`,
        paras: [
          `Some signals appear before signing and save an owner a great deal: a quote arriving within the hour with no site visit, insistence on a large first payment, refusal to put specifications in writing, and a short duration promised with no explanation of how it will be achieved.`,
          `The strongest signal is a confident answer to a technical question that needs detail. Anyone who answers how they size ${o(t, 0)} without asking about the volume of the space and its usage rate is guessing, and a guess gets corrected at the owner's expense.`,
        ],
        items: [],
      },
      {
        title: `After signing: running the relationship`,
        paras: [
          `Agree a short weekly report: what was completed, what comes next, and what is waiting on a decision from you. Most delay is a decision pending with the owner rather than work stalled on site.`,
          `And ask for concealed work to be photographed before it is covered and the record kept. That record is what makes maintaining ${t.the} possible years later, and what settles any disagreement without breaking anything open.`,
        ],
        items: [
          `Ask for a weekly report that names the decisions pending with you.`,
          `Keep the concealed-work photographs and the test log.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `How do I know a contractor has really built ${t.of}?`,
        a: `Ask a technical question specific to the subject — how they deal with ${x(t, 0)}, or how they size ${o(t, 0)} — and ask to visit a project that has been operating for a while. Photographs alone prove nothing.`,
      },
      {
        q: `What is the most important clause in the contract?`,
        a: `Tying payments to described, accepted milestones, with a written acceptance criterion for each stage and an agreed method for pricing later variations.`,
      },
      {
        q: `Is a general contractor enough?`,
        a: `Enough for general finishing, but ${t.pain} needs specialist experience. Ask for the specialist trades to be named, and review their experience too.`,
      },
      {
        q: `What is the first warning sign?`,
        a: `A quote that arrives without a site visit. A figure given without seeing the space is a guess, and it gets corrected later through variations charged to you.`,
      },
    ],
  },

  {
    k: "mistakes",
    cat: "Common mistakes",
    title: (t, c) => `Common mistakes in ${t.of} ${c.in}, and how to avoid them`,
    h1: (t, c) => `Common mistakes in ${t.of} ${c.in}`,
    desc: (t, c) =>
      `The recurring mistakes in ${t.of} ${c.in}: ${x(t, 0)}, errors around ${r(t, 0)}, and what gets forgotten about ${o(t, 0)} — with the check that catches each one early.`,
    intro: (t, c) => [
      `Mistakes in ${t.of} repeat in known patterns, and most of them do not appear at handover but months into operation. By the time they appear, the cure is demolition, because the fault sits under a finished surface.`,
      `This article sets out the recurring patterns and, for each, the check that catches it before it is covered. The aim is to have the questions asked at the right time rather than after opening.`,
    ],
    sections: (t, c) => [
      {
        title: `Mistake one: starting from the look`,
        paras: [
          `Many projects start from a reference image and then try to fit the services to it. ${r(t, 0)} ends up where no drain reaches, or a ceiling is chosen that leaves no height for a duct, and detail after detail is broken until the design itself is lost.`,
          `The right order starts from ${t.pain} and from the service routes, then builds the look on what they allow. The result usually sits closer to the reference image than what anyone starting from the image achieves.`,
        ],
        items: [],
      },
      {
        title: `Mistake two: trimming the waterproofing and the services`,
        paras: [
          `${x(t, 0)} is, in most cases, the result of a saving on a stage nobody could see. Waterproofing does not fail in the middle of a sheet; it fails at the edge where it stopped and at every penetration closed without a compatible collar.`,
          `The check that catches it is simple: continuity is reviewed by eye and by photograph before any finish, and the penetrations are counted and photographed. Skip that, and the fault announces itself as a damp patch months later.`,
        ],
        items: [
          `Ask for a photograph of every penetration with its sealing detail before covering.`,
          `Review the membrane edge at corners and thresholds, not mid-surface.`,
        ],
      },
      {
        title: `Mistake three: ${o(t, 0)} sized by assumption`,
        paras: [
          `Equipment is sometimes chosen on the basis of what was used on another project rather than on the volume of this space and its usage rate. The result is a machine that never stops and wears out early, or one oversized that cycles on and off and uses more.`,
          `Sizing needs this space's own numbers: volume, users per hour, the temperature or humidity difference required, and the air change rate. ${c.ar} adds what the climate demands, which is exactly why a specification cannot be carried from one city to another unreviewed.`,
        ],
        items: [
          `Ask for the sizing calculation, not just the equipment name.`,
          `Check that the service route allows the machine to be replaced later.`,
        ],
      },
      {
        title: `Mistake four: lighting that does not serve the work`,
        paras: [
          `Lighting is often chosen for looks: downlights spaced evenly and a single colour temperature throughout. ${r(t, 1)} then ends up lit like a corridor, and shadow falls exactly where detail needs to be seen.`,
          `The correct approach distributes light by task: task light at the task, ambient light for comfort, and accent light on what deserves attention. Colour temperature and colour rendering are chosen according to what has to be seen truthfully.`,
        ],
        items: [],
      },
      {
        title: `Mistake five: building without a maintenance plan`,
        paras: [
          `A project gets built in a way that makes what needs servicing unreachable: a filter above a fixed ceiling, ${o(t, 1)} in a void with no hatch, a connection under continuous tile. Every service call then becomes demolition.`,
          `Maintenance is considered on the drawing: where the access hatch goes, how the machine is replaced, what gets cleaned weekly and what gets inspected annually. In many cases ${x(t, 2)} is simply maintenance that proved impossible.`,
        ],
        items: [
          `Ask for an access hatch marked on the drawing for every concealed machine.`,
          `Ask for a first maintenance schedule at handover.`,
        ],
      },
      {
        title: `Mistake six: accepting handover on appearance`,
        paras: [
          `Many handovers are accepted on cleanliness and appearance, with no run in conditions close to real operation. The problems then surface in the first week of trading, when the place is already full of customers.`,
          `A proper handover includes commissioning and watching what happens, as-built drawings, and a closed snag list. That is far cheaper than repairs carried out between guests.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the commonest mistake in ${t.of}?`,
        a: `Starting from the look before the service routes, then trimming the waterproofing and concealed services. The first costs late variations; the second appears months later and is cured by demolition.`,
      },
      {
        q: `How do I find a fault before handover?`,
        a: `By testing and photographing the concealed work before it is covered, and by commissioning in conditions close to real operation rather than walking a clean site.`,
      },
      {
        q: `Can ${x(t, 0)} be fixed after the finishes are on?`,
        a: `Usually yes, but at a far higher cost, because the fault sits under a finished surface. Checking before covering is the cheapest repair in the project.`,
      },
      {
        q: `What is usually missing from the drawing?`,
        a: `Maintenance access: a hatch for every concealed machine, and a route that allows ${o(t, 0)} to be replaced later without breaking anything.`,
      },
    ],
  },

  {
    k: "materials",
    cat: "Materials and finishes",
    title: (t, c) => `Materials and finishes for ${t.of} ${c.in}`,
    h1: (t, c) => `Materials and finishes for ${t.of} ${c.in}`,
    desc: (t, c) =>
      `Choosing materials for ${t.of} ${c.in}: ${m(t, 0)} and ${m(t, 1)}, how to compare them, the fixing system, and what goes in the specification so a cheaper lookalike cannot arrive.`,
    intro: (t, c) => [
      `A material in ${t.of} is not a colour, it is a function. It faces ${t.pain} every day, gets cleaned with whatever cleans the place, and is judged years later rather than at handover. That is why ${m(t, 0)} is chosen on a written specification and not from a photograph.`,
      `This article covers how to compare materials for ${t.the}, what belongs in the specification, and how to stop a lookalike reaching site that resembles the approved product without doing its job.`,
    ],
    sections: (t, c) => [
      {
        title: `What the material actually faces in ${t.the}`,
        paras: [
          `Before comparing anything, write down what the material will meet: ${t.pain}, the rate of abrasion, the cleaning agents in use, water where there is water, and swinging temperature where it swings. That list halves the options before anyone looks at a finish.`,
          `${c.ar} adds its climate to the list. This is why a specification carried from a project in one city to a project in another fails: the same material behaves differently.`,
        ],
        items: [],
      },
      {
        title: `${m(t, 0)}: where it works and where it does not`,
        paras: [
          `${m(t, 0)} is a sound choice in ${r(t, 0)}, because it takes what happens there and cleans with what cleans the room. But it needs the manufacturer's approved fixing system, a treated edge, and a detail at every junction with another surface.`,
          `It fails when it is used somewhere it was not made for, fixed with an adhesive chosen on site, or left with an untreated edge. Most complaints about this material are not about the material but about how it was fixed.`,
        ],
        items: [
          `Ask for the manufacturer's fixing system, written into the specification.`,
          `Settle the edge and junction detail before anything is ordered.`,
        ],
      },
      {
        title: `${m(t, 1)} and ${m(t, 2)}: compare on the standard, not the name`,
        paras: [
          `A sound comparison is made on written criteria: thickness, absorption, slip rating where there is water, fire rating where it is required, and chemical resistance where cleaning is harsh. A trade name on its own compares nothing.`,
          `Ask about expected service life and warranty conditions. Many warranties lapse because of a non-approved fixing or cleaning with an agent the manufacturer excludes. Those conditions are part of the specification, not an appendix to it.`,
        ],
        items: [],
      },
      {
        title: `Wet-area floors and falls`,
        paras: [
          `Where there is water the floor reads one way only: adequate fall to the drain, continuous waterproofing under the tile, water-resistant joints, and a threshold that keeps water out of the dry zone. Appearance is the last thing decided here.`,
          `And the drainage test uses water, not eyes: it is poured and watched. Where it stands, the fall is corrected before anything is fixed. ${x(t, 0)} starts here on most projects.`,
        ],
        items: [
          `Test the falls by pouring real water before the tile goes down.`,
          `Confirm membrane continuity at the threshold and the corner.`,
        ],
      },
      {
        title: `What goes in the specification so no lookalike arrives`,
        paras: [
          `A specification that stops substitution names the type, the size, the thickness, the reference standard, the fixing system, the colour by code, the quantity with a wastage allowance, and a signed-sample requirement. Any missing line is a door for a substitute.`,
          `The phrase "or equal approved" needs tying down: equal against which standard, and approved by whom? Without that, the phrase is permission to change the material without coming back to you.`,
        ],
        items: [
          `Tie "or equal approved" to a named standard and an approving party.`,
          `Keep a signed sample on site until handover.`,
        ],
      },
      {
        title: `Cleaning and maintenance: the final criterion`,
        paras: [
          `A material that cannot be cleaned with whatever cleans the place will be replaced before its service life is up. Ask which cleaning agents are recommended and which are excluded, and what repeated cleaning does to gloss and colour.`,
          `Ask for the cleaning schedule to be handed over with the project and the operating team trained on it. Much of the wear on finishes in ${t.the} comes from the wrong cleaning agent, not a weak finish.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the best material for ${t.of}?`,
        a: `There is no best material in the abstract. The choice follows what the material faces in its position — ${t.pain}, the rate of abrasion, the cleaning agents — and is settled by a written specification rather than a trade name.`,
      },
      {
        q: `Why does a good material sometimes fail?`,
        a: `Usually because the fixing was not the manufacturer's approved system, or an edge was left untreated, or it was cleaned with an excluded agent. A material is judged together with its system, never alone.`,
      },
      {
        q: `How do I stop a cheaper lookalike arriving?`,
        a: `With a specification naming type, thickness, standard, fixing system and colour code, a signed sample kept on site, and "or equal approved" tied to a standard and an approving party.`,
      },
      {
        q: `Does the choice change with the city?`,
        a: `Yes. ${c.ar} adds a climate condition to the specification, which is why a specification is never carried from one city to another without review.`,
      },
    ],
  },

  {
    k: "hvac",
    cat: "Ventilation and cooling",
    title: (t, c) => `Ventilation and cooling in ${t.of} ${c.in}`,
    h1: (t, c) => `Ventilation and cooling in ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How ventilation and cooling are sized for ${t.of} ${c.in}: air renewal, room pressure, ${o(t, 0)}, and preventing ${x(t, 1)} before it appears.`,
    intro: (t, c) => [
      `Ventilation is the invisible machine in ${t.of}. It never shows in a photograph, and when it is wrong the error appears in everything else: damp on a surface, an odour that will not clear, a guest who senses something they cannot name.`,
      `This article covers reading the spaces as one air system: what is extracted, what is renewed, where pressure is higher and where lower, and how ${x(t, 1)} is prevented ${c.in} in particular.`,
    ],
    sections: (t, c) => [
      {
        title: `Renew the air before cooling it`,
        paras: [
          `Many projects install enough cooling and too little ventilation, so the air gets cold without being replaced. The result is a cold, stuffy room: temperature low, humidity high, odours persistent, because the air is recirculated rather than exchanged.`,
          `Air renewal is calculated from the space, its function and its occupancy, and it needs both an inlet and an outlet path, not one. Extract without replacement air extracts nothing; it creates a pressure difference that pulls air from somewhere you did not intend.`,
        ],
        items: [
          `Confirm a replacement air path for every extract point.`,
          `Ask for the air change rate calculated in writing for each space.`,
        ],
      },
      {
        title: `Room pressure: which space draws from which`,
        paras: [
          `In ${t.of} the spaces differ in what must stay inside them: ${r(t, 0)} and ${r(t, 1)} have a different requirement from ${r(t, 2)}. Pressure is arranged so air travels from clean towards what is extracted, never the other way.`,
          `A common error is to leave pressure to itself, so a reverse path forms that carries humidity or odour into the guest area. The check is simple: open the door, use light smoke, and watch where the air actually goes.`,
        ],
        items: [],
      },
      {
        title: `${o(t, 0)} and its capacity`,
        paras: [
          `${o(t, 0)} is chosen by calculation: the volume of the space, the usage rate, the temperature or humidity difference required, and how quickly the required condition has to be reached. Not by copying a specification from another project.`,
          `Oversizing is not a safety margin. A machine that cycles on and off uses more, wears out sooner and never controls humidity properly. ${c.ar} adds the external climate to the calculation.`,
        ],
        items: [
          `Ask for the sizing calculation, not the equipment name.`,
          `Confirm the machine's position allows servicing and replacement.`,
        ],
      },
      {
        title: `Humidity and condensation`,
        paras: [
          `${x(t, 1)} is not a cosmetic problem. It is water forming on a surface colder than the dew point, and it travels into the body of the wall or ceiling and spoils it from inside. The cure starts with removing the cold surface, not with wiping the water.`,
          `So the thermal envelope is read together with the ventilation in one section: continuous insulation, a vapour barrier on the correct face, and ventilation that carries moisture away rather than trapping it. Any unsealed penetration becomes the starting point.`,
        ],
        items: [
          `Check the coldest surfaces for dew once the place is running.`,
          `Seal every vapour barrier penetration with a compatible collar.`,
        ],
      },
      {
        title: `Noise: the price of air`,
        paras: [
          `Enough air can arrive with enough noise to spoil the room. That is treated in the route rather than at the machine alone: sizes that lower velocity, silencers, avoiding tight bends, and sealing at penetrations.`,
          `In a space where quiet is required — ${r(t, 1)}, for instance — noise is measured after commissioning rather than assumed. A problem found before the finishes are on is solved in the ductwork; after that, it is solved by demolition.`,
        ],
        items: [],
      },
      {
        title: `Operation and maintenance`,
        paras: [
          `The filter has the largest effect and gets the least attention. A blocked filter lowers flow and raises the machine's consumption, and in a dusty climate it blocks sooner than expected. Access to it is settled on the drawing, before anything is built.`,
          `Ask for the operating modes in writing: what runs during trading hours, what keeps running afterwards to clear moisture, and what shuts down. Many problems in ${t.the} come from a wrong operating mode rather than a faulty machine.`,
        ],
        items: [
          `Make every filter reachable without a special ladder or dismantling a ceiling.`,
          `Ask for a schedule of operating modes at handover.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the difference between cooling and ventilation in ${t.of}?`,
        a: `Cooling treats the temperature of the air; ventilation replaces it. A cooled space without enough ventilation is cold and stuffy: humidity high and odours persistent, because the air is recirculated rather than renewed.`,
      },
      {
        q: `How do I know the ventilation is adequate?`,
        a: `By calculating the air change rate per space from its volume, function and occupancy, then measuring after commissioning and tracing the air path with light smoke.`,
      },
      {
        q: `Why does ${x(t, 1)} appear despite the cooling?`,
        a: `Because water forms on any surface colder than the dew point. The cure starts with continuous insulation and a vapour barrier on the correct face, then ventilation that carries moisture away instead of trapping it.`,
      },
      {
        q: `Is a bigger machine better?`,
        a: `No. Excess capacity makes a machine cycle on and off, so it uses more, wears sooner and fails to control humidity. Capacity is calculated for the space, not estimated.`,
      },
    ],
  },
];
