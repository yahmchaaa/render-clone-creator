/**
 * Real product photography pulled from the Olympia / Wesley pharmacy info
 * sheets, cut out onto transparency so the vials sit on the dark theme.
 * Keys match IV_INGREDIENTS / IV_KITS slugs.
 */
import alleviate from "@/assets/vials/alleviate.png.asset.json";
import ascorbicAcid from "@/assets/vials/ascorbic-acid.png.asset.json";
import brainstorm from "@/assets/vials/brainstorm.png.asset.json";
import circulatePremix from "@/assets/vials/circulate-premix.png.asset.json";
import debloat from "@/assets/vials/debloat.png.asset.json";
import getUpAndGo from "@/assets/vials/get-up-and-go.png.asset.json";
import healing from "@/assets/vials/healing.png.asset.json";
import reboot from "@/assets/vials/reboot.png.asset.json";
import taurine from "@/assets/vials/taurine.png.asset.json";
import alphaLipoicAcid from "@/assets/vials/alpha-lipoic-acid.png.asset.json";
import calciumChloride from "@/assets/vials/calcium-chloride.png.asset.json";
import dhea from "@/assets/vials/dhea.png.asset.json";
import glutathione from "@/assets/vials/glutathione.png.asset.json";
import gonadorelin from "@/assets/vials/gonadorelin.png.asset.json";
import hydroxocobalamin from "@/assets/vials/hydroxocobalamin.png.asset.json";
import lipoTrimSl from "@/assets/vials/lipo-trim-sl.png.asset.json";
import magnesiumChloride from "@/assets/vials/magnesium-chloride.png.asset.json";
import methylcobalamin from "@/assets/vials/methylcobalamin.png.asset.json";
import mineralBlend from "@/assets/vials/mineral-blend.png.asset.json";
import myersPremix from "@/assets/vials/myers-premix.png.asset.json";
import sermorelin from "@/assets/vials/sermorelin.png.asset.json";
import sodiumBicarbonate from "@/assets/vials/sodium-bicarbonate.png.asset.json";
import vitaComplex from "@/assets/vials/vita-complex.png.asset.json";
import zincSulfate from "@/assets/vials/zinc-sulfate.png.asset.json";

export const VIAL_PHOTOS: Record<string, string> = {
  "alleviate": alleviate.url,
  "ascorbic-acid": ascorbicAcid.url,
  "brainstorm": brainstorm.url,
  "circulate-premix": circulatePremix.url,
  "debloat": debloat.url,
  "get-up-and-go": getUpAndGo.url,
  "healing": healing.url,
  "reboot": reboot.url,
  "taurine": taurine.url,
  "alpha-lipoic-acid": alphaLipoicAcid.url,
  "calcium-chloride": calciumChloride.url,
  dhea: dhea.url,
  glutathione: glutathione.url,
  gonadorelin: gonadorelin.url,
  hydroxocobalamin: hydroxocobalamin.url,
  "lipo-trim-sl": lipoTrimSl.url,
  "magnesium-chloride": magnesiumChloride.url,
  methylcobalamin: methylcobalamin.url,
  "mineral-blend": mineralBlend.url,
  "myers-premix": myersPremix.url,
  sermorelin: sermorelin.url,
  "sodium-bicarbonate": sodiumBicarbonate.url,
  "vita-complex": vitaComplex.url,
  "zinc-sulfate": zincSulfate.url,
};

export function vialPhoto(slug: string): string | undefined {
  return VIAL_PHOTOS[slug];
}
