/**
 * Editorial photography for each infusion on the drip menu.
 * Keys match INFUSION_TYPES slugs.
 */
import alphaLipoicAcid from "@/assets/drips/alpha-lipoic-acid.jpg.asset.json";
import athleticRecovery from "@/assets/drips/athletic-recovery.jpg.asset.json";
import b12Energy from "@/assets/drips/b12-energy.jpg.asset.json";
import glow from "@/assets/drips/glow.jpg.asset.json";
import glutathionePush from "@/assets/drips/glutathione-push.jpg.asset.json";
import highDoseVitaminC from "@/assets/drips/high-dose-vitamin-c.jpg.asset.json";
import immunity from "@/assets/drips/immunity.jpg.asset.json";
import ironInfusion from "@/assets/drips/iron-infusion.jpg.asset.json";
import lipoMic from "@/assets/drips/lipo-mic.jpg.asset.json";
import magnesiumCalm from "@/assets/drips/magnesium-calm.jpg.asset.json";
import migraineRelief from "@/assets/drips/migraine-relief.jpg.asset.json";
import morningAfter from "@/assets/drips/morning-after.jpg.asset.json";
import myersCocktail from "@/assets/drips/myers-cocktail.jpg.asset.json";
import nadPlus from "@/assets/drips/nad-plus.jpg.asset.json";
import pureHydration from "@/assets/drips/pure-hydration.jpg.asset.json";
import travelReset from "@/assets/drips/travel-reset.jpg.asset.json";

export const DRIP_PHOTOS: Record<string, string> = {
  "alpha-lipoic-acid": alphaLipoicAcid.url,
  "athletic-recovery": athleticRecovery.url,
  "b12-energy": b12Energy.url,
  glow: glow.url,
  "glutathione-push": glutathionePush.url,
  "high-dose-vitamin-c": highDoseVitaminC.url,
  immunity: immunity.url,
  "iron-infusion": ironInfusion.url,
  "lipo-mic": lipoMic.url,
  "magnesium-calm": magnesiumCalm.url,
  "migraine-relief": migraineRelief.url,
  "morning-after": morningAfter.url,
  "myers-cocktail": myersCocktail.url,
  "nad-plus": nadPlus.url,
  "pure-hydration": pureHydration.url,
  "travel-reset": travelReset.url,
};

export function dripPhoto(slug: string): string | undefined {
  return DRIP_PHOTOS[slug];
}
