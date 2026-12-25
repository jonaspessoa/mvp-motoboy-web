import { useCallback, useEffect, useState } from 'react';
import { getLastKnownLocation, getUserLocation, type UserLocation } from '../services/location';

export type LocationState =
  | { status: 'loading'; location: UserLocation | null }
  | { status: 'ready'; location: UserLocation }
  | { status: 'unavailable'; location: null; message: string };

/** Posição real do usuário; nunca inventa localização. */
export function useUserLocation() {
  const [state, setState] = useState<LocationState>({ status: 'loading', location: null });
  const refresh = useCallback(async () => {
    const last = await getLastKnownLocation();
    if (last) setState({ status: 'ready', location: last });
    try {
      const loc = await getUserLocation();
      setState({ status: 'ready', location: loc });
    } catch (e) {
      if (!last) {
        setState({ status: 'unavailable', location: null, message: e instanceof Error ? e.message : 'Localização indisponível.' });
      }
    }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  return { ...state, refresh };
}
