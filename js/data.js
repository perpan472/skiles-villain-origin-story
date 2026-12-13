// ─────────────────────────────────────────────────────────────────────────────
// Exhibit content. ALL exhibit prose below is copied verbatim from the group's
// document ("ENGL 1101 Project 3 Skiles - Tommy, Aaron, Parnika").
// Edit text here; no other file needs to change.
//
// Fields marked  // EDITOR  are short navigation labels added for the website
// (marker titles, era names, "connects to" notes). Review/replace as you like.
// ─────────────────────────────────────────────────────────────────────────────

const FIG = (name) => ({
  src: `assets/figures/web/${name}.jpg`,
  full: `assets/figures/${name}.jpg`,
});

export const SITE = {
  title: "Skiles",
  subtitle: "Origin Story of a Campus Villain", // EDITOR
  authors: ["Tommy", "Aaron", "Parnika"],
  course: "ENGL 1101 · Project 3 · Georgia Institute of Technology",
};

export const PRECIS = [
  "The Skiles Classroom Building, across from Price Gilbert Library, is arguably the most disliked building on Georgia Tech’s campus. Students point to the infamous stinky ginkgo tree, the confusing hallways, and the dated design. However, its history runs much deeper than its mid-century modern exterior. Every villain has an origin story, and this exhibit argues that Skiles was never meant to be one: it began as an ambitious answer to a growing campus, and decades of alteration turned it into the building students love to hate.",
  "The story begins in 1956, when The Technique announced a new classroom building for the English, mathematics, and psychology departments and the School of Industrial Management (White 1–2). Compromise shaped it from the start: the cost would exceed $2 million, there was no money for an auditorium, and older buildings were demolished to clear the site (White 1–2). Even the choice of architect was contested. A. Thomas Bradbury, who had challenged the practice of hiring Tech’s own architecture faculty, won the commission over the firm of Bush-Brown, Gailey and Heffernan (Gravel et al. 4, 8; Craig). By 1957, The Technique was describing a court-type building with 68 classrooms and 117 offices (Morton 4). With landscape architect Ed Daugherty, Bradbury designed a modern building with ribbon windows, an open courtyard, a two-level connection to the library, built-in air conditioning, and some of the first restrooms on campus planned for women (Gravel et al. 1, 14–15). Even the ginkgo was part of the original plan (Gravel et al. 19).",
  "Completed in July 1959, two years late (“Classroom Building Completion” 1), the building was welcomed by a Technique editorial as a step toward “progress and modernization” (“Hill Moves Forward” 2). Although the paper had invited students to suggest a name in 1957 (Technique, 1 Feb. 1957, 6), it remained simply the “Classroom Building” until 1964, when it was dedicated to William Vernon Skiles, the beloved mathematics dean known as “Tech’s Mr. Chips” (Gravel et al. 13; “Mathematics at Georgia Tech”). Students made it their own, most memorably in 1978, when pranksters turned a clock on its east side into a Mickey Mouse clock (Gravel et al. 30). Over time, though, Skiles changed: the ground floor was filled in, classrooms became offices, and in 2010 the bridge to the library was removed for a wider Tech Walkway and the Clough Commons (Gravel et al. 19–20; Herseim). A 2023 Historic Structure Report found much of the original building intact but lacking in accessibility, life-safety compliance, and exterior upkeep (Gravel et al.).",
  "This exhibit arranges six objects chronologically: the 1956 Technique article, Bradbury’s presentation rendering, records of the 1964 dedication, the Mickey Mouse clock prank, one of the last published photographs of the Skiles bridge, and the Historic Structure Report. Read together, they move from promise to design and from identity to decline. The bridge drawn in Bradbury’s rendering reappears in the photograph of its final years, and the report measures how much of his vision remains.",
  "The exhibit is meant for Georgia Tech students, many of whom pass through Skiles every week without knowing its history. As you explore this digital exhibition, you will move through Skiles’s past, present, and future. We hope visitors arrive with the usual complaints and leave seeing the building as a product of Tech’s mid-century ambition, shaped more by circumstance than by bad design.",
  "The story of Skiles is not over. Georgia Tech has placed a renovation of the building “on the horizon” (Brim). Whether Skiles remains the campus villain may depend on what happens next.",
];

export const EPILOGUE = {
  heading: "Epilogue",
  paragraphs: [
    "The Office of Infrastructure and Operations has listed a renovation of Skiles to be ‘on the horizon’. In an internal announcement to students, the School of Literature, Media, and Communication is also expected to move out of Skiles to the ISYE Annex building by summer 2027.",
  ],
};

// Body blocks: { p: "paragraph" } or { fig: {...figure} }, in document order.
export const ARTIFACTS = [
  {
    id: 1,
    year: 1956,
    yearLabel: "1956",
    phase: "Promise", // EDITOR
    short: "The Announcement", // EDITOR
    title: "“Classroom Building Progresses; Local Architects Begin Planning.”",
    maker: "Bill White, The Technique",
    date: "17 Apr. 1956",
    contributor: "Parnika",
    citation:
      "White, Bill. “Classroom Building Progresses; Local Architects Begin Planning.” The Technique, 17 Apr. 1956.",
    primary: {
      ...FIG("fig01"),
      alt: "Front page of The Technique, 17 April 1956, announcing the new classroom building.",
      caption:
        "Fig. 1. Front page of The Technique, vol. 41, no. 49, 17 Apr. 1956, with Bill White’s article “Classroom Building Progresses; Local Architects Begin Planning,” Georgia Tech Repository.",
    },
    body: [
      { p: "This front-page Technique article is the earliest public record of the building we now call Skiles. It announced that Tom Bradbury and Associates had been chosen to design Georgia Tech’s new classroom building for the English, mathematics, and psychology departments and the School of Industrial Management (White 1–2). Atlanta newspapers reported that the building would raise the number of classrooms from 47 to 72 and “take students out of fire traps” (qtd. in Gravel et al. 12). Compromise was built in from the start: the cost would likely exceed $2 million, there was no money for an auditorium, and older buildings would be demolished to clear the site (White 1–2)." },
      { fig: {
        ...FIG("fig02"),
        alt: "Technique front page from 3 July 1959 announcing the building's completion date.",
        caption: "Fig. 2. “Classroom Building Completion Due July 25, Permits Fall Usage,” The Technique, vol. 45, no. 1, 3 July 1959, p. 1, Georgia Tech Repository.",
      } },
      { p: "The Technique followed the project for three years. In 1957 it even announced that students would be asked to recommend a name (Technique, 1 Feb. 1957, 6), yet the building opened as simply the “Classroom Building.” When it was finished in July 1959, two years after the promised fall 1957 opening, an editorial praised it as a step forward for “progress and modernization” (“Hill Moves Forward” 2). Read together, these articles show that students first greeted Skiles not as a villain but as a long-awaited improvement." },
    ],
    transition:
      "Before the first brick was laid, the building existed only on paper. The next object shows how its architect imagined it.",
    connections: [ // EDITOR
      { id: 2, note: "The design this article announced" },
      { id: 3, note: "The name students were promised in 1957" },
    ],
  },
  {
    id: 2,
    year: 1957,
    yearLabel: "ca. 1957",
    phase: "Design",
    short: "The Rendering",
    title: "Classroom Building for the Georgia Institute of Technology",
    maker: "A. Thos. Bradbury and Associates",
    date: "Presentation rendering, ca. 1957",
    contributor: "Parnika",
    citation:
      "A. Thos. Bradbury and Associates. Classroom Building for the Georgia Institute of Technology. Presentation rendering, ca. 1957.",
    primary: {
      ...FIG("fig03"),
      alt: "Architect's presentation rendering of the Classroom Building: a long modernist block around a courtyard, linked to the library.",
      caption:
        "Fig. 3. A. Thos. Bradbury and Associates, Classroom Building for the Georgia Institute of Technology, ca. 1957, presentation rendering, Georgia Tech Photograph Collection (VAC375), VA-0884, Archives and Special Collections, Georgia Institute of Technology Library.",
    },
    body: [
      { p: "This presentation rendering shows the Classroom Building as its architect wanted it seen: a long modernist block wrapped around an open courtyard and linked to Price Gilbert Library (Gravel et al. 14–15). A 1957 Technique article described it in words: a court-type building with 68 classrooms and 117 offices, whose north side would appear “supported by huge pillars” (Morton 4). An earlier concept sketch already showed this courtyard plan (Gravel et al. 9)." },
      { fig: {
        ...FIG("fig04"),
        alt: "Technique page from 1 February 1957 describing the planned classroom building.",
        caption: "Fig. 4. Jack Morton, “Multi-Million Dollar Classroom Building Construction Starting in Summer Quarter,” The Technique, vol. 42, no. 18, 1 Feb. 1957, p. 4, Georgia Tech Repository.",
      } },
      { fig: {
        ...FIG("fig05"),
        alt: "Early perspective concept sketch of the proposed classroom building.",
        caption: "Fig. 5. Perspective of Proposed Classroom Bldg., unattributed early concept sketch, possibly by Bradbury, n.d., Georgia Tech Archives; reproduced in Gravel et al., fig. 10, p. 9.",
      } },
      { p: "The design marked a turning point. Bradbury had lobbied the state against hiring Tech’s own architecture professors for campus work, and Skiles became the first modern building on campus not designed by Bush-Brown, Gailey and Heffernan (Gravel et al. 4, 12; Craig). Yet it borrows heavily from Heffernan’s Architecture Building, from its ribbon windows and concrete sunshades to its aluminum window details (Gravel et al. 11–12)." },
      { fig: {
        ...FIG("fig06"),
        alt: "Photograph of the Classroom Building's ribbon-window façade raised on slender columns.",
        caption: "Fig. 6. The Classroom Building’s ribbon-window façade raised on slender columns, n.d., photograph, Georgia Tech Photograph Collection (VAC375), VA-0892, Archives and Special Collections, Georgia Institute of Technology Library.",
      } },
      { p: "Bradbury also worked with landscape architect Ed Daugherty, whose original planting plan included the courtyard’s ginkgo tree (Gravel et al. 1, 19). The finished building opened in 1959 with air conditioning, sun-blocking louvers, and a two-level walkway into the library (“Classroom Building Completion” 1). Much of that vision, including the bridge, has since been lost (Gravel et al. 30)." },
      { fig: {
        ...FIG("fig07"),
        alt: "Edward L. Daugherty's landscape planting plan for the Classroom Building.",
        caption: "Fig. 7. Edward L. Daugherty, landscape planting plan for the Classroom Building, 1959–60, Georgia Tech Library; reproduced in Gravel et al., fig. 19, p. 15.",
      } },
      { fig: {
        ...FIG("fig08"),
        alt: "Students on the open stair and elevated walkway of the Classroom Building.",
        caption: "Fig. 8. Students on the open stair and elevated walkway of the Classroom Building, n.d., photograph, Georgia Tech Photograph Collection (VAC375), VA-0886, Archives and Special Collections, Georgia Institute of Technology Library.",
      } },
    ],
    transition: null,
    connections: [
      { id: 5, note: "The bridge drawn here, in its final years" },
      { id: 6, note: "How much of this vision remains" },
    ],
  },
  {
    id: 3,
    year: 1964,
    yearLabel: "1964",
    phase: "Identity",
    short: "The Dedication",
    title: "“Applause from a Gracious Lady.”",
    maker: "Tech Alumnus; photographs by Bill Sumits, Jr.",
    date: "Sept. 1964, pp. 16–17",
    contributor: "Aaron",
    citation:
      "“Applause from a Gracious Lady.” Tech Alumnus, Sept. 1964, pp. 16–17. Photographs by Bill Sumits, Jr.",
    primary: {
      ...FIG("fig09"),
      alt: "Tech Alumnus magazine spread documenting the 1964 dedication of the building to William Vernon Skiles.",
      caption:
        "Fig. 9. “Applause from a Gracious Lady,” Tech Alumnus, Sept. 1964, pp. 16–17, photographs by Bill Sumits, Jr., Georgia Tech Repository.",
    },
    body: [
      { p: "This magazine spread from the September 1964 issue of Tech Alumnus documents the dedication of the Classroom Building to William Vernon Skiles. Although the building had been completed in 1959, it remained unnamed for nearly five years before officially becoming the William Vernon Skiles Classroom Building on June 4, 1964 (Gravel et al. 13)." },
      { p: "Skiles was a distinguished mathematics professor and dean who served Georgia Tech for forty years before retiring in 1945 (Gravel et al. 4 - 5). The dedication ceremony was attended by his widow and son, Dr. William Vernon Skiles Jr., who spoke in response to the recognition of his father. Dr. James E. Boyd, a former teacher and administrator at Georgia Tech who had been recruited by Dean Skiles thirty years earlier, also delivered a speech remembering his contributions (“Applause” 16 - 17)." },
      { fig: {
        ...FIG("fig10"),
        alt: "Mrs. Skiles applauding the speakers during the 1964 dedication ceremony.",
        caption: "Fig. 10. Mrs. Skiles applauding the speakers during the dedication ceremony, photograph by Bill Sumits, Jr., “Applause from a Gracious Lady,” Tech Alumnus, Sept. 1964, p. 17, Georgia Tech Repository.",
      } },
      { p: "The photographs capture the personal significance of the ceremony, particularly for those who had known the dean. The 2023 Historic Structure Report also identifies the years between the building’s construction and dedication, 1959–1964, as its period of significance (Gravel et al. 32). For students who pass through Skiles today, the dedication offers some historical context behind a name that has become familiar in their everyday campus life." },
    ],
    transition:
      "The dedication established the building’s official identity in 1964. Fourteen years later, two Georgia Tech students would give Skiles another distinctive feature of its own.",
    connections: [
      { id: 4, note: "Students give the building a second identity" },
      { id: 6, note: "The report’s 1959–1964 period of significance" },
    ],
  },
  {
    id: 4,
    year: 1978,
    yearLabel: "1978 / 1985",
    phase: "Identity",
    short: "The Mickey Mouse Clock",
    title: "“Mickey Returns.”",
    maker: "The Technique",
    date: "17 May 1985, p. 1",
    contributor: "Aaron",
    citation: "“Mickey Returns.” The Technique, 17 May 1985, p. 1.",
    primary: {
      ...FIG("fig11"),
      alt: "Mickey Mouse clock on the eastern brick wall of the Skiles Classroom Building.",
      caption:
        "Fig. 11. Mickey Mouse clock on the eastern wall of the Skiles Classroom Building, photograph, “Homecoming Self-Guided Tech History Tour,” Georgia Tech Alumni Association.",
    },
    body: [
      { p: "In November 1978, Georgia Tech students Henry Claxton and Lindsey Smith installed a Mickey Mouse clock on the eastern wall of the Skiles Building. The prank drew inspiration from a similar incident at Auburn University’s Samford Hall. The original clock featured the name “Smaxton Incorporated,” a name associated with the two students behind the prank. Claxton and Smith initially expected their creation to remain only briefly, yet the clock stayed on the building for several years (Freund; “Homecoming”)." },
      { fig: {
        ...FIG("fig12"),
        alt: "Technique front page from 17 May 1985 with the article 'Mickey Returns.'",
        caption: "Fig. 12. “Mickey Returns,” The Technique, 17 May 1985, p. 1, Georgia Tech Repository.",
      } },
      { p: "The clock eventually developed mechanical problems. According to a 1985 Technique article, maintenance workers removed the Mickey Mouse figure in the summer of 1983 because the clock’s motor could not handle the additional load. The figure returned in May 1985, although concerns about the clock’s mechanical condition remained (“Mickey Returns” 1)." },
      { p: "A later account published by the Georgia Tech Alumni Association explains that objections from the campus community led to the creation of a replacement when the clock faced permanent removal (Freund). Today, discovering the location of the Mickey Mouse clock continues to be a tradition for new Georgia Tech students (“Homecoming”)." },
      { p: "The clock is also documented in the Historic Structure Report among the features contributing to the building’s historical character (Gravel et al. 30). Its inclusion reflects how an unexpected student prank became part of the history of Skiles. Alongside the formal dedication of the building in 1964, the clock illustrates the role students played in shaping its identity." },
    ],
    transition:
      "While the Mickey Mouse clock became a lasting addition to Skiles, several features of Bradbury’s original design would eventually disappear. Among them was the pedestrian bridge connecting Skiles to Price Gilbert Library.",
    connections: [
      { id: 3, note: "The official identity, fourteen years earlier" },
      { id: 6, note: "Listed among the building’s character features" },
    ],
  },
  {
    id: 5,
    year: 2009,
    yearLabel: "2009",
    phase: "Decline",
    short: "Bridge Removal",
    title: "“Skiles Walkway under construction.”",
    maker: "Ben Keyserling, Technique",
    date: "27 Mar. 2009, p. 3",
    contributor: "Tommy",
    citation:
      "Keyserling, Ben. “Skiles Walkway under Construction.” Technique, 27 Mar. 2009, p. 3. Georgia Tech Repository, repository.gatech.edu/atmire-ds/63dc6c18-7a90-4e43-b2a3-767dce5dd47f/page/3.",
    primary: {
      ...FIG("a5-bridge"),
      alt: "2009 photograph of Skiles Walkway construction, with the pedestrian bridge between Price Gilbert Library and Skiles visible behind trees.",
      caption:
        "Fig. 13. Ben Keyserling, “Skiles Walkway under Construction,” Technique, 27 Mar. 2009, p. 3, Georgia Tech Repository.",
    },
    body: [
      { p: "This is one of the last published pictures of the pedestrian bridge seen in the center background behind the trees crossing between the Price Gilbert Library (left) and the Skiles Classroom Building (right). It was removed in 2010 as part of the new Tech Walkway and Clough Undergraduate Learning Commons construction project, which sought to triple the width of the walkway to increase traffic and safety. The only remnant of the bridge today is the elevated pathway from Skiles’ second floor to Cherry Street’s level. During Skiles Walkway’s closure, a parallel alternative path was constructed between Skiles on the other side and the Weber Building." },
    ],
    transition: "The building has evolved through the changing needs and conditions of campus.",
    connections: [
      { id: 2, note: "The bridge as Bradbury drew it" },
      { id: 6, note: "What the building looks like after" },
    ],
  },
  {
    id: 6,
    year: 2023,
    yearLabel: "2023",
    phase: "Decline",
    short: "Historic Structure Report",
    title: "Skiles Building – Historic Structure Report",
    maker: "Lord Aeck Sargent",
    date: "Aug. 2023",
    contributor: "Tommy",
    citation:
      "Lord Aeck Sargent. Skiles Building – Historic Structure Report. Aug. 2023. Facilities Department Records, UA316, Georgia Tech Repository, hdl.handle.net/1853/72835.",
    primary: {
      ...FIG("a6-hsr"),
      alt: "Page 48 of the Skiles Historic Structure Report: a color photograph of the courtyard's western porches above a list of exterior recommendations.",
      caption:
        "Fig. 14. Lord Aeck Sargent, Skiles Building – Historic Structure Report, Aug. 2023, p. 48, with the report’s fig. 57 (the courtyard’s western porches) and its exterior recommendations, Georgia Tech Repository, hdl.handle.net/1853/72835.",
    },
    body: [
      { p: "This report was completed by the architectural firm Lord Aeck Sargent in 2022 to examine the building’s history and state for future treatment and improvement plans. Broken into 3 parts, the first provided background and historical information, the second illustrated the complex’s condition and the last gave recommendations and advisories for improvement. The report advises extensive aesthetical improvements including new plants, pavement and the reconditioning of exterior bricks, tiles and aluminium windows. The report points out well-conditioned facilities including hallways, classrooms, bathrooms and utility systems, although points out lacking ADA compliance, unmet Life Safety Codes for guardrails and slippery wet floors due to unpolished terrazzo." },
    ],
    transition: "As we look into the future, what changes will we see with Skiles?",
    connections: [
      { id: 2, note: "The original vision it measures" },
      { id: 4, note: "The clock it lists as a character feature" },
    ],
  },
];

// Background imagery by era. `from` is inclusive; an era lasts until the next one.
// kind: "archive" = figure from the document, "earth" = Google Earth capture.
// Google Earth frames live in assets/earth/: top-down historical imagery, aligned so Skiles stays in place.
export const ERAS = [
  { from: 1950, kind: "archive", name: "Before Skiles", img: "assets/figures/web/fig01.jpg", credit: "The Technique, 17 Apr. 1956, Georgia Tech Repository" },
  { from: 1957, kind: "archive", name: "On paper", img: "assets/figures/web/fig03.jpg", credit: "A. Thos. Bradbury and Associates, ca. 1957, Georgia Tech Archives (VA-0884)" },
  { from: 1959, kind: "archive", name: "The Classroom Building", img: "assets/figures/web/fig08.jpg", credit: "Georgia Tech Photograph Collection (VA-0886), Georgia Tech Archives" },
  { from: 1964, kind: "archive", name: "William Vernon Skiles Classroom Building", img: "assets/figures/web/fig10.jpg", credit: "Bill Sumits, Jr., Tech Alumnus, Sept. 1964, Georgia Tech Repository" },
  { from: 1978, kind: "archive", name: "Mickey arrives", img: "assets/figures/web/fig11.jpg", credit: "Georgia Tech Alumni Association" },
  { from: 1993, kind: "earth", name: "From above", img: "assets/earth/ge-1993.jpg", credit: "Google Earth, imagery dated 27 Jan. 1993" },
  { from: 2002, kind: "earth", name: "From above", img: "assets/earth/ge-2002.jpg", credit: "Google Earth, imagery dated 30 Apr. 2002" },
  { from: 2008, kind: "earth", name: "Last years of the bridge", img: "assets/earth/ge-2008.jpg", credit: "Google Earth, imagery dated 30 Apr. 2008" },
  { from: 2009, kind: "archive", name: "Last years of the bridge", img: "assets/figures/web/a5-bridge.jpg", credit: "Ben Keyserling, Technique, 27 Mar. 2009, Georgia Tech Repository" },
  { from: 2011, kind: "earth", name: "After the bridge", img: "assets/earth/ge-2011.jpg", credit: "Google Earth, imagery dated 17 Oct. 2011" },
  { from: 2018, kind: "earth", name: "From above", img: "assets/earth/ge-2018.jpg", credit: "Google Earth, imagery dated 17 Nov. 2018" },
  { from: 2023, kind: "earth", name: "Under review", img: "assets/earth/ge-2024.jpg", credit: "Google Earth, imagery dated 21 Feb. 2024" },
  { from: 2027, kind: "earth", name: "On the horizon", img: "assets/earth/ge-2024.jpg", credit: "Google Earth, imagery dated 21 Feb. 2024" },
];

// Minor ticks on the timeline (no pop-up).
export const TICKS = [
  { year: 1959, label: "Completed" },
  { year: 1985, label: "Mickey returns" },
  { year: 2010, label: "Bridge removed" },
  { year: 2027, label: "Epilogue", epilogue: true },
];

export const TIMELINE = { start: 1950, end: 2030 };

export const WORKS_CITED = [
  "A. Thos. Bradbury and Associates. Classroom Building for the Georgia Institute of Technology. Ca. 1957. Presentation rendering. Georgia Tech Photograph Collection, VAC375, VA-0884, Archives and Special Collections, Georgia Institute of Technology Library, Atlanta.",
  "“Applause from a Gracious Lady.” Tech Alumnus, photographs by Bill Sumits, Jr., Sept. 1964, pp. 16–17. Georgia Tech Repository, repository.gatech.edu/atmire-ds/8e20a773-913f-4788-b982-a5992958279d/page/19.",
  "Brim, Catherine. “Transforming Campus: Latest Construction Milestones.” Georgia Tech, 18 Sep. 2026. facilities.gatech.edu/2026-09/transforming-campus-latest-construction-milestones. Accessed 27 Nov. 2026.",
  "“Classroom Building Completion Due July 25, Permits Fall Usage.” The Technique, vol. 45, no. 1, 3 July 1959, p. 1. Georgia Tech Repository.",
  "Craig, Robert M. “A. Thomas Bradbury (1902–1992).” New Georgia Encyclopedia, 29 June 2018, www.georgiaencyclopedia.org/articles/arts-culture/a-thomas-bradbury-1902-1992/. Accessed 27 Nov. 2026.",
  "Freund, Kelley. “The T-Files.” Georgia Tech Alumni Association, 2024, www.gtalumni.org/news/2024/the-t-files.html.",
  "Gravel, Karen, et al. Skiles Building – Historic Structure Report. Lord Aeck Sargent, Aug. 2023. Facilities Department Records, UA316, Georgia Tech Repository, hdl.handle.net/1853/72835.",
  "Herseim, Jennifer. “Ghost Buildings of Georgia Tech.” Georgia Tech Alumni Association, 2022, www.gtalumni.org/news/2022/ghost-buildings.html. Accessed 27 Nov. 2026.",
  "“Hill Moves Forward.” The Technique, vol. 45, no. 1, 3 July 1959, p. 2. Georgia Tech Repository.",
  "“Homecoming Self-Guided Tech History Tour.” Georgia Tech Alumni Association, www.gtalumni.org/homecoming-weekend/homecoming-self-guided-artifacts-tour.html. Accessed 28 Nov. 2026.",
  "Keyserling, Ben. “Skiles Walkway under Construction.” Technique, 27 Mar. 2009, p. 3. Georgia Tech Repository, repository.gatech.edu/atmire-ds/63dc6c18-7a90-4e43-b2a3-767dce5dd47f/page/3.",
  "“Mathematics at Georgia Tech: The First Hundred Years, 1888–1987.” Georgia Tech School of Mathematics, math.gatech.edu/sites/default/files/documents/georgiatech-school-of-math-history_1.pdf. Accessed 27 Nov. 2026.",
  "“Mickey Returns.” The Technique, 17 May 1985, p. 1. Georgia Tech Repository, repository.gatech.edu/bitstreams/dfc788e6-da5c-4361-ba66-fdeddc998be4/download.",
  "Morton, Jack. “Multi-Million Dollar Classroom Building Construction Starting in Summer Quarter.” The Technique, vol. 42, no. 18, 1 Feb. 1957, p. 4. Georgia Tech Repository.",
  "Photograph of students on the open stair and elevated walkway of the Classroom Building. N.d. Georgia Tech Photograph Collection, VAC375, VA-0886, Archives and Special Collections, Georgia Institute of Technology Library, Atlanta.",
  "Photograph of the Classroom Building’s ribbon-window façade. N.d. Georgia Tech Photograph Collection, VAC375, VA-0892, Archives and Special Collections, Georgia Institute of Technology Library, Atlanta.",
  "The Technique. Vol. 42, no. 18, 1 Feb. 1957. Georgia Tech Repository.",
  "White, Bill. “Classroom Building Progresses; Local Architects Begin Planning.” The Technique, vol. 41, no. 49, 17 Apr. 1956, pp. 1+. Georgia Tech Repository, repository.gatech.edu/server/api/core/bitstreams/080b20bb-6058-448e-b7b9-50857a1e30c6/content. Accessed 27 Nov. 2026.",
];
