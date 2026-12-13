import * as Location from "expo-location";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export async function getCurrentLocation(): Promise<Coordinates> {
  const { status } =
    await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    throw new Error("Location permission was not granted.");
  }

  const enabled = await Location.hasServicesEnabledAsync();

  if (!enabled) {
    throw new Error("Please enable location services.");
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}

export async function getLocationName(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    if (addresses.length === 0) {
      return "Current Location";
    }

    const address = addresses[0];

    return (
      [address.city || address.subregion, address.region]
        .filter(Boolean)
        .join(", ") || "Current Location"
    );
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    return "Current Location";
  }
}