/**
 * What each state page knows that no other page knows.
 *
 * Forty-nine pages built from one template, differing only in a name, are
 * doorway pages — Google's own term for them, and the penalty lands on the
 * whole domain rather than on the pages. What keeps these legitimate is that
 * each one carries facts true only of that state: the newspaper that covers
 * it, the cities its readers live in, the abbreviation that ends up in the
 * article's own URL.
 *
 * Cities are the largest in each state by population, which is a public fact
 * and checkable. Nothing here is invented, because a page that invents a
 * detail about a place is worse than no page at all.
 */
export interface StateInfo {
  /** Postal abbreviation; also the suffix on every article URL we publish. */
  abbr: string;
  /** Largest cities, most populous first. */
  cities: string[];
}

export const STATES: Record<string, StateInfo> = {
  Alabama: { abbr: "AL", cities: ["Huntsville", "Birmingham", "Montgomery", "Mobile"] },
  Alaska: { abbr: "AK", cities: ["Anchorage", "Fairbanks", "Juneau"] },
  Arizona: { abbr: "AZ", cities: ["Phoenix", "Tucson", "Mesa", "Chandler"] },
  Arkansas: { abbr: "AR", cities: ["Little Rock", "Fayetteville", "Fort Smith", "Springdale"] },
  California: { abbr: "CA", cities: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Fresno"] },
  Colorado: { abbr: "CO", cities: ["Denver", "Colorado Springs", "Aurora", "Fort Collins"] },
  Connecticut: { abbr: "CT", cities: ["Bridgeport", "New Haven", "Stamford", "Hartford"] },
  Delaware: { abbr: "DE", cities: ["Wilmington", "Dover", "Newark"] },
  Florida: { abbr: "FL", cities: ["Jacksonville", "Miami", "Tampa", "Orlando", "St. Petersburg"] },
  Georgia: { abbr: "GA", cities: ["Atlanta", "Augusta", "Columbus", "Savannah"] },
  Hawaii: { abbr: "HI", cities: ["Honolulu", "Pearl City", "Hilo", "Kailua"] },
  Idaho: { abbr: "ID", cities: ["Boise", "Meridian", "Nampa", "Idaho Falls"] },
  Illinois: { abbr: "IL", cities: ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford"] },
  Indiana: { abbr: "IN", cities: ["Indianapolis", "Fort Wayne", "Evansville", "South Bend"] },
  Iowa: { abbr: "IA", cities: ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City"] },
  Kansas: { abbr: "KS", cities: ["Wichita", "Overland Park", "Kansas City", "Topeka"] },
  Kentucky: { abbr: "KY", cities: ["Louisville", "Lexington", "Bowling Green", "Owensboro"] },
  Louisiana: { abbr: "LA", cities: ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette"] },
  Maine: { abbr: "ME", cities: ["Portland", "Lewiston", "Bangor", "Auburn"] },
  Maryland: { abbr: "MD", cities: ["Baltimore", "Columbia", "Germantown", "Silver Spring"] },
  Massachusetts: { abbr: "MA", cities: ["Boston", "Worcester", "Springfield", "Cambridge"] },
  Michigan: { abbr: "MI", cities: ["Detroit", "Grand Rapids", "Warren", "Sterling Heights"] },
  Minnesota: { abbr: "MN", cities: ["Minneapolis", "Saint Paul", "Rochester", "Duluth"] },
  Mississippi: { abbr: "MS", cities: ["Jackson", "Gulfport", "Southaven", "Hattiesburg"] },
  Missouri: { abbr: "MO", cities: ["Kansas City", "St. Louis", "Springfield", "Columbia"] },
  Montana: { abbr: "MT", cities: ["Billings", "Missoula", "Great Falls", "Bozeman"] },
  Nebraska: { abbr: "NE", cities: ["Omaha", "Lincoln", "Bellevue", "Grand Island"] },
  Nevada: { abbr: "NV", cities: ["Las Vegas", "Henderson", "Reno", "North Las Vegas"] },
  "New Hampshire": { abbr: "NH", cities: ["Manchester", "Nashua", "Concord", "Dover"] },
  "New Jersey": { abbr: "NJ", cities: ["Newark", "Jersey City", "Paterson", "Elizabeth"] },
  "New Mexico": { abbr: "NM", cities: ["Albuquerque", "Las Cruces", "Rio Rancho", "Santa Fe"] },
  "New York": { abbr: "NY", cities: ["New York City", "Buffalo", "Rochester", "Yonkers", "Syracuse"] },
  "North Carolina": { abbr: "NC", cities: ["Charlotte", "Raleigh", "Greensboro", "Durham"] },
  "North Dakota": { abbr: "ND", cities: ["Fargo", "Bismarck", "Grand Forks", "Minot"] },
  Ohio: { abbr: "OH", cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo"] },
  Oklahoma: { abbr: "OK", cities: ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow"] },
  Oregon: { abbr: "OR", cities: ["Portland", "Salem", "Eugene", "Gresham"] },
  Pennsylvania: { abbr: "PA", cities: ["Philadelphia", "Pittsburgh", "Allentown", "Erie"] },
  "Rhode Island": { abbr: "RI", cities: ["Providence", "Warwick", "Cranston", "Pawtucket"] },
  "South Carolina": { abbr: "SC", cities: ["Charleston", "Columbia", "North Charleston", "Greenville"] },
  Tennessee: { abbr: "TN", cities: ["Nashville", "Memphis", "Knoxville", "Chattanooga"] },
  Texas: { abbr: "TX", cities: ["Houston", "San Antonio", "Dallas", "Austin", "Fort Worth"] },
  Utah: { abbr: "UT", cities: ["Salt Lake City", "West Valley City", "Provo", "West Jordan"] },
  Vermont: { abbr: "VT", cities: ["Burlington", "Essex", "South Burlington", "Rutland"] },
  Virginia: { abbr: "VA", cities: ["Virginia Beach", "Chesapeake", "Norfolk", "Richmond"] },
  Washington: { abbr: "WA", cities: ["Seattle", "Spokane", "Tacoma", "Vancouver"] },
  "West Virginia": { abbr: "WV", cities: ["Charleston", "Huntington", "Morgantown", "Parkersburg"] },
  Wisconsin: { abbr: "WI", cities: ["Milwaukee", "Madison", "Green Bay", "Kenosha"] },
  Wyoming: { abbr: "WY", cities: ["Cheyenne", "Casper", "Laramie", "Gillette"] },
};

export function stateSlug(state: string): string {
  return state.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function stateFromSlug(slug: string): string | null {
  return Object.keys(STATES).find((s) => stateSlug(s) === slug) || null;
}
