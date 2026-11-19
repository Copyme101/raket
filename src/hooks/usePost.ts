import { useState } from "react";
import * as Location from "expo-location";
import { jobsApi, workerPostsApi } from "../api";
import { ScheduleEntry } from "../types";

export type PostRole = "job" | "workerPost";

export function usePost() {
  const [role, setRole] = useState<PostRole>("job");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [pay, setPay] = useState("");
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);
  const [coordinates, setCoordinates] = useState<{
    latitude: number | null;
    longitude: number | null;
  }>({
    latitude: null,
    longitude: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    setSkills((prev) => [...prev, trimmed]);
  };

  const removeSkill = (skill: string) =>
    setSkills((prev) => prev.filter((s) => s !== skill));

  const addScheduleEntry = (entry: ScheduleEntry) =>
    setSchedule((prev) => [...prev, entry]);
  const removeScheduleEntry = (index: number) =>
    setSchedule((prev) => prev.filter((_, i) => i !== index));

  const useCurrentLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") throw new Error("Location permission denied.");
    const loc = await Location.getCurrentPositionAsync({});
    setCoordinates({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      const draft = {
        description,
        skills,
        location,
        schedule,
        pay: Number(pay) || 0,
        coordinates,
      };
      if (role === "job") {
        return await jobsApi.create(draft);
      }
      return await workerPostsApi.create(draft);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    role,
    setRole,
    description,
    setDescription,
    skills,
    addSkill,
    removeSkill,
    location,
    setLocation,
    pay,
    setPay,
    schedule,
    addScheduleEntry,
    removeScheduleEntry,
    useCurrentLocation,
    submitting,
    submit,
  };
}
