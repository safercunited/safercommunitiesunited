import { HomeOpening } from "@/components/home/opening";
import { HomeIssueCards } from "@/components/home/issue-cards";
import { anton } from "@/components/roads/anton";
import { HomeNimbyMaps } from "@/components/roads/sections";
import "./home.css";
import "./issues/roads-safety/roads.css";

// Home: Header → Opening → Issue cards → NIMBY map comparison → Footer. The maps stay in Roads & Safety too.
// The blueprint keeps the map group off Home (TXT:115, TXT:234); the owner chose to add it here (D-037).
export default function HomePage() {
  return <>
    <HomeOpening />
    <HomeIssueCards />
    <div className={`rd-page ${anton.variable}`}>
      <HomeNimbyMaps />
    </div>
  </>;
}
