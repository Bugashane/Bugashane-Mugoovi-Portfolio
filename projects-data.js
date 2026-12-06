const projects = [
  {
    title: "Sweet Slumber",
    slug: "sweet-slumber",
    kind: "project",
    status: "current",
    productionStatus: "In Post-Production",
    format: "Live Action + Animation",
    year: "2025-2026",
    role: "Writer / Director / Producer",
    roleTag: "Director · Writer",
    carouselOrder: 0,
    imageSummary: "a live-action and animation short about grief and acceptance",
    emphasisTerms: ["Wrote and revised", "storyboards", "casting", "locations", "equipment", "schedules", "directed actors"],
    filmographyCategories: ["directing"],
    tempPoster: true,
    poster: "assets/posters/sweet-slumber.jpg",
    video: "",
    logline:
      "An original short about grief, acceptance, and a younger brother trying to process another loss before healing from the first.",
    details:
      "Wrote and revised the script, built mood boards and storyboards, led casting, secured locations, planned equipment, coordinated student crew schedules, and directed actors. I now work closely with my editor to guide the post-production process, including color, VFX, and a 3D animation sequence I am building myself."
  },
  {
    title: "The Last Round",
    slug: "the-last-round",
    kind: "project",
    status: "upcoming",
    productionStatus: "In Progress",
    format: "Live Action",
    year: "2026",
    role: "Writer / Director",
    roleTag: "Writer · Director",
    carouselOrder: 1,
    imageSummary: "an upcoming live-action thriller about survival, guilt, and morality",
    emphasisTerms: ["writing", "directing"],
    filmographyCategories: ["directing"],
    poster: "",
    video: "assets/videos/the-last-round-first-half-rough-cut.mp4",
    videoNote: "This is a first-half rough cut assembled to show the project’s progress. It is not the final cut.",
    galleryEyebrow: "BTS",
    galleryTitle: "Behind-the-Scenes Photos",
    galleryImageLabel: "behind-the-scenes photo",
    logline:
      "In the final round of a deadly game, the remaining players are forced to defend the choices that kept them alive. As the room turns into a debate about survival, guilt, and morality, the rules reveal how little room is left for anyone to leave unchanged.",
    details:
      "An upcoming live-action short I am writing and directing. This first-half rough cut was assembled to show the project’s current progress to students; it is not the final cut.",
    documents: [
      {
        href: "assets/docs/the-last-round/the-last-round-script.pdf",
        label: "Read the Script (PDF)"
      },
      {
        href: "assets/docs/the-last-round/the-last-round-shotlist.xlsx",
        label: "View the Shot List (XLSX)"
      }
    ]
  },
  {
    title: "TWICE",
    slug: "twice",
    kind: "project",
    status: "upcoming",
    productionStatus: "Pre-Production",
    format: "Narrative Short Film · Drama",
    genre: "Drama",
    runtime: "Approx. 5 minutes",
    year: "2026",
    role: "Writer / Director / Producer",
    roleTag: "Writer · Director · Producer",
    carouselOrder: 2,
    imageSummary: "a pre-production narrative drama short about friendship, relationships, and difficult choices",
    emphasisTerms: ["Writer", "Director", "Producer", "casting"],
    filmographyCategories: ["directing"],
    tempPoster: true,
    poster: "", // [ADD: poster image]
    posterNote: "[ADD: poster image]",
    video: "",
    tagline: "A mistake happens once.",
    logline:
      "Two college friends come back from a bad weekend with their relationships in pieces, and each goes to a best friend for comfort. But the friends giving the advice are hiding something of their own.",
    details:
      "TWICE is a spoiler-free narrative drama short in pre-production. Four college friends face the fallout of a difficult week, while two conversations unfold in parallel and a live text thread quietly connects them."
  },
  {
    title: "Wartime",
    slug: "wartime",
    kind: "project",
    status: "past",
    productionStatus: "Completed",
    format: "3D Animation + Live Action",
    year: "2024",
    role: "Co-Director / Producer",
    roleTag: "Co-Director · Producer",
    carouselOrder: 10,
    imageSummary: "a hybrid 3D animation and live-action narrative made by a student team",
    emphasisTerms: ["Co-directed", "producer responsibilities", "task-management system", "filming logistics", "equipment needs"],
    filmographyCategories: ["directing"],
    poster: "assets/posters/wartime.jpg",
    video: "assets/videos/wartime.mp4",
    logline:
      "A class-wide 3D narrative short produced across animation, rigging, live-action/broadcast, and storyboarding teams.",
    details:
      "Co-directed the story and stepped into producer responsibilities for a 30+ student production. Built the team's task-management system with Google Forms, Google Tasks, and a master tracker, redirected team members across departments, secured filming logistics, tracked equipment needs, and helped the team finish ahead of the internal deadline."
  },
  {
    title: "Juxtaposed",
    slug: "juxtaposed",
    kind: "project",
    status: "past",
    productionStatus: "Completed",
    format: "Live Action",
    year: "2025",
    role: "Production Sound Mixer",
    roleTag: "Production Sound",
    carouselOrder: 8,
    imageSummary: "an experimental live-action short supported by on-set production sound",
    emphasisTerms: ["production sound", "sound mixing"],
    filmographyCategories: ["sound"],
    poster: "assets/posters/juxtaposed.png",
    video: "assets/videos/juxtaposed.mp4",
    logline:
      "An experimental live-action short supported by on-set production sound.",
    details:
      "Handled on-set production sound and sound mixing for the film."
  },
  {
    title: "Funeral For Bro",
    slug: "funeral-for-bro",
    kind: "project",
    status: "past",
    productionStatus: "Completed",
    format: "Live Action",
    year: "2025-2026",
    role: "Sound Recordist / Boom Op / Dialogue Editor",
    roleTag: "Production Sound",
    carouselOrder: 3,
    imageSummary: "a senior capstone narrative short centered on clear dialogue and organized production audio",
    emphasisTerms: ["boom", "dialogue", "structured stems", "ADR recording"],
    filmographyCategories: ["sound"],
    poster: "assets/posters/funeral-for-bro.png",
    video: "assets/videos/funeral-for-bro.mp4",
    logline:
      "A senior capstone short where location prep, dialogue clarity, and organized production audio were central to the workflow.",
    details:
      "Pre-visited locations, planned boom and windscreen needs, checked wide-shot limitations, captured dialogue and extra ambient/foley-adjacent sound, organized structured stems, assisted with ADR recording, and supported dialogue sync and narrative continuity in post."
  },
  {
    title: "Punk House",
    slug: "punk-house",
    kind: "project",
    status: "past",
    productionStatus: "Completed",
    format: "Live Action",
    year: "2025-2026",
    role: "Sound Recordist / Sound Designer",
    roleTag: "Production Sound",
    carouselOrder: 4,
    imageSummary: "a senior capstone short featuring a basement band performance",
    emphasisTerms: ["Recorded dialogue", "environmental sound", "two-take", "Foley", "SFX"],
    filmographyCategories: ["sound"],
    poster: "assets/posters/punk-house.jpg",
    video: "https://www.youtube.com/embed/WOkyFRa-SfM?si=E0MO0je_1-SIQ8zn",
    videoUrl: "https://www.youtube.com/watch?v=WOkyFRa-SfM",
    videoType: "youtube",
    logline:
      "A senior capstone short with a basement band scene that required a practical two-take sound strategy.",
    details:
      "Recorded dialogue and environmental sound, then solved the basement performance challenge by capturing one take for the instruments and another quieter take for crowd reaction so post-production could blend both layers. Also captured detail sounds, Foley, ambience, and SFX to support tone and pacing."
  },
  {
    title: "The Call / Finding Your Dog",
    slug: "finding-your-dog",
    kind: "project",
    status: "past",
    productionStatus: "In Post-Production",
    format: "Live Action",
    year: "2025-2026",
    role: "Script Supervisor / DIT / Production Assistant",
    roleTag: "Editing Assistant · Script Supervisor · DIT",
    carouselOrder: 5,
    imageSummary: "a large live-action narrative production with fast script changes and media management",
    emphasisTerms: ["Script Supervisor", "script changes", "DIT", "media management"],
    filmographyCategories: ["script-supervisor", "on-set-support"],
    poster: "assets/posters/finding-your-dog.png",
    video: "",
    logline:
      "A larger narrative production where script changes and digital media management had to stay organized under fast set conditions.",
    details:
      "As Script Supervisor, I oversaw changes to the script and noted them down while helping wherever needed on set. I transferred and backed up footage as DIT, designed a clear scene-and-take folder structure with script notes, and maintained NDA-sensitive production materials."
  },
  {
    title: "Developing World",
    slug: "developing-world",
    kind: "project",
    status: "past",
    productionStatus: "Entering Post",
    format: "Live Action",
    year: "2026",
    role: "Lighting Operator / DIT / Continuity / Sound",
    roleTag: "Lighting · DIT · Continuity · Sound",
    carouselOrder: 6,
    imageSummary: "a live-action short using lighting and sound to create mood in tight spaces",
    emphasisTerms: ["lighting", "sound", "boom operation"],
    filmographyCategories: ["sound", "on-set-support"],
    tempPoster: true,
    poster: "assets/posters/developing-world.jpg",
    video: "",
    logline:
      "A short production that required lighting and sound choices to support mood in tight, moving-camera setups.",
    details:
      "Reviewed the script for lighting and audio needs, set up lighting to support limited existing room light, collaborated with the director and cinematographer on mood and exposure, and balanced light placement with boom operation during a small-room moving-camera scene."
  },
  {
    title: "Trail's End",
    slug: "trails-end",
    kind: "project",
    status: "past",
    productionStatus: "Post Pending",
    format: "Live Action",
    year: "2026",
    role: "Sound Recordist",
    roleTag: "Production Sound",
    carouselOrder: 7,
    imageSummary: "an outdoor narrative short shaped by wind, wardrobe movement, and night ambience",
    emphasisTerms: ["sound", "dialogue", "mic placement", "ambient"],
    filmographyCategories: ["sound"],
    tempPoster: true,
    poster: "assets/posters/trails-end.jpg",
    video: "",
    logline:
      "An outdoor narrative short where wind, wardrobe movement, and night ambience shaped the production sound strategy.",
    details:
      "Tracked wind forecasts, planned around outdoor dialogue risks, studied the script for sound-critical moments, managed mic placement against wardrobe movement, and captured dialogue plus ambient/night-exterior sound. Public footage should wait until the music-rights issue is resolved."
  }
];
