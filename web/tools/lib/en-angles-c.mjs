/* ══════════════════════════════════════════════════════════════
   Article angles, set three: handover, design and identity, the
   checklist, small spaces, acoustics.
   ══════════════════════════════════════════════════════════════ */

const r = (t, i) => t.rooms[i % t.rooms.length];
const m = (t, i) => t.materials[i % t.materials.length];
const x = (t, i) => t.risks[i % t.risks.length];
const o = (t, i) => t.ops[i % t.ops.length];

export const ANGLES_C = [
  {
    k: "handover",
    cat: "Handover",
    title: (t, c) => `Taking handover of ${t.of} ${c.in} | the inspection list`,
    h1: (t, c) => `Taking handover of ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How ${t.of} ${c.in} is accepted: what to inspect in ${r(t, 0)} and ${r(t, 1)}, what to run, and what paperwork to demand before signing.`,
    intro: (t, c) => [
      `Handover is the last moment at which a repair is at the contractor's expense. Whatever is accepted then becomes yours afterwards, which is why the moment deserves an organised walk rather than a glance at how clean the place looks.`,
      `This is a working list for accepting ${t.of}: what to look at, what to run, what to measure, and what to ask for in writing. The walk is done on paper with a pen, and every observation is recorded with its position so it can be closed one at a time.`,
    ],
    sections: (t, c) => [
      {
        title: `Before the walk: bring the reference`,
        paras: [
          `No handover walk happens without a reference. Bring the approved drawing, the schedule of quantities, the approved material list with its signed samples, and any earlier snag list. Then measure against the reference rather than against an impression.`,
          `Agree beforehand that observations are recorded in one dated list and that handover is not signed until the outstanding items are closed. A walk without a written list ends in a verbal conversation that gets forgotten.`,
        ],
        items: [
          `Bring the approved drawing and the signed samples to the walk.`,
          `Record every observation with its position and date in one list.`,
        ],
      },
      {
        title: `${r(t, 0)}: what to inspect specifically`,
        paras: [
          `In ${r(t, 0)}, inspect what fails first: the flatness of surfaces, the straightness and consistent width of joints, the edge at every junction between two materials, the seal around the fittings, and the drainage by actually pouring water if the space is wet.`,
          `Then inspect what is touched every day: handles, hinges, doors that close smoothly without catching, a drawer that pulls out fully. Those small details are the first thing a user complains about and the last thing anyone looks at during handover.`,
        ],
        items: [
          `Pour real water into every wet area and follow where it goes.`,
          `Try every door, drawer and handle by hand rather than by eye.`,
        ],
      },
      {
        title: `${o(t, 0)} and ${o(t, 1)}: running, not looking`,
        paras: [
          `Equipment is accepted by being run in conditions close to real operation, not by being installed. Run ${o(t, 0)} and watch the time it takes to reach the required condition, the noise, the stability, and anything that condenses or leaks.`,
          `And ask, with every machine, for the manual, the warranty certificate in the owner's name, and the commissioning sheet it was set to. A machine without that paperwork becomes, a year on, a puzzle for someone who has never seen it.`,
        ],
        items: [
          `Run every machine in conditions close to real operation.`,
          `Ask for the warranty in the owner's name and the commissioning sheet for each machine.`,
        ],
      },
      {
        title: `Power, lighting and safety`,
        paras: [
          `Every point gets tried: switches, sockets, the lighting scenes, the dimming if there is any. The residual-current devices are tested with their own test button, and the distribution board is reviewed for its labelling: every breaker marked with what it feeds.`,
          `Then the supply is actually cut so the emergency lighting and exit signs can be seen, and the escape route is walked in full with the furniture in place. Most breaches arise after the finishes, from decoration covering a sign or narrowing a route.`,
        ],
        items: [
          `Test the emergency lighting by cutting the supply, and walk the full escape route.`,
          `Confirm the board is labelled with what every breaker feeds.`,
        ],
      },
      {
        title: `The paperwork handed over with the keys`,
        paras: [
          `A complete handover includes a file: as-built drawings, test reports with their dates, concealed-work photographs, material certificates, equipment manuals and warranties, a first maintenance schedule, and the list of recommended and excluded cleaning agents.`,
          `The value of that file shows at the first breakdown: whoever holds it fixes in an hour what takes someone without it a day of opening up and guessing. So the file is made a condition of the final payment rather than a later request.`,
        ],
        items: [
          `Tie the final payment to delivery of the complete document file.`,
          `Keep a digital copy of the file off site.`,
        ],
      },
      {
        title: `The defects period after handover`,
        paras: [
          `Some things do not show in a single walk and do show in the first weeks of operation: ${x(t, 0)}, a noise starting, a surface changing. So a defects period is agreed before the project is finally closed.`,
          `It is run as a list: every item with its position and date, closed with a signature, and anything recurring gets its cause treated rather than its symptom. That period is far cheaper than a repair carried out later at the owner's expense.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `What matters most when accepting ${t.of}?`,
        a: `Drainage in the wet areas tested by pouring real water, ${o(t, 0)} run in conditions close to real operation, the protective devices and emergency lighting tested, and the escape route walked with the furniture in place.`,
      },
      {
        q: `What paperwork should I ask for at handover?`,
        a: `As-built drawings, test reports, concealed-work photographs, material certificates, equipment manuals and warranties, a maintenance schedule, and the cleaning agent list.`,
      },
      {
        q: `Should I sign handover with snags outstanding?`,
        a: `Record them in one dated list and tie their closure to the final payment. Signing before they are closed transfers their cost to you.`,
      },
      {
        q: `How long should the defects period be?`,
        a: `It is agreed in the contract. What matters is that it is long enough for what a single walk cannot reveal, and that it is run as a list closed item by item with a signature.`,
      },
    ],
  },

  {
    k: "design",
    cat: "Design and identity",
    title: (t, c) => `Designing ${t.of} ${c.in} | from idea to identity`,
    h1: (t, c) => `Designing ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How the design of ${t.of} ${c.in} is built: arranging the spaces, the visitor's movement, identity through ${m(t, 0)} and light, and what to settle early versus defer.`,
    intro: (t, c) => [
      `A good design for ${t.of} is not a set of attractive images. It is a decision about how people move and what they feel at each step. A visitor never sees the plan, but they feel it: if they hesitate at the entrance, the plan is why.`,
      `This article builds the design in order: movement, then the spaces, then material and light, then the details that give the place an identity. ${t.pain} stays a live constraint through every decision.`,
    ],
    sections: (t, c) => [
      {
        title: `Movement before form`,
        paras: [
          `The first drawing is not of furniture, it is of movement: where does the visitor come in, where do they stop, what do they see first, and how do they reach ${r(t, 0)} without asking? And where do staff move so their route never crosses a guest's?`,
          `A service route crossing a visitor route is one of the things that most spoils the experience in ${t.the}. It is solved on the plan with a service entrance or an arrangement that separates the two, and it cannot be solved afterwards by any finish.`,
        ],
        items: [
          `Draw the visitor route and the service route on one plan and look at where they cross.`,
          `Confirm a visitor can tell where to go without asking.`,
        ],
      },
      {
        title: `The first three steps`,
        paras: [
          `The impression is formed in the first three steps: what is seen, what is heard, what is smelled, and who greets you. That zone deserves the highest care in the budget, because its effect is larger than its area.`,
          `A common error is to spend the budget deep inside and leave the entrance ordinary. The visitor decides before reaching the depth of the place, and the first impression governs how they read everything after it.`,
        ],
        items: [],
      },
      {
        title: `The spaces and their proportions`,
        paras: [
          `Every space has a dimension at which it works: ${r(t, 0)} needs clearance around each work position, ${r(t, 1)} needs enough to pass behind someone seated, and washrooms need a door swing that does not meet a fitting.`,
          `Crowding the plan to add one more work position is counted as a gain and paid as a loss: a worse experience, a team working awkwardly, and maintenance that cannot reach. The test is to draw the real movement circles rather than measure between two lines.`,
        ],
        items: [
          `Draw the clearance around each work position, not the distance between walls.`,
          `Confirm every door opens fully without striking anything.`,
        ],
      },
      {
        title: `Material and light: the real identity`,
        paras: [
          `A place's identity comes from material and light far more than from a logo on a wall. ${m(t, 0)} and ${m(t, 1)}, through touch, sound and sheen, create an impression no applied ornament can.`,
          `The rule: few materials used consistently beat many materials scattered. Three principal materials and one distinctive colour give more presence than seven materials competing for attention in one room.`,
        ],
        items: [],
      },
      {
        title: `What to settle early and what to defer`,
        paras: [
          `Settle early whatever cannot be changed without demolition: the plan, the service positions, the floor level, the ceiling height, where ${o(t, 1)} sits, and the width of openings. These are decided on the drawing and then marked out on site in chalk.`,
          `Defer what swaps out easily: loose furniture, fabric, the secondary colour, replaceable light fittings. Confusing the two is what leaves a project waiting on a decision that did not deserve to hold it up.`,
        ],
        items: [
          `Approve the plan and the service positions before any colour or fabric decision.`,
          `Mark the plan out on site in chalk before building it.`,
        ],
      },
      {
        title: `A design that can be maintained`,
        paras: [
          `A design that cannot be cleaned is not a good design: a corner no hand reaches, a surface that shows every fingerprint, a pale material at a point of constant contact. Those decisions are reviewed with one question: who cleans this, and how?`,
          `A second question follows: what wears out first? A good designer makes whatever wears quickly replaceable on its own, without demolishing what surrounds it. ${c.ar} adds whatever its climate demands in cleaning and servicing.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `Where does designing ${t.of} start?`,
        a: `With movement: the visitor route, the service route and the stopping points, then the spaces and their proportions, then material and light. Starting from reference images produces a design whose details get broken one by one.`,
      },
      {
        q: `Which area matters most?`,
        a: `The first three steps from the door: what is seen, heard and smelled, and who greets you. Its effect is larger than its area, and the visitor decides before reaching the depth of the place.`,
      },
      {
        q: `How many materials should I use?`,
        a: `Few used consistently beat many scattered. Three principal materials and one distinctive colour give more presence than seven competing in a single room.`,
      },
      {
        q: `How do I know the design can actually be operated?`,
        a: `Two questions: who cleans each surface and how, and what wears out first and can it be replaced on its own without demolition? A design that cannot answer both wears out before its time.`,
      },
    ],
  },

  {
    k: "checklist",
    cat: "Checklist",
    title: (t, c) => `A checklist for ${t.of} ${c.in} | signing to handover`,
    h1: (t, c) => `A checklist for ${t.of} ${c.in}`,
    desc: (t, c) =>
      `A working checklist for ${t.of} ${c.in}: what to review before signing, during the works, before anything is covered, and at handover — item by item.`,
    intro: (t, c) => [
      `What gets lost on ${t.of} is usually not money but order: a question not asked in time, a check that missed its moment, a document nobody requested. This is a list to print and work through.`,
      `The list is ordered by when, not by importance, because the right item at the wrong time is no use: what is checked before the finishes go on cannot be checked afterwards except by demolition.`,
    ],
    sections: (t, c) => [
      {
        title: `Before signing`,
        paras: [`This stage decides most of the project. Every item here is a question asked once that saves months.`],
        items: [
          `A site visit attended by whoever will build it, not a price given at a distance.`,
          `Board and meter capacity against the loads of ${o(t, 0)}.`,
          `Drainage and supply near ${r(t, 0)}, or the cost of bringing them.`,
          `A written scope with an "included" and a "not included" list.`,
          `A schedule of quantities with specifications, not a lump sum for "full fit-out".`,
          `The activity's requirements with the competent authority ${c.in}.`,
          `Payments tied to accepted milestones with written acceptance criteria.`,
          `An agreed method for pricing any variation after signing.`,
        ],
      },
      {
        title: `After signing, before strip-out`,
        paras: [`This is where long-lead items are ordered and whatever cannot be revisited is approved.`],
        items: [
          `${m(t, 0)} and ${m(t, 1)} approved against signed samples kept on site.`,
          `Long-lead items ordered early.`,
          `The plan marked out on site in chalk and reviewed before building.`,
          `Building management approval and permitted working hours if the site sits inside a complex.`,
          `One named person holding the decision on the owner's side.`,
        ],
      },
      {
        title: `Before the concealed work is covered`,
        paras: [`This is the most important page of the list: what is missed here is repaired by demolition.`],
        items: [
          `Pressure test on the supply lines with the reading recorded.`,
          `Flood test on the waterproofing with the level marked and photographed.`,
          `Real water poured to check falls towards every gully.`,
          `Membrane continuity at corners, thresholds and penetrations.`,
          `A dated photograph of every penetration with its sealing detail.`,
          `Cable routes matched to the drawing and recorded before closing.`,
          `An access hatch for every concealed machine, on the drawing and on site.`,
        ],
      },
      {
        title: `Before commissioning`,
        paras: [`Readiness is reviewed before anything is run, because running an incomplete system can damage it.`],
        items: [
          `Distribution board labelled: every breaker marked with what it feeds.`,
          `Residual-current devices tested with their own test button.`,
          `Ducts and gullies cleared of construction debris.`,
          `${o(t, 0)} set against a written commissioning sheet rather than by estimate.`,
          `Air path and pressure relationship between spaces verified.`,
        ],
      },
      {
        title: `At handover`,
        paras: [`The final walk is done with the reference in hand: drawing, samples and snag list.`],
        items: [
          `${o(t, 0)} and ${o(t, 1)} run in conditions close to real operation.`,
          `Water poured in every wet area and its path followed.`,
          `Every door, drawer and handle tried by hand.`,
          `Supply cut to test emergency lighting, and the escape route walked with the furniture in place.`,
          `The document file: as-built drawings, tests, warranties, maintenance schedule, cleaning agent list.`,
          `One dated snag list, with its closure tied to the final payment.`,
        ],
      },
      {
        title: `In the first weeks of operation`,
        paras: [`What a walk cannot reveal, a week of real trading will.`],
        items: [
          `Inspect beneath and beside the wet areas for any trace of damp.`,
          `Watch for ${x(t, 1)} on the coldest surfaces.`,
          `Log any new noise or smell with its position and date.`,
          `Review the filters after the first dusty week.`,
          `Close the snags one at a time, signed and dated.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `Which item on the list matters most?`,
        a: `Everything checked before the concealed work is covered: pressure test, flood test, falls, and membrane continuity. What is missed there is repaired by demolition, not by review.`,
      },
      {
        q: `Do I need this list if I trust my contractor?`,
        a: `The list is not a doubt about the builder; it organises the record. Its value shows a year later, when the place is maintained from a written record rather than from memory.`,
      },
      {
        q: `Who carries out these checks?`,
        a: `Some are carried out and documented by the contractor; some are worth your presence: the flood test, the falls, the commissioning, and the handover walk.`,
      },
      {
        q: `What should be required with the final payment?`,
        a: `The complete document file and the closure of the snag list. Tying both to the final payment is the simplest way to be sure of receiving them.`,
      },
    ],
  },

  {
    k: "small",
    cat: "Small spaces",
    title: (t, c) => `${t.of} in a small space ${c.in} | using every metre`,
    h1: (t, c) => `Fitting out ${t.of} in a small space ${c.in}`,
    desc: (t, c) =>
      `How ${t.of} is fitted out in a small space ${c.in}: arranging ${r(t, 0)} and ${r(t, 1)}, what to combine and what never to, and what widens the feel of a room without moving a wall.`,
    intro: (t, c) => [
      `A small space is not a defect, it is a constraint, and constraints produce clearer design. But it forgives nothing: in a large space a wasted metre goes unnoticed, in a small one it is felt at every step.`,
      `This article covers arranging ${t.of} in a limited footprint: what can be combined, what has to stay separate, how to use the height, and what widens the feel of the room without taking down a wall.`,
    ],
    sections: (t, c) => [
      {
        title: `Start from the minimum dimensions, not the wish list`,
        paras: [
          `In a small space you start from the bottom: what is the least area at which ${r(t, 0)} works? What is the narrowest width that lets someone pass behind a seated person? What does the door swing need? Those figures are drawn first, and what remains receives everything else.`,
          `The opposite approach — drawing everything wanted and then shrinking it — produces a room in which everything is slightly too small. One element fewer working well beats two working badly.`,
        ],
        items: [
          `Draw the minimum clearances before distributing anything.`,
          `Accept one element fewer in exchange for the rest working smoothly.`,
        ],
      },
      {
        title: `What combines and what never does`,
        paras: [
          `Some spaces combine with no loss: reception with waiting, or storage inside furniture. Some never combine: anything needing its own insulation, its own ventilation or privacy, such as ${r(t, 0)} and ${r(t, 2)}.`,
          `Combining what should not be combined gains a metre and costs the space its function: humidity migrating, an odour reaching a guest, privacy lost. The rule is to combine areas, never functions.`,
        ],
        items: [],
      },
      {
        title: `Height: the dimension that gets forgotten`,
        paras: [
          `A space small in plan can be generous in height. That is used through high storage, by leaving the soffit exposed where the character allows, and with lighting that lifts the eye instead of trapping it at one level.`,
          `But height needs reach: whatever is stored high must be obtainable without a special ladder if it is used daily. High storage suits what is needed seasonally, not what is needed hourly.`,
        ],
        items: [
          `Use the height for seasonal storage, not daily storage.`,
          `Check hand reach to every shelf before fixing its height.`,
        ],
      },
      {
        title: `What widens the feel without moving a wall`,
        paras: [
          `A sense of space comes from continuous flooring, from an uninterrupted sight line to the furthest point, from light washing a whole wall rather than falling in patches, and from reducing the number of materials in one room.`,
          `Mirrors help on one condition: they must reflect depth or light, not clutter. A mirror facing a crowded area doubles the clutter visually and achieves the opposite of what was intended.`,
        ],
        items: [],
      },
      {
        title: `Services in a tight footprint`,
        paras: [
          `In a small space the services compete for the same void: the air route, the drainage, the supply to ${o(t, 0)}, and the cable route. All of them are drawn on one section before the ceiling height is fixed.`,
          `And the position of ${o(t, 1)} is set so it can be serviced and replaced without breaking anything. Maintenance access is harder and more important in a small space, because every opening-up there shuts the whole place rather than part of it.`,
        ],
        items: [
          `Draw every service on one section before fixing the ceiling height.`,
          `Confirm every machine can be replaced without breaking a finish.`,
        ],
      },
      {
        title: `The budget in a small space`,
        paras: [
          `A small space allows a higher grade within the same budget, because the quantities are smaller. That is an opportunity to spend on what is touched and seen closely: the surface a hand rests on, the material at eye level, and the lighting.`,
          `What it does not allow is economising on services: ventilation, waterproofing and drainage need the same care, and may need cleverer solutions because the routes are tight. Savings there surface faster than they would in a large space.`,
        ],
        items: [],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the minimum area for ${t.of}?`,
        a: `There is no fixed figure: the minimum follows the number of positions required, the clearance around each, and the requirements for the activity. It is calculated from minimum dimensions rather than from a wish list.`,
      },
      {
        q: `Should I combine spaces to gain area?`,
        a: `Combine areas, never functions. Anything needing its own insulation, ventilation or privacy does not combine, because the metre gained costs the space its purpose.`,
      },
      {
        q: `How do I make the room feel larger?`,
        a: `Continuous flooring, an uninterrupted sight line to the furthest point, light washing a full wall, and fewer materials. Mirrors help if they reflect depth rather than clutter.`,
      },
      {
        q: `Is a small space cheaper?`,
        a: `The finishing quantities are smaller, but the services — ventilation, waterproofing, drainage — need the same care and may need cleverer solutions. Savings there surface faster.`,
      },
    ],
  },

  {
    k: "acoustics",
    cat: "Acoustics",
    title: (t, c) => `Sound and acoustic separation in ${t.of} ${c.in}`,
    h1: (t, c) => `Sound and acoustic separation in ${t.of} ${c.in}`,
    desc: (t, c) =>
      `How sound is handled in ${t.of} ${c.in}: insulation versus absorption, reverberation in ${r(t, 1)}, noise from ${o(t, 0)}, and what must be built before the finishes.`,
    intro: (t, c) => [
      `Sound is the thing that most spoils the experience of ${t.of} and the thing least planned for. A beautiful room with high reverberation tires a visitor within minutes and they never know why; they remember it as a noisy place, not an ugly one.`,
      `This article separates two matters that are always confused: insulation — stopping sound passing between two spaces — and absorption — reducing reverberation inside one. The solutions differ, and so does the moment at which each is built.`,
    ],
    sections: (t, c) => [
      {
        title: `Insulation and absorption are two problems, not one`,
        paras: [
          `Insulation stops sound passing through a wall, floor or door, and it is built from mass, separation and sealing: layers, a cavity, and the closing of every path. Absorption reduces sound bouncing inside a room, and it is built from porous or shaped material on the surfaces.`,
          `Confusing them produces spending with no result: absorbent panels on a wall to stop the neighbour's noise stop nothing, and heavy insulation in a reverberant room silences no echo. The first question is always: am I stopping a path, or reducing a reflection?`,
        ],
        items: [],
      },
      {
        title: `The paths: where sound actually gets through`,
        paras: [
          `Sound passes through the smallest opening: the gap under a door, a socket on a shared wall, a duct linking two rooms, or the void above a suspended ceiling that runs over the partition. An insulated wall with one path behaves like an uninsulated wall.`,
          `So the partition is taken up to the slab rather than to the ceiling grid wherever insulation is required, every penetration is treated, and the door is sealed with a gasket and a threshold. These details cost less than any insulating material added afterwards.`,
        ],
        items: [
          `Take the partition to the slab where insulation is required, not to the ceiling grid.`,
          `Seal the door perimeter with a gasket and threshold, and treat every socket and duct.`,
        ],
      },
      {
        title: `Reverberation in ${r(t, 1)}`,
        paras: [
          `Reverberation rises wherever hard surfaces meet: tile, glass, flat plasterboard, a solid soffit. ${r(t, 1)} in those materials becomes a room where conversation is tiring and voices rise automatically, which raises the noise further.`,
          `The cure is distributed rather than concentrated: absorbent material on the ceiling first, because it is the largest surface, then on one wall facing another, with furniture and textiles contributing. It does not require covering every surface, only breaking the parallel between hard ones.`,
        ],
        items: [
          `Start with the ceiling: the largest surface and the biggest contributor.`,
          `Break the parallel between two facing hard surfaces.`,
        ],
      },
      {
        title: `Equipment noise`,
        paras: [
          `${o(t, 0)} and ${o(t, 1)} are a permanent noise source, and their effect is worse than intermittent noise, because the ear does not adapt to a constant low sound — it tires of it. The first remedy is position: distance between the machine and the quiet space.`,
          `Then mechanical isolation: anti-vibration mounts, flexible connections, duct sizes that lower velocity, and silencers. A quiet machine bolted to a rigid base transmits its vibration into the whole building.`,
        ],
        items: [
          `Mount equipment on anti-vibration bases with flexible connections.`,
          `Keep the plant room away from the space where quiet is required.`,
        ],
      },
      {
        title: `Privacy between spaces`,
        paras: [
          `In ${t.the} privacy is a requirement, not a luxury: a conversation in ${r(t, 2)} should not be audible in the corridor, and sound in one room should not reach another. That is settled by insulation and by the arrangement of spaces together.`,
          `The cheapest solution is the plan: do not place a quiet room beside a noisy one, and use whatever lies between them — storage, a corridor, a service zone — as a buffer. Insulation bought to correct a bad adjacency costs more and achieves less.`,
        ],
        items: [],
      },
      {
        title: `Building it, and measuring it`,
        paras: [
          `Acoustic insulation is built before the finishes and cannot be added afterwards except at a higher price for a poorer result. So the acoustic requirement is settled with the plan and built with the partitions, ceilings and doors rather than after them.`,
          `And it is measured after commissioning rather than assumed: a normal conversation is held in one room and listened for from the other, and ${o(t, 0)} is run and its effect measured. What is found before the finishes is fixed with a detail; after them, it is fixed by demolition.`,
        ],
        items: [
          `Settle the insulation requirement with the plan, not after the finishes.`,
          `Test with a normal conversation and with the equipment running once complete.`,
        ],
      },
    ],
    faq: (t, c) => [
      {
        q: `What is the difference between acoustic insulation and absorption?`,
        a: `Insulation stops sound passing between two spaces and is built from mass, separation and sealing. Absorption reduces reverberation inside a room and is built from material on the surfaces. Neither solves the other's problem.`,
      },
      {
        q: `Why does sound get through an insulated wall?`,
        a: `Because sound passes through the smallest opening: the gap under a door, a socket on a shared wall, or the void above a suspended ceiling. An insulated wall with one path behaves like an uninsulated one.`,
      },
      {
        q: `How do I reduce reverberation in ${r(t, 1)}?`,
        a: `Start with the ceiling, the largest surface, then one wall facing another, with furniture and textiles contributing. The aim is to break the parallel between hard surfaces, not to cover every surface.`,
      },
      {
        q: `Can insulation be added after the fit-out?`,
        a: `Partly, at a higher price for a poorer result. Insulation is built with the partitions, ceilings and doors, which is why the acoustic requirement is settled with the plan.`,
      },
    ],
  },
];
