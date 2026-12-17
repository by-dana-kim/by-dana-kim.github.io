/* ============================================================
   Dana Kim - site content
   Everything shown on the site lives in the arrays below; the
   pages are rendered by js/site.js. Edit text here, not in HTML.

   Fields that js/site.js understands
   - works:        title, year, where (short venue tag under the thumbnail), medium ("Medium · Shown at"), embed (YouTube id),
                   image (cover/thumbnail), homeImage (home slideshow only), homeOrder (1 = first home slide),
                   homeFocus (CSS object-position for the crop on the home slide and grid tile, e.g. "center 64%"),
                   images [gallery], desc, details [strings or {text, paper, after}],
                   keywords [], links [{label, url}], upcoming ("YYYY-MM-DD" shows an
                   Upcoming tag through that day), gridBlur (keep the blurred tile),
                   hidden (true keeps the entry out of every page; works for all three lists).
                   A blank line (\n\n) inside desc starts a new paragraph.
   - themes (works, publications, projects): labels from researchThemes;
                   each one is a link that lists every entry carrying it (work.html#tag=...)
   - publications: title, year, tag (type), authors, venue, desc (fallback line),
                   abstract (page text), link (main record) or links [{label, url}], image
   - projects:     title, year, tag, meta (short credit for CV/lists), credit (full
                   credit for the page), image, images, details, keywords, desc, demo,
                   alsoProjects (true also lists it as a tile in the Projects grid), where (tile tag)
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
    medium: "Solo exhibition · Onsu Gong-gan 1F, Seoul, 25–29 Nov 2026",
    image: "assets/works/wtsm-6.jpg",
    images: ["assets/works/wtsm-6.jpg", "assets/works/wtsm-7.jpg", "assets/works/wtsm-5.jpg", "assets/works/wtsm-4.jpg", "assets/works/wtsm-1.jpg", "assets/works/wtsm-2.jpg", "assets/works/wtsm-3.jpg", "assets/works/wtsm-leaflet.jpg", "assets/works/wtsm-poster.jpg"],
    desc: "Walking Through Superposed Memories is Dana Kim's first solo exhibition, bringing together works made from years of walking the same forest path in Seoul, where her own memories of the place lie over those of the people who walked it before her. The exhibition also draws on interviews with people who shared memories of places dear to them. Photographs and prints, single-channel videos and real-time interactive projections show the path not as a line toward a vanishing point but as a landscape in which many times and many people's memories are latent at once. Visitors move through four rooms along a suggested route, A to D, and in the interactive works their own steps become part of what the path remembers.",
    details: [
      "Hosted by the Ministry of Culture, Sports and Tourism · Organized by Korea Arts Management Service and Arts Korea Lab",
      "Curator and essay: Harim Lee · Technical collaboration: Jongsoo Kim · Space design: Jia Kim · Graphic design: y! · Photography: Seungrok Nam · Video: Jeonghun Kang",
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
    medium: "Photography · Finalist, 4th QNS Coherence Art Contest, IBS Center for Quantum Nanoscience (QNS)",
    desc: "A photographic work selected as a finalist in the 4th QNS Coherence Art Contest of the IBS Center for Quantum Nanoscience. To be shown at the IBS Science Culture Center in Daejeon in 2027.",
  },
  {
    title: "Spheres of Place",
    themes: ["Place Memory", "Presence and Absence"],
    year: "2026",
    where: "AI-Convergence Festival 2026",
    upcoming: "2026-11-08",
    medium: "Interactive media · Arts Korea Lab AI-Convergence Festival 2026, Space S-50, Seoul",
    embed: "H2nMNP0SZ5I",
    image: "assets/works/spheres-of-memory-1.jpg",
    images: ["assets/works/spheres-of-memory-1.jpg", "assets/works/spheres-of-memory-2.jpg"],
    desc: "Each time we encounter a place where many memories are superposed, a different scene comes to mind. The work begins with the artist's remembering, carried on by walking a forest path again and again. The next scene shifts with how visitors move around the sphere at the center of the space. The visitors' steps follow the path the artist has walked for years. The work does not restore or fix what has disappeared. Walking that path and sensing what is absent becomes a way of living in the present.\n\nIn the space, a 3D-printed sphere stands on a table at the center of a semicircular floor area, with the superposed scene projected on the wall behind it. The sphere is the trained space itself, given physical form. A camera above it follows the one visitor inside the boundary, and a light inside the sphere moves with the same position, so the visitor's place is drawn on the object as well as on the wall. As the visitor wanders freely through the space, the viewpoint moves through the Gaussian-splatted scene; when they stay in one place for a while, the work moves on to the next memory space.",
    details: ["Arts Korea Lab AI-Convergence Festival 2026, Space S-50, Seongsu, Seoul, 4–8 Nov 2026"],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/H2nMNP0SZ5I" }],
  },
  {
    title: "The Superposed Memory",
    themes: ["Place Memory", "Presence and Absence"],
    year: "2026",
    where: "VISAP 2026",
    upcoming: "2026-11-13",
    medium: "Single-channel video projection, c. 10 min loop · VISAP 2026, MIT Metropolitan Storage Warehouse, Cambridge, MA, USA",
    homeOrder: 2, // second slide on the home page
    embed: "0wppz8lk81c",
    image: "assets/works/the-superposed-memory-1.jpg",
    images: ["assets/works/the-superposed-memory-1.jpg", "assets/works/the-superposed-memory-2.jpg"],
    desc: "The Superposed Memory grew from photographs accumulated over years of walking Gyeongui Line Forest Park in Seoul. Scenes from different periods bound to the same place are trained into a single 3D Gaussian Splatting space, against the technique's assumption that all its input photographs show one moment. Instead of converging into a single image, different times of one place remain latent together and surface by turns as the viewpoint moves. In the installation the superposed scene is projected in a loop of about 10 minutes, and visitors sit on a park bench in front of it, as they would on the path itself.",
    details: ["Selected for VISAP 2026: Amplification, the IEEE VIS Arts Program exhibition (MIT Metropolitan Storage Warehouse, Cambridge, MA, USA, 9–13 Nov 2026)"],
    links: [{ label: "VISAP 2026 artwork page", url: "https://visap.net/2026/artwork-8.html" }, { label: "Watch on YouTube", url: "https://youtu.be/0wppz8lk81c" }],
  },
  {
    title: "Quantum Memory Space (VR)",
    themes: ["Place Memory"],
    year: "2025",
    where: "Peer to Peer Labday 2025",
    medium: "VR / interactive media · Peer to Peer Labday (Showcase), Arts Korea Lab, Seoul",
    embed: "oKY3vPOFfLc",
    image: "assets/works/quantum-memory-space-vr.jpg",
    images: ["assets/works/quantum-memory-space-vr.jpg"],
    desc: "A VR environment built on the Quantum Memory Space (QMS) model, which treats the memory of a place as a state in which several memories coexist latently and surface differently depending on how they are observed. Scenes of Gyeongui Line Forest Park recorded at different times are trained together in 3D Gaussian Splatting so that their superposition becomes visible. In VR, the viewer's position and gaze condition which time comes forward, and an emotion-based visual modulation shifts the color and density of the scene, so the same place is met anew with each observation.",
    details: [{ text: "Practice case of the master's thesis", paper: "Quantum Memory Space: A Model of Superposition and Observation in Place Memory and Its Visual Implementation", after: "(KAIST, 2026)" }],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/oKY3vPOFfLc" }],
  },
  {
    title: "Bench Scene",
    themes: ["Place Memory"],
    year: "2025",
    where: "Peer to Peer Labday 2025",
    medium: "Single-channel video projection, 4 min · Peer to Peer Labday (Showcase), Arts Korea Lab, Seoul",
    embed: "FsmxMrNcjWs",
    image: "assets/works/bench-scene.jpg",
    images: ["assets/works/bench-scene.jpg"],
    desc: "A single-channel realization of viewpoint-conditioned observation within the Quantum Memory Space model. Recordings of one spot in Gyeongui Line Forest Park, made across different seasons and times of day, are trained into a single 3D Gaussian Splatting scene instead of being kept as separate files. As the virtual camera moves, the different times of the place surface by turns, so that one bench holds several moments at once and the view never settles into a single image.",
    details: [{ text: "Practice case of the master's thesis", paper: "Quantum Memory Space: A Model of Superposition and Observation in Place Memory and Its Visual Implementation", after: "(KAIST, 2026)" }],
    links: [{ label: "Watch on YouTube", url: "https://youtu.be/FsmxMrNcjWs" }],
  },
  {
    title: "Face to Face",
    themes: ["Place Memory"],
    year: "2024",
    where: "KAIST 2024",
    medium: "Projection mapping on a laser-cut architectural model · KAIST Dept. of Industrial Design (Immersive Space, ID430)",
    embed: "ziaP3HuxB0M",
    image: "assets/works/face-to-face-1.jpg",
    images: ["assets/works/face-to-face-1.jpg", "assets/works/face-to-face-2.jpg"],
    desc: "Face to Face looks at Daeseong-dong, the South Korean village inside the DMZ that faces Kijong-dong across the border. Seen from a distance, the village exists mostly as an image made by others. It appears in news reports and political discourse as a symbol of division, a point on the map where binary ideas meet: individual and society, citizen and nation, peace and war, private and public, South and North. Seen up close, it is a place where people simply live their everyday lives. The projection follows that change of distance in stages. From afar, the outline of the village reads as the pupil of an eye; the lines that divide the region radiate from it, military and political facilities sit along those lines, and news footage about the village plays on either side. Each time the viewer steps over another fence, the view moves one step closer, and what was an outline on a map becomes a place with people in it. At the end the eye opens onto everyday life inside the village, a little different from what the distant gaze expected: a laser-cut architectural model of its buildings, roads and waterways, animated with projection-mapped video, photographs and sound.",
    details: [
      "With Yerim Han · Immersive Space (ID430), KAIST Dept. of Industrial Design, June 2024",
      "Architectural model: 3D modeling, rendering, laser cutting · Projection mapping: video, photo, sound",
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
    desc: "Mourning Dew draws on Nectar Ritual Painting, or Gamnodo, a genre of Korean Buddhist painting originally made to guide wandering spirits toward liberation through ceremonial practice. Over time Gamnodo took on secular and social dimensions, recording the daily realities and cultural changes of its era, so that scenes of ordinary life sit beside the ritual itself. The video collages imagery from two Gamnodo paintings and maps it onto the surface of a digitally rendered moktak, the wooden percussion instrument struck during Buddhist ceremony. As the camera moves over the grain of the wood, hungry ghosts, mourners and small vignettes of everyday life surface and recede, turning the painting into a ceremonial digital experience. The work asks how a traditional form can be carried into contemporary storytelling while its original purpose, the consolation of the dead and the living, is kept intact.",
    details: [{ text: "Developed in the ISEA 2025 paper", paper: "Mourning Dew: Storytelling of Nectar Ritual Painting through the Digital Moktak", after: "(with Youngjun Choi and Jinjoon Lee)" }],
    links: [{ label: "Paper", url: "project.html?id=paper-mourning-dew-storytelling-of-nectar-ritual-painting-through-the-digital-moktak" }],
  },
  {
    hidden: true, // kept out of the site for now; remove this line to show it again
    title: "Mutant",
    year: "2024",
    where: "KAIST 2024",
    medium: "Interactive installation (two projectors, AI-generated faces, sound) · KAIST Graduate School of Culture Technology · Special Topics in Art: What is Future Art? (CTP406)",
    image: "assets/works/mutant.jpg",
    desc: "Mutant is an interactive installation for two projectors. On one wall, a palette of 49 AI-generated faces spreads a single person across a spectrum of gender and age. On the other, a silhouetted figure moves behind a translucent curtain. Visitors click on the faces with a mouse; each click triggers sound and image from behind the curtain, one of 49 randomized voices somewhere between laughing and crying, while the shadow keeps changing on its own, regardless of what is chosen. The work treats the click as an act of gender passing. It asks how quickly a face is sorted as male or female, and whether a palette of possibilities has to pass as anything at all. The faces were produced with StyleGAN latent editing for gender and age variation, with one alien face hidden in the grid, and the installation runs in TouchDesigner.",
    details: [
      "With Junyeong Im · Final project for the course taught by Jinjoon Lee, Spring 2024",
      "Faces: StyleGAN latent editing for gender and age variation (SAM) · Voices: 49 randomized voice morphs · Installation: TouchDesigner",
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
    desc: "A documentary short reflecting on what we discover or lose while walking a forest path.",
    details: [
      "Official Selection, Korean Competition (Shorts), World premiere, 15th DMZ International Documentary Film Festival (2023)",
      "Screened, 2nd Banjjak Documentary Festival (2024)",
      "Official Selection, Short Film Competition, 4th Seongbuk Cheongchun Bulpae Film Festival (2024)",
    ],
    links: [
      { label: "Watch on YouTube", url: "https://youtu.be/2NYD9IhMjkU" },
      { label: "DMZ Docs", url: "https://dmzdocs.com/kor/addon/00000002/history_film_view.asp?m_idx=102855&QueryYear=2023" },
    ],
  },
];
/* --- Publications & talks (Research) ------------------------ */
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
    link: "https://library.kaist.ac.kr/search/ctlgSearch/posesn/view.do?bibctrlno=1178931&se=t0&ty=B",
    abstract:
      "This thesis proposes Quantum Memory Space (QMS), a model that draws on the concepts of superposition and observation in quantum mechanics to represent place memory as a state in which multiple memory components latently coexist and manifest differently depending on the conditions of observation. In place, memories surface anew each time, shaped by the present context, yet existing digital media organize memory as fixed files and folder entries. Attending to this gap, the thesis explores a media form that reconnects personal archives with the experience of remembering in place. To this end, the QMS model is applied to the superposition of scenes. Scenes of the same place recorded at different times are trained together in 3D Gaussian Splatting so that their superposition becomes visible. The visualization proceeds in three forms of viewpoint-conditioned observation, emotion-based scene construction, and viewpoint-conditioned observation combined with emotion-based visual modulation. The model is realized as a practice case built on the researcher's personal records of Seoul's Gyeongui Line Forest Park, where memories have accumulated over several years. A first-person analysis follows, taking the experience of walking in the actual place as a baseline and comparing how remembering is shaped under the three media conditions of photographs, video, and QMS. QMS lets the multiple times of a place coexist in a latent state, to be encountered anew within present perception.",
  },
  {
    year: "2025",
    title: "Voice of NObody: AI Voice and the Performativity of Absence in Documentary Theatre",
    themes: ["Presence and Absence"],
    authors: "Dana Kim*, Jinkyung Her*, Jinjoon Lee†",
    venue: "TaPRA 2025 Annual Conference, University of Warwick, Coventry, UK",
    desc: "TaPRA 2025 (Theatre and Performance Research Association), University of Warwick, 27–29 Aug 2025",
    tag: "Conference Presentation",
    link: "",
    abstract: "The talk asks how documentary theatre can stage records whose subjects are absent, and proposes AI voice as a proxy without a body. Voices that sound human yet keep a trace of otherness create a familiar-strange distance, close to Brecht's alienation effect, that invites audiences to engage critically with documentary fact. The experimental piece Voice of NObody (2025) lets AI voices, rendered through a multi-speaker system, lead a performance built from the personal records of three real people, extending the proxy logic of Rimini Protokoll's Conference of the Absent (2021) into technological mediation. Presented by Dana Kim in Open Panels 2, Telling Times: Multiform Disruption and Documentary Practices.",
  },
  {
    year: "2025",
    title: "Mourning Dew: Storytelling of Nectar Ritual Painting through the Digital Moktak",
    themes: ["Presence and Absence"],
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
    images: ["assets/works/qms-moire-4.jpg", "assets/works/qms-moire-generation.jpg", "assets/works/qms-moire-nebula.jpg"],
    role: "Co-Principal Investigator with Yang-Geun Joo (Dept. of Physics, KAIST) · Advisor: Jinjoon Lee",
    // in the CV: under Research with these two lines, and under Grants by its program name
    grant: { title: "KAIST Master's & Ph.D. Adventurous Research Program", role: "Co-Principal Investigator" },
    research: { authors: "Dana Kim*, Yang-Geun Joo* (Advisor: Jinjoon Lee)", venue: "KAIST Master's & Ph.D. Adventurous Research Program, Daejeon", type: "Funded Research" },
    details: ["Co-Principal Investigators: Dana Kim and Yang-Geun Joo (MS–PhD student, Department of Physics, KAIST) · Advisor: Jinjoon Lee"],
    keywords: ["Moiré Pattern", "Quantum Art", "Memory Space", "Memory Visualization"],
    desc: "This research takes the moiré superposition found in quantum physics as a structural concept and systematizes, as a Quantum Memory Space, the process by which collective memory around a particular place and event forms through the superposition of scenes and emotions. Memory is treated not as a fixed record but as a process whose structure emerges through observation and interaction, and that structure is proposed as a visualization framework that can be tested in a metaverse environment.",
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