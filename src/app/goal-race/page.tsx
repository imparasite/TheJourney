import type { Metadata } from "next";
import { GoalRace } from "@/components/GoalRace/GoalRace";
import { goalRace, profile } from "@/data/content";

export const metadata: Metadata = {
  title: `${goalRace.title} · ${profile.name}`,
  description: goalRace.subtitle,
};

export default function GoalRacePage() {
  return <GoalRace />;
}
