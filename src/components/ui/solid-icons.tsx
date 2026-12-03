import type { ComponentType } from "react";
import {
  Ambulance, Bank, Bicycle, BookOpen, Buildings, Car, ChartLineDown, ClipboardText, CloudRain, Drop,
  FacebookLogo, FileText, Gauge, GearSix, GridFour, House, HouseLine, Leaf, Lightbulb, ListChecks, MapPin,
  MapTrifold, MinusCircle, PersonSimpleWalk, Pipe, Prohibit, ArrowsClockwise, RoadHorizon, Shield, Storefront,
  TrafficSign, Tree, UsersThree, Warning, Waves,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

// D-039: solid icons matching the walkthrough (Phosphor, MIT). They take the same props as the
// lucide-react icons used elsewhere, so the two sets can share one icon map; strokeWidth is ignored.
export type IconProps = { strokeWidth?: number | string; className?: string; "aria-hidden"?: boolean | "true" | "false"; "aria-label"?: string };
export type AnyIcon = ComponentType<IconProps>;

function solid(Ph: Icon, weight: "fill" | "bold" = "fill"): AnyIcon {
  function SolidIcon({ strokeWidth, ...props }: IconProps) {
    void strokeWidth;
    return <Ph weight={weight} {...props} />;
  }
  SolidIcon.displayName = `Solid${Ph.displayName ?? "Icon"}`;
  return SolidIcon;
}

export const SolidAmbulance = solid(Ambulance);
export const SolidBank = solid(Bank);
export const SolidBicycle = solid(Bicycle);
export const SolidBookOpen = solid(BookOpen);
export const SolidBuildings = solid(Buildings);
export const SolidCar = solid(Car);
export const SolidChartDown = solid(ChartLineDown, "bold");
export const SolidClipboard = solid(ClipboardText);
export const SolidCloudRain = solid(CloudRain);
export const SolidDrop = solid(Drop);
export const SolidFacebook = solid(FacebookLogo);
export const SolidFile = solid(FileText);
export const SolidGauge = solid(Gauge);
export const SolidGear = solid(GearSix);
export const SolidGrid = solid(GridFour);
export const SolidHouse = solid(House);
export const SolidHouseLine = solid(HouseLine);
export const SolidLeaf = solid(Leaf);
export const SolidLightbulb = solid(Lightbulb);
export const SolidListChecks = solid(ListChecks, "bold");
export const SolidMap = solid(MapTrifold);
export const SolidMapPin = solid(MapPin);
export const SolidMinusCircle = solid(MinusCircle, "bold");
export const SolidPipe = solid(Pipe);
export const SolidProhibit = solid(Prohibit, "bold");
export const SolidRefresh = solid(ArrowsClockwise, "bold");
export const SolidRoad = solid(RoadHorizon);
export const SolidShield = solid(Shield);
export const SolidStore = solid(Storefront);
export const SolidTrafficSign = solid(TrafficSign);
export const SolidTree = solid(Tree);
export const SolidUsers = solid(UsersThree);
export const SolidWalk = solid(PersonSimpleWalk);
export const SolidWarning = solid(Warning);
export const SolidWaves = solid(Waves, "bold");
