import { Landmark } from "../types";

interface WikipediaGeoResult {
  pageid: number;
  title: string;
  lat: number;
  lon: number;
  dist: number;
}

export async function getNearbyLandmarks(
  latitude: number,
  longitude: number
): Promise<Landmark[]> {
  const url =
    "https://en.wikipedia.org/w/api.php" +
    "?action=query" +
    "&list=geosearch" +
    `&gscoord=${latitude}%7C${longitude}` +
    "&gsradius=5000" +
    "&gslimit=20" +
    "&format=json" +
    "&origin=*";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to retrieve nearby landmarks.");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error("Wikipedia could not complete the search.");
  }

  const results: WikipediaGeoResult[] =
    data.query?.geosearch || [];

  return results.map((place) => ({
    pageId: place.pageid,
    title: place.title,
    latitude: place.lat,
    longitude: place.lon,
    distance: place.dist,
  }));
}

export async function getLandmarkDescription(
  pageId: number
): Promise<string> {
  const url =
    "https://en.wikipedia.org/w/api.php" +
    "?action=query" +
    "&prop=extracts" +
    "&exintro=1" +
    "&explaintext=1" +
    `&pageids=${pageId}` +
    "&format=json" +
    "&origin=*";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to retrieve landmark information.");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error("Unable to retrieve landmark information.");
  }

  return (
    data.query?.pages?.[pageId]?.extract ||
    "No description is available for this location."
  );
}

export function formatDistance(meters: number): string {
  const miles = meters / 1609.344;

  if (miles < 0.1) {
    return `${Math.round(meters * 3.28084)} ft`;
  }

  return `${miles.toFixed(1)} mi`;
}