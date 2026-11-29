import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Bundled locally (SIL Open Font License) so rendering needs no network.
export const NUMBER_FONT = "Anton";
export const LABEL_FONT = "Exo2Italic";

loadFont({
  family: NUMBER_FONT,
  url: staticFile("fonts/Anton-Regular.woff2"),
  weight: "400",
});

loadFont({
  family: LABEL_FONT,
  url: staticFile("fonts/Exo2-Italic-Variable.woff2"),
  weight: "100 900",
  style: "italic",
});
