/* ============================================================
   Dana Kim - site content
   Everything shown on the site lives in the arrays below; the
   pages are rendered by js/site.js. Edit text here, not in HTML.

   Fields that js/site.js understands
   - works:        title, year, where (short venue tag under the thumbnail), medium, embed (YouTube id),
                   image (cover/thumbnail), homeImage (home slideshow only), homeOrder (1 = first home slide),
                   homeFocus (CSS object-position for the crop on the home slide and grid tile, e.g. "center 64%"),
                   images [gallery], desc (text or [{heading, text}]),
                   details [{label, text}] for the side column. Use a list of strings
                   for several entries, or add paper and after for a thesis link.
                   keywords [], links [{label, url}], upcoming ("YYYY-MM-DD" shows an
                   Upcoming tag through that day), gridBlur (keep the blurred tile),
                   hidden (true keeps the entry out of every page; works for all three lists).
                   A blank line (\n\n) inside desc starts a new paragraph.
   - themes (works, publications, projects): labels from researchThemes;
                   each one is a link that lists every entry carrying it (work.html#tag=...)
   - publications: title, year, tag (type), authors, venue, desc (fallback line),
                   abstract (text or [{heading, text, figures}]), details, link (main record) or links [{label, url}], image,
                   thumbnail (Research list only, defaults to image. Use {src, width, height} for an uncropped figure.),
                   workId (optional work slug to show the paper under its artwork),
                   figures [{src, width, height, alt, caption, credit, full (optional original)}] in publication order
   - projects:     title, year, tag, meta (short credit for CV/lists), credit (full
                   credit for the page), image, images, details, keywords, desc, demo,
                   a section with only figures in desc starts a new row of images,
                   alsoProjects (true also lists it as a tile in the Projects grid), where (tile tag)
   - gallery:      images can be paths or {src, label, alt} for a named figure.
   - exhibitions:  title, year, meta (work or type), venue (place, city), work (title, or list of titles, linked to their pages), link, upcoming
   - screenings:   title (festival), meta, work (title linked to its page)
   - projects role: the CV line for one's part in a funded project
   - projects research: {authors, venue} also lists a funded project in the CV's Research row;
                   grant: {title, role} lists it under Grants by its program name
   - activities (Service) / education / experience (dates: month range) / skills: see the entries below
   ============================================================ */

/* --- Profile ------------------------------------------------ */
const education = [
  { year: "2024–26", title: "MS, Metaverse / Culture Technology", venue: "KAIST, Daejeon · Feb 2024 – Aug 2026",
    note: "Total Experience Creative AI Lab (TX Lab) · Advisor: Prof. Jinjoon Lee" },
  { year: "2012–17", title: "BA, Communications", venue: "Minor in Business Administration · Yonsei University, Seoul · Mar 2012 – Feb 2017" },
  { year: "2015–16", title: "Exchange Student, Business Administration", venue: "ESCE International Business School, Paris, France · Aug 2015 – Jan 2016" },
];
const experience = [
  { year: "2026", company: "Rebel9", about: "Media art and exhibition design studio", role: "Research Intern, Tactic Lab", meta: "Seoul", dates: "Sep – Nov 2026",
    desc: ["Contributed to data-driven UX design for interactive media installations"] },
  { year: "2019–24", company: "KT (Korea Telecom)", role: "Assistant Manager, Marketing Planning", meta: "Seoul", dates: "Jul 2019 – Feb 2024",
    desc: [
      { h: "Kids Service Team, 2021–24" },
      "Planned programming and on-screen promotions for Genie TV Kids Land, KT's IPTV service for children",
      "Rebranded Kids Land's social channels for parents of young children and handled press releases",
      { h: "Marketing Department, Gangbuk Nowon, 2019–21" },
      "Planned on-site marketing and managed retail dealer operations",
      { h: "AI Task Force, 2021" },
      "Developed and field-tested a model to reduce customer plan downgrades",
    ] },
  { year: "2018", company: "KBS (Korean Broadcasting System)", role: "Segment Producer (Contract), Election Broadcasting Team", meta: "Seoul", dates: "Mar – Jun 2018" },
  { year: "2016–17", company: "KBS (Korean Broadcasting System)", role: "Intern, Digital News Department", meta: "Seoul", dates: "Dec 2016 – Feb 2017" },
];
const researchThemes = ["Place Memory", "Presence and Absence"];
const researchMedia = ["Documentary", "Spatial Media", "Embodied Interaction"];

/* --- CV: screenings, exhibitions --------------------------- */
// film festival selections; `work` links that title to its page in the CV
const screenings = [
  // meta reads "selection or award · work · venue", in step with exhibitions
  {
    year: "2024",
    title: "4th Seongbuk Cheongchun Bulpae Film Festival",
    meta: "Official Selection, Short Film Competition · The Time of Walking in the Forest Path · Arirang Cine Center, Seoul",
    work: "The Time of Walking in the Forest Path",
  },
  {
    year: "2023",
    title: "15th DMZ International Documentary Film Festival",
    meta: "Official Selection, Korean Competition (Shorts), World premiere · The Time of Walking in the Forest Path · Goyang and Paju",
    work: "The Time of Walking in the Forest Path",
  },
  {
    year: "2017",
    title: "EBS International Documentary Festival (EIDF)",
    meta: "Finalist, Mobile Section · A Writer 1961 · EBS, Goyang",
  },
  {
    year: "2015",
    title: "6th Korean Society for Cultural Anthropology Film Festival",
    meta: "Excellence Award · The Elderly–Student Home-Sharing Project · Team leader, Visual Anthropology course, Yonsei University",
  },
];
const exhibitions = [
  // meta reads "type · shown work(s)"; the CV adds the venue at the end
  {
    year: "2027",
    title: "IBS Art in Science · Finalists' Exhibition, 4th QNS Coherence Art Contest",
    meta: "Group exhibition, Finalist · Memories in the Forest Path (photograph)",
    work: "Memories in the Forest Path",
    venue: "IBS Science Culture Center, Daejeon",
    upcoming: true, // shows the Upcoming tag; switch to the closing date (YYYY-MM-DD) once it is known
  },
  {
    year: "2026",
    title: "Walking Through Superposed Memories",
    link: "project.html?id=walking-through-superposed-memories",
    meta: "Solo exhibition, supported by Arts Korea Lab",
    venue: "Onsu Gong-gan, Seoul",
    upcoming: "2026-11-29",
  },
  {
    year: "2026",
    title: "IEEE VIS 2026 Arts Program (VISAP): Amplification",
    meta: "Group exhibition · The Superposed Memory (single-channel video installation, 3DGS)",
    work: "The Superposed Memory",
    venue: "MIT Metropolitan Storage Warehouse, Cambridge, MA, USA",
    link: "https://visap.net/2026/artwork-8.html",
    upcoming: "2026-11-13",
  },
  {
    year: "2026",
    title: "Arts Korea Lab AI-Convergence Festival 2026",
    meta: "Group exhibition · Spheres of Place (interactive 3DGS installation)",
    work: "Spheres of Place",
    venue: "Space S-50, Seoul",
    upcoming: "2026-11-08",
  },
  {
    year: "2025",
    title: "Arts Korea Lab Peer to Peer Labday",
    meta: "Group exhibition · Quantum Memory Space (VR), Bench Scene (single-channel video)",
    work: ["Quantum Memory Space (VR)", "Bench Scene"],
    venue: "Arts Korea Lab, Seoul",
  },
];
/* --- Works (Projects) --------------------------------------- */
const works = [
  {
    title: "Walking Through Superposed Memories",
    year: "2026",
    where: "Onsu Gong-gan 2026",
    themes: ["Place Memory"],
    homeOrder: 1, // first slide on the home page
    homeFocus: "center 64%", // keep the subtitle and the running pad in view on the grid tile
    homeImage: "assets/works/wtsm-home.jpg", // walking on the running pad, toned to match the other stills
    medium: "Solo exhibition",
    image: "assets/works/wtsm-6.jpg",
    images: ["assets/works/wtsm-6.jpg", "assets/works/wtsm-7.jpg", "assets/works/wtsm-5.jpg", "assets/works/wtsm-4.jpg", "assets/works/wtsm-1.jpg", "assets/works/wtsm-2.jpg", "assets/works/wtsm-3.jpg", "assets/works/wtsm-leaflet.jpg", "assets/works/wtsm-poster.jpg"],
    desc: [
      { heading: "Walking and the memory of place", text: "How many people’s memories can a single path hold?\n\nFor years, Dana Kim walked the same path through Seoul’s Gyeongui Line Forest Park. Her first solo exhibition, Walking Through Superposed Memories, begins with the memories she gathered on those walks and the sense of absence she encountered along the way.\n\nEach time Kim returned to a familiar spot, a different scene might come to mind. Drawing on the concepts of superposition and observation in quantum mechanics, she has explored how memories of a place overlap and surface. Here she turns from her own memories to those of others who walk the same path, and finally to those of visitors walking through the exhibition.\n\nAcross four rooms, photographs, digital prints, single-channel videos and real-time interactive installations bring different moments and memories together in a single landscape." },
      { heading: "One person’s walk", text: "The exhibition opens with photographs Kim took over years of walking the path. Views of the same place from different angles and in different seasons overlap with memories of the people who walked beside her and of sights that have since disappeared.\n\nIn Place Spheres, Kim groups her photographs by the memories they evoke and uses 3D Gaussian Splatting to give each group a space of its own. When a visitor steps onto a pressure-sensitive platform, the screen shifts to another memory space. As the visitor lingers, new scenes emerge at unpredictable intervals.\n\nKim also 3D-printed one of these spaces. Exhibited separately as a sculpture, the sphere gives physical form to the memories layered within it." },
      { heading: "Four people, one path", text: "What do others remember as they walk this same path?\n\nKim interviewed three people who walked the path as part of their daily lives. They spoke about what the place meant to them, how it had changed over the years, the people they once walked with and the places that had disappeared. All four, including Kim, also walked the path alone, each recording their thoughts and memories aloud as they surfaced.\n\nFor one walker, a bench brought back conversations with friends. For another, a persimmon tree evoked a childhood memory of their grandmother’s yard. A memory that begins on this path can lead to other places and times, to other people and feelings.\n\nThrough Superposed Memories is the centerpiece of the exhibition. Visitors step onto a walking pad and follow a virtual version of the forest path. The projected landscape moves at their pace. As they enter a sphere along the path, the four walkers’ memories overlap at different depths.\n\nThe distance visitors walk determines when they hear voices from the interviews and see the accompanying subtitles. A probability distribution derived from quantum measurements shapes the order in which each visitor encounters the twenty scenes. Kim’s memories are now one layer among many." },
      { heading: "Another step", text: "By the time visitors reach the last room, their walk through other people’s memories may have stirred memories of their own.\n\nIn Latent Steps, visitors can share a single photograph that evokes one of those memories. The particles that make up the landscape scatter, and the new image comes into view. As photographs accumulate over the course of the exhibition, each becomes part of the landscape the next visitor encounters.\n\nEach visitor’s walk through the gallery is itself part of the work. An exhibition that began with one person’s walk has become a place where many people’s paths and memories cross." },
    ],
    details: [
      { label: "Venue", text: "Onsu Gong-gan 1F, Seoul" },
      { label: "Dates", text: "25–29 Nov 2026" },
      { label: "Credits", text: [
        "Curator and essay: Harim Lee",
        "Technical collaboration: Jongsoo Kim",
        "Space design: Jia Kim",
        "Graphic design: y!",
      ] },
      { label: "Support", text: "Hosted by the Ministry of Culture, Sports and Tourism · Organized by Korea Arts Management Service and Arts Korea Lab" },
    ],
    links: [{ label: "Essay (Korean)", url: "assets/docs/wtsm-essay-harim-lee.pdf" }],
  },
  {
    hidden: true, // off the grid until there is an image; remove this line to show it again
    title: "Memories in the Forest Path",
    themes: ["Place Memory"],
    year: "2027",
    where: "QNS Coherence Art 2027",
    upcoming: "2027-04-30",
    medium: "Photography",
    details: [{ label: "Selection", text: "Finalist, 4th QNS Coherence Art Contest, IBS Center for Quantum Nanoscience (QNS)" }],
    desc: "A photographic work selected as a finalist in the 4th QNS Coherence Art Contest of the IBS Center for Quantum Nanoscience. To be shown at the IBS Science Culture Center in Daejeon in 2027.",
  },
  {
    title: "Spheres of Place",
    themes: ["Place Memory", "Presence and Absence"],
    year: "2026",
    where: "AI-Convergence Festival 2026",
    upcoming: "2026-11-08",
    medium: "Interactive media",
    embed: "H2nMNP0SZ5I",
    image: "assets/works/spheres-of-memory-1.jpg",
    images: ["assets/works/spheres-of-memory-1.jpg", "assets/works/spheres-of-memory-2.jpg"],
    desc: [
      { text: "A single place holds layers of time and memory. Each time we return, a different scene comes to mind. Spheres of Place grew out of Dana Kim’s years of walking the same path through Seoul’s Gyeongui Line Forest Park and the sense of absence she encountered there." },
      { heading: "Layers of memory", text: "Kim saw a parallel between the way memories surface and the concepts of superposition and observation in quantum mechanics. She was drawn to 3D Gaussian Splatting, in which color can change with the viewing angle. Kim grouped her photographs by theme, from people and places to farewells and seasons, and trained a separate model on each group. Within each memory space, scenes from different times and places overlap and come into view as the observer moves." },
      { heading: "How the sphere took shape", text: "From a distance, the layers revealed an unexpected shape. They formed spheres, a result of the circular paths Kim traced while filming. She 3D-printed one of these spheres. The title evokes both the physical sphere and the many realms of memory within a place. In the Korean title, the word guche also suggests how memory takes concrete form." },
      { heading: "Walking and pausing", text: "As a visitor moves around the sphere, the projected landscape shifts and a light inside follows each step. On a walk, something may catch our eye and bring us to a stop. As we linger, another memory may suddenly surface. Here, a pause opens another memory space. Echoing the unpredictability of recall, the system selects the next space using a probability distribution derived from quantum random numbers.\n\nThrough walking and pausing, visitors sense traces of change as past and present come together. The work asks how we might live in the present alongside what is absent." },
    ],
    details: [
      { label: "Exhibition", text: "Arts Korea Lab AI-Convergence Festival 2026" },
      { label: "Venue", text: "Space S-50, Seongsu, Seoul" },
      { label: "Dates", text: "4–8 Nov 2026" },
    ],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/H2nMNP0SZ5I" }],
  },
  {
    title: "The Superposed Memory",
    themes: ["Place Memory", "Presence and Absence"],
    year: "2026",
    where: "VISAP 2026",
    upcoming: "2026-11-13",
    medium: "Single-channel video projection, c. 10 min loop",
    homeOrder: 2, // second slide on the home page
    embed: "0wppz8lk81c",
    image: "assets/works/the-superposed-memory-1.jpg",
    images: ["assets/works/the-superposed-memory-1.jpg", "assets/works/the-superposed-memory-2.jpg"],
    desc: [
      { heading: "One place, many times", text: "The Superposed Memory draws on the photographs and memories Dana Kim gathered over years of walking through Seoul’s Gyeongui Line Forest Park. Building on her earlier work Bench Scene, Kim explores how different moments and memories coexist in a single place.\n\nKim chose the photographs so that no single season, time of day or personal memory would dominate. She experimented with different arrangements, looking closely at how the images overlapped and what meanings emerged between them." },
      { heading: "The path of memory", text: "Kim filmed as she walked once around a bench in the park. For each frame, she kept only the camera’s position and orientation, replacing the original image with a photograph from another time. She used these pairings to train a single 3D Gaussian Splatting model.\n\nAs the viewpoint circles the bench, scenes from different times surface in turn." },
      { heading: "A view from the bench", text: "Visitors sit on a bench facing a video projection that loops about every ten minutes. Sounds recorded along the path fill the gallery. From this one spot, they watch moments from different years overlap on the screen." },
    ],
    details: [
      { label: "Exhibition", text: "Selected for VISAP 2026: Amplification, the IEEE VIS Arts Program exhibition" },
      { label: "Venue", text: "MIT Metropolitan Storage Warehouse, Cambridge, MA, USA" },
      { label: "Dates", text: "9–13 Nov 2026" },
    ],
    links: [{ label: "VISAP 2026 artwork page", url: "https://visap.net/2026/artwork-8.html" }, { label: "Watch on YouTube", url: "https://youtu.be/0wppz8lk81c" }],
  },
  {
    title: "Quantum Memory Space (VR)",
    themes: ["Place Memory"],
    year: "2025",
    where: "Peer to Peer Labday 2025",
    medium: "VR / interactive media",
    embed: "oKY3vPOFfLc",
    image: "assets/works/quantum-memory-space-vr.jpg",
    images: ["assets/works/quantum-memory-space-vr.jpg"],
    desc: [
      { heading: "The same place, different memories", text: "Each walk along the same forest path can bring a different memory to mind. For Dana Kim, what surfaces depends in part on how we feel as we walk.\n\nQuantum Memory Space (VR) brings the model Kim developed for her master’s thesis into virtual reality. Drawing on the concepts of superposition and observation in quantum mechanics, Kim imagines a single place holding many memories at once. Which memories surface depends on the conditions of observation." },
      { heading: "Where memories overlap", text: "Visitors use a controller to follow a set route through a virtual landscape built from scans of Seoul’s Gyeongui Line Forest Park.\n\nAt four spots selected by Kim, the path opens into spaces where scenes from different times overlap. Kim created each of these spaces by combining recordings of the same location using 3D Gaussian Splatting (3DGS)." },
      { heading: "Viewpoint and emotion as conditions of observation", text: "In 3DGS, color can vary with the viewing angle. Kim draws on this inherent property of the technique to let different memories emerge from the overlapping scenes as visitors move and look around.\n\nKim introduces emotion as a second condition of observation. Visitors wear a Muse headband that records their brain activity. The scene shifts in color and density in response to these signals.\n\nJust as our mood can shape what we remember on a familiar walk, each visitor’s viewpoint and state of mind shape the landscape of memory they encounter." },
    ],
    details: [
      { label: "Exhibition", text: "Peer to Peer Labday (Showcase)" },
      { label: "Venue", text: "Arts Korea Lab, Seoul" },
      { label: "Related research", text: "Practice case of the master's thesis", paper: "Quantum Memory Space: A Model of Superposition and Observation in Place Memory and Its Visual Implementation", after: "(KAIST, 2026)" },
    ],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/oKY3vPOFfLc" }],
  },
  {
    title: "Bench Scene",
    themes: ["Place Memory"],
    year: "2025",
    where: "Peer to Peer Labday 2025",
    medium: "Single-channel video projection, 4 min",
    embed: "FsmxMrNcjWs",
    image: "assets/works/bench-scene.jpg",
    images: ["assets/works/bench-scene.jpg"],
    desc: [
      { heading: "Circling the bench", text: "For four minutes, a virtual camera circles a bench in Seoul’s Gyeongui Line Forest Park. Even a slight shift in angle can bring a different season or time of day into view." },
      { heading: "Viewpoint and memory", text: "Bench Scene was an early experiment in Dana Kim’s Quantum Memory Space research. Kim combined photographs of the site in a single 3D Gaussian Splatting model. As the viewing angle changes, the colors shift, echoing the way different memories can surface in the same place.\n\nKim later developed this experiment into The Superposed Memory (2026), expanding her selection of personal photographs and adding sound recorded along the path." },
    ],
    details: [
      { label: "Exhibition", text: "Peer to Peer Labday (Showcase)" },
      { label: "Venue", text: "Arts Korea Lab, Seoul" },
      { label: "Related research", text: "Practice case of the master's thesis", paper: "Quantum Memory Space: A Model of Superposition and Observation in Place Memory and Its Visual Implementation", after: "(KAIST, 2026)" },
    ],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/FsmxMrNcjWs" }],
  },
  {
    title: "Face to Face",
    themes: ["Place Memory"],
    year: "2024",
    where: "KAIST 2024",
    medium: "Projection mapping on a laser-cut architectural model",
    embed: "ziaP3HuxB0M",
    image: "assets/works/face-to-face-1.jpg",
    images: ["assets/works/face-to-face-1.jpg", "assets/works/face-to-face-2.jpg"],
    desc: [
      { heading: "A village seen from afar", text: "Face to Face looks at Daeseong-dong, the South Korean village inside the DMZ that faces Kijong-dong across the border. Seen from a distance, the village exists mostly as an image made by others. It appears in news reports and political discourse as a symbol of division, a point on the map where binary ideas meet: individual and society, citizen and nation, peace and war, private and public, South and North. Seen up close, it is a place where people simply live their everyday lives." },
      { heading: "Crossing the fences", text: "The projection follows that change of distance in stages. From afar, the outline of the village reads as the pupil of an eye; the lines that divide the region radiate from it, military and political facilities sit along those lines, and news footage about the village plays on either side. Each time the viewer steps over another fence, the view moves one step closer, and what was an outline on a map becomes a place with people in it. At the end the eye opens onto everyday life inside the village, a little different from what the distant gaze expected: a laser-cut architectural model of its buildings, roads and waterways, animated with projection-mapped video, photographs and sound." },
    ],
    details: [
      { label: "Collaborator", text: "Yerim Han" },
      { label: "Course", text: "Immersive Space (ID430), KAIST Dept. of Industrial Design" },
      { label: "Date", text: "June 2024" },
      { label: "Architectural model", text: "3D modeling, rendering, laser cutting" },
      { label: "Projection mapping", text: "Video, photo, sound" },
    ],
    links: [{ label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=ziaP3HuxB0M" }],
  },
  {
    title: "Mourning Dew",
    themes: ["Presence and Absence"],
    year: "2024",
    where: "ISEA 2025",
    medium: "Single-channel video, 1 min 39 sec",
    image: "assets/works/mourning-dew-2.jpg",
    images: ["assets/works/mourning-dew-1.jpg", "assets/works/mourning-dew-3.jpg", "assets/works/mourning-dew-4.jpg"],
    desc: [
      { heading: "Nectar Ritual Painting", text: "Mourning Dew draws on Nectar Ritual Painting, or Gamnodo, a genre of Korean Buddhist painting originally made to guide wandering spirits toward liberation through ceremonial practice. Over time Gamnodo took on secular and social dimensions, recording the daily realities and cultural changes of its era, so that scenes of ordinary life sit beside the ritual itself." },
      { heading: "The digital moktak", text: "The video collages imagery from two Gamnodo paintings and maps it onto the surface of a digitally rendered moktak, the wooden percussion instrument struck during Buddhist ceremony. As the camera moves over the grain of the wood, hungry ghosts, mourners and small vignettes of everyday life surface and recede, turning the painting into a ceremonial digital experience. The work asks how a traditional form can be carried into contemporary storytelling while its original purpose, the consolation of the dead and the living, is kept intact." },
    ],
  },
  {
    hidden: true, // kept out of the site for now; remove this line to show it again
    title: "Mutant",
    year: "2024",
    where: "KAIST 2024",
    medium: "Interactive installation (two projectors, AI-generated faces, sound)",
    image: "assets/works/mutant.jpg",
    desc: "Mutant is an interactive installation for two projectors. On one wall, a palette of 49 AI-generated faces spreads a single person across a spectrum of gender and age. On the other, a silhouetted figure moves behind a translucent curtain. Visitors click on the faces with a mouse; each click triggers sound and image from behind the curtain, one of 49 randomized voices somewhere between laughing and crying, while the shadow keeps changing on its own, regardless of what is chosen. The work treats the click as an act of gender passing. It asks how quickly a face is sorted as male or female, and whether a palette of possibilities has to pass as anything at all. The faces were produced with StyleGAN latent editing for gender and age variation, with one alien face hidden in the grid, and the installation runs in TouchDesigner.",
    details: [
      { label: "Collaborator", text: "Junyeong Im" },
      { label: "Course", text: "Special Topics in Art: What is Future Art? (CTP406), KAIST Graduate School of Culture Technology" },
      { label: "Project", text: "Final project for the course taught by Jinjoon Lee, Spring 2024" },
      { label: "Faces", text: "StyleGAN latent editing for gender and age variation (SAM)" },
      { label: "Voices", text: "49 randomized voice morphs" },
      { label: "Installation", text: "TouchDesigner" },
    ],
    keywords: ["Gender Performativity", "AI-Generated Faces", "Interactive Installation", "StyleGAN", "TouchDesigner"],
  },
  {
    title: "The Time of Walking in the Forest Path",
    themes: ["Place Memory", "Presence and Absence"],
    year: "2023",
    where: "DMZ Docs 2023",
    medium: "Documentary short, 12 min",
    embed: "2NYD9IhMjkU",
    desc: [
      { heading: "Synopsis", text: "The path through Gyeongui Line Forest Park just outside my home holds layer upon layer of time spent with my mother. Day after day, I walk that path again, recalling those precious moments." },
      { heading: "Review", text: "Where does true love, or mourning, begin? The Time of Walking in the Forest Path makes us realize that the answer lies in memory. The director makes a daily practice of filming the scenery along a path in the city. Over these views, seen through the director’s eyes, we hear her voice and her mother’s. Their conversations continue even after her mother falls ill. Even as the director, now on her own, walks along the snow-covered path, we hear the song mother and daughter once sang together to celebrate a birthday. As the song lingers, we sense how the director’s private recordings have made this wooded path in the city, where so many people come and go, a place that belongs to her and her mother alone. It is a deeply moving and beautiful way to mourn." },
    ],
    details: [
      { label: "Screenings", text: [
        "Official Selection, Korean Competition (Shorts), World premiere, 15th DMZ International Documentary Film Festival (2023)",
        "Screened, 2nd Banjjak Documentary Festival (2024)",
        "Official Selection, Short Film Competition, 4th Seongbuk Cheongchun Bulpae Film Festival (2024)",
      ] },
    ],
    links: [
      { label: "Watch on YouTube", url: "https://youtu.be/2NYD9IhMjkU" },
      { label: "DMZ Docs", url: "https://dmzdocs.com/kor/addon/00000002/history_film_view.asp?m_idx=102855&QueryYear=2023" },
    ],
  },
];
/* --- Publications & talks (Research) ------------------------ */
// The English and Korean captions refer to the same figures in the thesis.
const qmsFigures = {
  framework: { src: "assets/works/qms-thesis-fig-4-1-en.png", width: 1416, height: 1111 },
  superposition: { src: "assets/works/qms-thesis-fig-5-5.webp", width: 1440, height: 1842, full: "assets/works/qms-thesis-fig-5-5.png" },
  recall: { src: "assets/works/qms-thesis-fig-5-12.webp", width: 1440, height: 1610, full: "assets/works/qms-thesis-fig-5-12.png" },
  modulation: { src: "assets/works/qms-thesis-fig-5-19.webp", width: 1440, height: 888, full: "assets/works/qms-thesis-fig-5-19.png" },
  evaluation: { src: "assets/works/qms-thesis-fig-6-1.webp", width: 1440, height: 1173, full: "assets/works/qms-thesis-fig-6-1.jpg" },
};
const tapraFigures = {
  synthesis: { src: "assets/works/voice-of-nobody-synthesis.png", width: 2000, height: 1060 },
  stage: { src: "assets/works/voice-of-nobody-stage.png", width: 2000, height: 1620 },
};
const publications = [
  {
    year: "2026",
    title:
      "Quantum Memory Space: A Model of Superposition and Observation in Place Memory and Its Visual Implementation",
    themes: ["Place Memory"],
    authors: "Dana Kim (Advisor: Jinjoon Lee)",
    venue: "Graduate School of Metaverse, KAIST, Daejeon",
    desc: "Master's Thesis, Graduate School of Metaverse, KAIST.",
    tag: "Master's Thesis",
    thumbnail: qmsFigures.framework,
    link: "https://library.kaist.ac.kr/search/ctlgSearch/posesn/view.do?bibctrlno=1178931&se=t0&ty=B",
    abstract: [
      {
        heading: "The QMS framework",
        text: "This thesis proposes Quantum Memory Space (QMS), a framework for understanding how memories from different times coexist in one place. A photograph in a personal archive holds a particular moment. Yet each time we walk the same path, a different scene may come to mind. How might a digital archive reflect this experience of remembering?\n\nDrawing on the concepts of superposition and observation in quantum mechanics, QMS describes the memory of a place as a single state. The basis of observation determines how we read that state, for instance as a set of scenes or a set of sounds. The conditions of observation determine how strongly each component comes to the fore.\n\nIn QMS, observation takes the form of reweighting. What recedes into the background remains latent and may surface again when the conditions change.",
        figures: [
          {
            ...qmsFigures.framework,
            alt: "The upper diagram shows how observation reweights the components of place memory. The lower diagram applies the model to photographs, with viewpoint as a voluntary condition and emotion as an involuntary one.",
            caption: "Fig. 4.1. The QMS framework and its application to scenes. In the upper diagram, each point represents a memory component (uᵢ) and its size indicates its relative weight (cᵢ). In the lower diagram, the components are scenes (sᵢ) from Kim’s archive.",
            credit: "English adaptation of Fig. 4.1 from the thesis.",
          },
        ],
      },
      {
        heading: "A visual implementation in Gyeongui Line Forest Park",
        text: "Kim chose scenes as the basis for a study of her own memories of Gyeongui Line Forest Park in Seoul. Using 3D Gaussian Splatting, she brought photographs taken at different times at the same spot into a shared three-dimensional space.\n\nThe first implementation explored how a shift in viewpoint brings different scenes into view. The second used the emotions associated with each photograph to vary its contribution to the scene. In the third, viewpoint continued to determine which scenes emerged, while arousal and valence estimated from EEG signals modulated their appearance in real time.",
        figures: [
          {
            ...qmsFigures.superposition,
            alt: "Seven photographs taken between 2018 and 2025 point to camera positions around a single cloud of Gaussians.",
            caption: "Fig. 5.5. Kim kept the camera positions and angles from a video shot around a bench, replacing the frames with photographs taken years apart.",
          },
          {
            ...qmsFigures.recall,
            labels: "qms-viewpoints",
            alt: "The past and present rows each show viewpoint A, an intermediate viewpoint and viewpoint B. The trees at viewpoint A appear more clearly in the present.",
            caption: "Fig. 5.12. The same 49 photographs, weighted by the contentment Kim felt when she took them (top) and when she revisited them in 2026 (bottom). A stronger feeling brings the scene into clearer view.",
          },
        ],
      },
      {
        heading: "A first-person comparison",
        text: "After walking the same stretch of the park four times, Kim revisited it through photographs, video and QMS. She recorded what came to mind after each encounter.\n\nWith a photograph, she could linger over the details of a single moment. In video, sound and camera movement brought back the atmosphere of the walk. Moving through QMS, she came upon scenes she had not expected. The memory of walking in the snow seemed to flow into the memory of looking out from a café.",
        figures: [
          {
            ...qmsFigures.modulation,
            labels: "qms-eeg",
            alt: "A Muse 2 headband records EEG signals. Estimates of arousal and valence control the speed and amplitude of Gaussian motion, brightness, saturation and a color overlay. Three views compare the original, tone-adjusted and color-overlaid renderings.",
            caption: "Fig. 5.19. Viewpoint determines which scenes come into view. Arousal and valence estimated from EEG signals change the color, brightness and movement of the scene.",
          },
          {
            ...qmsFigures.evaluation,
            alt: "A laptop displaying the forest path beside an EEG headband and a phone.",
            caption: "Fig. 6.1. Kim explored QMS on a monitor, using the keyboard to move along the path and look around the bench.",
          },
        ],
      },
    ],
  },
  {
    year: "2025",
    title: "Voice of NObody: AI Voice and the Performativity of Absence in Documentary Theatre",
    thumbnail: "assets/works/voice-of-nobody-tapra.jpg",
    authors: "Dana Kim*, Jinkyung Her*, Jinjoon Lee†",
    venue: "TaPRA 2025 Annual Conference, University of Warwick, Coventry, UK",
    desc: "TaPRA 2025 (Theatre and Performance Research Association), University of Warwick, 27–29 Aug 2025",
    tag: "Conference Presentation",
    link: "",
    abstract: [
      {
        heading: "One diary, several voices",
        text: "“Around four in the afternoon. The ice cream shop next to that huge crepe myrtle tree. This summer, we kept sharing vanilla ice cream together, surrounded by all those kids running around.”\n\nVoice of NObody draws on the diaries of people remembering someone who is no longer there. In Kim’s prototype, a younger voice reads the entry with sadness, an older voice with anger. Both speak as the same “I.”",
        figures: [
          {
            ...tapraFigures.synthesis,
            alt: "The model takes the text to be read, a voice recording and a written prompt for age and emotion. The example asks for a happy tone.",
            caption: "A voice recording guides the timbre. The text prompt specifies age and emotion, with a happy tone shown here as an example.",
            credit: "TaPRA 2025, slide 16.",
          },
          {
            ...tapraFigures.stage,
            alt: "Two speakers face separate pools of light. A third speaker between them plays ambient recordings.",
            caption: "In the proposed staging, the voices alternate over the sound of August cicadas recorded in a place the two once shared.",
            credit: "TaPRA 2025, slide 15.",
          },
        ],
      },
      {
        heading: "Three forms of absence",
        text: "The diary holds only fragments of that afternoon. No actor stands on stage to speak for the writer. The person the writer remembers is also absent.\n\nThe presentation revisits Brecht’s idea of distancing through the familiar yet strange sound of AI voices. How might the distance between the listener and the voice make all three absences felt in documentary theatre?",
      },
    ],
    details: [
      { label: "Dates", text: "27–29 Aug 2025" },
      { label: "Panel", text: "Open Panels 2, Telling Times: Multiform Disruption and Documentary Practices" },
      { label: "Presented by", text: "Dana Kim" },
    ],
  },
  {
    year: "2025",
    workId: "mourning-dew",
    thumbnail: "assets/works/mourning-dew-fig-3.png",
    title: "Mourning Dew: Storytelling of Nectar Ritual Painting through the Digital Moktak",
    figures: [
      {
        src: "assets/works/mourning-dew-fig-1.png", width: 987, height: 787,
        alt: "Buddhas and bodhisattvas appear above a ritual for hungry ghosts (Agwi). Scenes of death in contemporary life occupy the lowest tier.",
        caption: "Fig. 1. How the figures in a Gamnodo relate to one another.",
        credit: "© Heungcheonsa and Janggoksa. Images provided by the Research Institute of Temple Cultural Assets Federation.",
      },
      {
        src: "assets/works/mourning-dew-fig-3.png", width: 1434, height: 835,
        alt: "Two views of a digital moktak show the figures arranged from scenes of human suffering at the base to sacred figures at the top.",
        caption: "Fig. 3. Figures from two Gamnodo paintings retain their vertical order on the curved surface of the digital moktak.",
        credit: "© Dana Kim",
      },
    ],
    authors: "Dana Kim, Youngjun Choi, Jinjoon Lee†", // † corresponding author
    venue: "Proceedings of ISEA 2025 (International Symposium on Electronic Art), Seoul, pp. 554–559",
    desc: "Kim, D., Choi, Y., & Lee, J. · Proceedings of ISEA 2025 (International Symposium on Electronic Art), 554–559",
    tag: "Long Paper",
    link: "https://www.isea-symposium-archives.org/presentation/mourning-dew-storytelling-of-nectar-ritual-painting-through-the-digital-moktak-presented-by-kim-choi-and-lee/",
    links: [
      { label: "ISEA Archive", url: "https://www.isea-symposium-archives.org/presentation/mourning-dew-storytelling-of-nectar-ritual-painting-through-the-digital-moktak-presented-by-kim-choi-and-lee/" },
      { label: "Google Scholar", url: "https://scholar.google.com/scholar?q=%22Mourning+Dew%3A+Storytelling+of+Nectar+Ritual+Painting+through+the+Digital+Moktak%22" },
    ],
    abstract:
      "This paper examines Nectar Ritual Painting, also known as Gamnodo, a genre of Korean Buddhist painting originally intended to guide the liberation of wandering spirits through ceremonial practices. Over time, Gamnodo expanded to reflect secular and societal dimensions, offering a rich narrative of the daily realities and cultural transformations of its era. Building on this tradition, the paper focuses on Mourning Dew (2024, Single Channel Video, 1'39\"), a video piece that collages imagery from two Gamnodo paintings and maps it onto the surface of a digitally rendered moktak, a wooden percussion instrument in Buddhism. This project creates a ceremonial digital experience, bridging spiritual heritage with contemporary media. The reimagination of Gamnodo in this project demonstrates how traditional art forms can be transformed into modern storytelling while preserving and revitalizing their original cultural context and purpose in the digital age.",
  },
];
/* --- Activities --------------------------------------------- */
// tools and techniques for the CV's Skills row; the row stays hidden while this is empty
const skills = [
  { label: "Tools", items: ["Unity", "TouchDesigner", "Python", "Postshot (3DGS)"] },
  { label: "Design", items: ["After Effects", "Premiere Pro", "Photoshop", "Illustrator", "Figma"] },
  { label: "Languages", items: ["English (fluent)", "Korean (native)"] },
];
// academic service (the CV's "Academic Service" row)
const activities = [
  { year: "2026", title: "Program Assistant, 2026 KAIST–MIT Quantum Information Winter School", desc: "KAIST, Daejeon · Jan 2026",
    note: "Jointly organized by KAIST and the Massachusetts Institute of Technology (MIT)" },
];
// student clubs (the CV's "Student Club Leadership" row)
const clubs = [
  { year: "2025–26", title: "Seasonal Ingredients Lab", role: "Founder and President", meta: "KAIST", dates: "Feb 2025 – Aug 2026",
    desc: ["Organized events where graduate students across disciplines explored seasonal ingredients, exchanged recipes and shared meals, growing membership from 5 to about 60 in one year and securing provisional club status at KAIST"] },
];
/* --- Honors (listed with grants in the CV) ------------------- */
const honors = [
  { year: "2026", title: "Finalist, QNS Art Contest: Coherence", work: "Memories in the Forest Path", meta: "Center for Quantum Nanoscience, Institute for Basic Science (IBS)" },
  { year: "2019", title: "Excellence Award, Sharing Economy Hackathon", work: "Hanjip Gachi", meta: "Team proposal for a housemate-matching service · Ewha University and Gangwon Center for Creative Economy and Innovation" },
];
/* --- Grants (funded projects) ------------------------------- */
const moireFigures = {
  process: { src: "assets/works/qms-moire-process-en.png", width: 1672, height: 941 },
  input: { src: "assets/works/qms-moire-input.jpg", width: 2048, height: 1302 },
  particles: { src: "assets/works/qms-moire-generation.jpg?v=2048", width: 2048, height: 1288 },
  overlay: { src: "assets/works/qms-moire-overlay.jpg", width: 2048, height: 1287 },
  nebula: { src: "assets/works/qms-moire-nebula.jpg?v=2048", width: 2048, height: 1254 },
};
const projects = [
  {
    year: "2026",
    title:
      "Art×Technology Convergence Project - Follow-up Support",
    themes: ["Place Memory"],
    tag: "Funded Project",
    meta: "MCST · KAMS · Arts Korea Lab",
    for: { work: "Walking Through Superposed Memories", note: "solo exhibition" }, // what the grant funded; the CV names it
    credit: "Hosted by the Ministry of Culture, Sports and Tourism · Organized by Korea Arts Management Service and Arts Korea Lab",
    desc: "Selected for Arts Korea Lab's Art×Technology Convergence Project follow-up support, funding the production and exhibition of a sequel to the 2025 work.",
  },
  {
    year: "2025",
    title: "Art×Technology Super Testbed",
    themes: ["Place Memory"],
    tag: "Funded Project",
    meta: "MCST · KAMS · Arts Korea Lab · Dynamic XR Lab",
    credit: "Hosted by the Ministry of Culture, Sports and Tourism · Organized by Korea Arts Management Service and Arts Korea Lab · Dynamic XR Lab",
    desc: "Selected for Arts Korea Lab's Art×Technology Super Testbed program; received training at the Dynamic XR Lab and produced and exhibited an art×technology convergence prototype.",
  },
  {
    year: "2025",
    title:
      "Quantum Memory Space: Using Moiré Patterns in 2D Materials to Enable a Metaverse of Digital Memory",
    themes: ["Place Memory"],
    tag: "Funded Research",
    meta: "KAIST Office of Research · Master's & Ph.D. Adventurous Research Program · Apr–Nov 2025",
    alsoProjects: true, // also a tile in the Projects grid (same page)
    where: "KAIST 2025",
    image: "assets/works/qms-moire-5.jpg",
    images: [
      "assets/works/qms-moire-4.jpg",
      moireFigures.nebula.src,
    ],
    role: "Co-Principal Investigator with Yang-Geun Joo (Dept. of Physics, KAIST) · Advisor: Jinjoon Lee",
    // in the CV: under Research with these two lines, and under Grants by its program name
    grant: { title: "KAIST Master's & Ph.D. Adventurous Research Program", role: "Co-Principal Investigator" },
    research: { authors: "Dana Kim*, Yang-Geun Joo* (Advisor: Jinjoon Lee)", venue: "KAIST Master's & Ph.D. Adventurous Research Program, Daejeon", type: "Funded Research" },
    details: [
      { label: "Co-Principal Investigators", text: "Dana Kim and Yang-Geun Joo (MS–PhD student, Department of Physics, KAIST)" },
      { label: "Dana Kim’s role", text: "Designed the memory visualization study and algorithms, built the moiré prototype, synthesized scenes with 3D Gaussian Splatting and developed the VR environment." },
      { label: "Yang-Geun Joo’s role", text: "Conducted moiré experiments on two-dimensional materials, advised on the underlying physics and reviewed how the prototype applied those principles." },
      { label: "Advisor", text: "Jinjoon Lee" },
    ],
    keywords: ["Moiré Pattern", "Quantum Art", "Memory Space", "Memory Visualization"],
    desc: [
      {
        heading: "From individual to collective memory",
        text: "Two people can experience the same event in the same place and remember different scenes, each colored by a different emotion. How do these individual recollections come together to form a collective memory?\n\nWhen two lattices overlap at a slight angle or with different spacing, a larger pattern emerges. Drawing on experiments with this moiré effect in two-dimensional materials at KAIST’s Department of Physics, Dana Kim and Yang-Geun Joo explored how to make the relationships between memories visible.",
        figures: [
          {
            ...moireFigures.process,
            alt: "A photograph becomes colored particles through a Voronoi diagram. Valence and arousal estimated from text shape the lattice. The time between photographs determines the spacing, and the difference in emotion sets the angle between the two layers. Overlaying them produces a moiré pattern.",
            caption: "The upper diagram shows how two people’s memories overlap to form a moiré pattern. The lower diagram shows how a single layer is made from one person’s photograph and written account.",
          },
        ],
      },
      {
        heading: "Patterns of memory and emotion",
        text: "The prototype represents each memory through a scene and the feelings it evokes. It breaks a photograph into colored particles and estimates the emotional tone of the accompanying written account. This estimate determines the shape of the lattice on which the particles are arranged.",
        figures: [
          {
            ...moireFigures.input,
            alt: "Two entries show a wooded path and two shadows on a brick walkway, each with a timestamp and a written account.",
            caption: "For each memory, the prototype estimates valence (V) and arousal (A) from the text below the photograph.",
          },
        ],
      },
      {
        text: "The time between the two photographs sets the lattice spacing, while the difference in emotional tone sets the angle between the layers. When the layers overlap, a moiré pattern appears that neither contains on its own.",
        figures: [
          {
            ...moireFigures.particles,
            alt: "Colored points sit inside irregular Voronoi cells. Only layer A is visible.",
            caption: "A Voronoi diagram divides the first photograph into regions. Each dot carries the color of one region.",
          },
          {
            ...moireFigures.overlay,
            alt: "Two sets of colored points form overlapping square grids, one slightly rotated relative to the other.",
            caption: "A slight rotation of one square grid relative to the other (−0.033 radians) produces a moiré pattern.",
          },
        ],
      },
      {
        figures: [
          {
            ...moireFigures.nebula,
            alt: "Two grids of blue, brown and pale dots overlap against a black background. The dots nearly coincide at the center and drift apart toward the edges.",
            caption: "In Quantum Nebula, colors from the two photographs come together in a single moiré pattern.",
          },
        ],
      },
      { heading: "Collective memory in virtual space", text: "The team then explored how several people’s memories could inhabit a single scene. Using camera positions and orientations from a scan of Seoul’s Gyeongui Line Forest Park, they combined images from different people through 3D Gaussian Splatting. They used the resulting composite views as layers to generate new moiré patterns.\n\nIn the related installation Quantum Memory Space (VR), visitors experienced overlapping scenes and emotions on a virtual walk through the park. The team tested the moiré visualization separately in the research prototype." },
    ],
  },
];
/* ============================================================
   Helpers used by js/site.js
   ============================================================ */
function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );
}
const AUTHOR_NAMES = ["Kim, D.", "Dana Kim", "김단아"];
function boldAuthor(html) {
  return AUTHOR_NAMES.reduce(
    (out, name) => out.split(name).join(`<strong>${name}</strong>`),
    html
  );
}
