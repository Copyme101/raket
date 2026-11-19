import { useCallback, useEffect, useState } from "react";
import * as Location from "expo-location";
import { reviewsApi, usersApi } from "../api";
import { Availability, User } from "../types";
import { useAuthContext } from "../context/AuthContext";

export function useProfile() {
  const { user, refresh: refreshAuth } = useAuthContext();
  const [reviews, setReviews] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadExtras = useCallback(async (u: User) => {
    try {
      const [rev, act] = await Promise.all([reviewsApi.forUser(u._id), usersApi.getActivity(u._id)]);
      setReviews(rev);
      setActivities(act);
    } catch (err) {
      console.log("Profile extras error:", err);
    }
  }, []);

  useEffect(() => {
    if (user) loadExtras(user);
  }, [user, loadExtras]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await refreshAuth();
    setRefreshing(false);
  }, [refreshAuth]);

  const saveSkills = useCallback(
    async (skills: string[]) => {
      await usersApi.updateSkills(skills);
      await refreshAuth();
    },
    [refreshAuth],
  );

  const saveLocation = useCallback(
    async (location: string) => {
      await usersApi.updateLocation(location);
      await refreshAuth();
    },
    [refreshAuth],
  );

  const saveAvailability = useCallback(
    async (availability: Availability) => {
      await usersApi.updateAvailability(availability);
      await refreshAuth();
    },
    [refreshAuth],
  );

  const useCurrentLocationCoordinates = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") throw new Error("Location permission denied.");
    const loc = await Location.getCurrentPositionAsync({});
    await usersApi.updateCoordinates(loc.coords.latitude, loc.coords.longitude);
  }, []);

  return {
    user,
    reviews,
    activities,
    refreshing,
    refresh,
    saveSkills,
    saveLocation,
    saveAvailability,
    useCurrentLocationCoordinates,
  };
}
