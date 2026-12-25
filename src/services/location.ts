import * as Location from 'expo-location';

/** Localização REAL do dispositivo via expo-location. */
export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  simulated: false;
}

export type LocationPermission = 'granted' | 'denied' | 'undetermined';

export async function getPermissionStatus(): Promise<LocationPermission> {
  const { status } = await Location.getForegroundPermissionsAsync();
  return status;
}

export async function requestPermission(): Promise<LocationPermission> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status;
}

export async function isLocationEnabled(): Promise<boolean> {
  return Location.hasServicesEnabledAsync();
}

export class LocationUnavailableError extends Error {}

/** Posição real atual. Lança LocationUnavailableError se GPS/permissão falhar. */
export async function getUserLocation(): Promise<UserLocation> {
  const enabled = await Location.hasServicesEnabledAsync();
  if (!enabled) throw new LocationUnavailableError('Serviço de localização desativado no aparelho.');
  const { status } = await Location.getForegroundPermissionsAsync();
  if (status !== 'granted') throw new LocationUnavailableError('Permissão de localização não concedida.');
  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return {
    latitude: pos.coords.latitude,
    longitude: pos.coords.longitude,
    accuracy: pos.coords.accuracy,
    simulated: false,
  };
}

/** Última posição conhecida (rápida, pode ser antiga) ou null. */
export async function getLastKnownLocation(): Promise<UserLocation | null> {
  try {
    const pos = await Location.getLastKnownPositionAsync();
    if (!pos) return null;
    return { latitude: pos.coords.latitude, longitude: pos.coords.longitude, accuracy: pos.coords.accuracy, simulated: false };
  } catch { return null; }
}

export async function reverseGeocode(loc: { latitude: number; longitude: number }): Promise<string | null> {
  try {
    const [place] = await Location.reverseGeocodeAsync(loc);
    if (!place) return null;
    return [place.district ?? place.subregion ?? place.city, place.city].filter(Boolean).join(' • ') || null;
  } catch { return null; }
}
