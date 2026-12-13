// Map tab: one aerial frame for each year that has imagery of Skiles.
// All frames are aligned so Skiles sits in the same spot. Years with no imagery
// show the closest EARLIER frame, so the map never shows a building before it existed.
//
// EDITOR: check the credit wording (source) before submitting, and add Google Earth,
// the Atlanta Atlas and Fulton County GIS to Works Cited.

export const MAP = {
  start: 1950,
  end: 2026,
  completed: 1959, // before this, the outline is labeled "Future site of Skiles"
  // Skiles's footprint in every frame, as fractions of the 1600x900 image.
  outline: { left: 0.415, top: 0.392, width: 0.183, height: 0.226 },
};

export const FRAMES = [
  { year: 1949, src: "assets/map/1949.webp", date: "1949", source: "“1949 Aerial Survey of Atlanta,” The Atlanta Atlas (Joel Silverman)" },
  { year: 1955, src: "assets/map/1955.webp", date: "1955", source: "USDA aerial photographs, 1955; mosaic from Georgia State University Library’s The Sprawling of Atlanta, via The Atlanta Atlas (Joel Silverman)" },
  { year: 1968, src: "assets/map/1968.webp", date: "1968", source: "USGS aerial photographs, 1968; mosaic from Georgia State University Library’s The Sprawling of Atlanta, via The Atlanta Atlas (Joel Silverman)" },
  { year: 1972, src: "assets/map/1972.webp", date: "1972", source: "USDA aerial photographs, 1972; mosaic from Georgia State University Library’s The Sprawling of Atlanta, via The Atlanta Atlas (Joel Silverman)" },
  { year: 1981, src: "assets/map/1981.webp", date: "1981", source: "USDA aerial photographs, 1981; mosaic from Georgia State University Library’s The Sprawling of Atlanta, via The Atlanta Atlas (Joel Silverman)" },
  { year: 1993, src: "assets/map/1993.webp", date: "27 Jan. 1993", source: "Google Earth" },
  { year: 1999, src: "assets/map/1999.webp", date: "8 Feb. 1999", source: "Google Earth" },
  { year: 2000, src: "assets/map/2000.webp", date: "2000", source: "Fulton County GIS, 2000 aerial imagery" },
  { year: 2002, src: "assets/map/2002.webp", date: "30 Apr. 2002", source: "Google Earth" },
  { year: 2003, src: "assets/map/2003.webp", date: "18 Feb. 2003", source: "Google Earth" },
  { year: 2005, src: "assets/map/2005.webp", date: "11 Apr. 2005", source: "Google Earth" },
  { year: 2006, src: "assets/map/2006.webp", date: "2006", source: "Fulton County GIS, 2006 aerial imagery" },
  { year: 2007, src: "assets/map/2007.webp", date: "30 June 2007", source: "Google Earth" },
  { year: 2008, src: "assets/map/2008.webp", date: "30 Apr. 2008", source: "Google Earth" },
  { year: 2009, src: "assets/map/2009.webp", date: "30 Sept. 2009", source: "Google Earth" },
  { year: 2010, src: "assets/map/2010.webp", date: "9 Apr. 2010", source: "Google Earth" },
  { year: 2011, src: "assets/map/2011.webp", date: "17 Oct. 2011", source: "Google Earth" },
  { year: 2012, src: "assets/map/2012.webp", date: "1 Nov. 2012", source: "Google Earth" },
  { year: 2013, src: "assets/map/2013.webp", date: "9 Feb. 2013", source: "Google Earth" },
  { year: 2014, src: "assets/map/2014.webp", date: "6 May 2014", source: "Google Earth" },
  { year: 2015, src: "assets/map/2015.webp", date: "25 Aug. 2015", source: "Google Earth" },
  { year: 2016, src: "assets/map/2016.webp", date: "8 May 2016", source: "Google Earth" },
  { year: 2017, src: "assets/map/2017.webp", date: "1 Apr. 2017", source: "Google Earth" },
  { year: 2018, src: "assets/map/2018.webp", date: "17 Nov. 2018", source: "Google Earth" },
  { year: 2019, src: "assets/map/2019.webp", date: "3 Nov. 2019", source: "Google Earth" },
  { year: 2020, src: "assets/map/2020.webp", date: "2 Apr. 2020", source: "Google Earth" },
  { year: 2021, src: "assets/map/2021.webp", date: "23 Oct. 2021", source: "Google Earth" },
  { year: 2022, src: "assets/map/2022.webp", date: "22 Sept. 2022", source: "Google Earth" },
  { year: 2023, src: "assets/map/2023.webp", date: "23 Apr. 2023", source: "Google Earth" },
  { year: 2024, src: "assets/map/2024.webp", date: "21 Feb. 2024", source: "Google Earth" },
  { year: 2025, src: "assets/map/2025.webp", date: "10 Oct. 2025", source: "Google Earth" },
  { year: 2026, src: "assets/map/2026.webp", date: "17 Feb. 2026", source: "Google Earth" },
];
