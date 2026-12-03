import type { Metadata } from "next";
import { Density, GrowthEvidence, GrowthHero, HomesChapter, InclusionChapter, PlanComparison } from "@/components/growth/sections";
import "./growth.css";

export const metadata: Metadata = { title: "Growth & Daily Life" };

// Growth (S5): G1 hero (private placeholder), then the two chapters (walkthrough p. 30–31) on this page,
// first as the client asked (D-048, replacing the separate pages of D-040), then 03 G2 → 07 G4 → 09/10 G5
// (docs/sections/growth.md, D-015 OQ-05).
export default function GrowthDailyLifePage() {
  return <div className="gr-page">
    <GrowthHero />
    <HomesChapter />
    <InclusionChapter />
    <Density />
    <PlanComparison />
    <GrowthEvidence />
  </div>;
}
