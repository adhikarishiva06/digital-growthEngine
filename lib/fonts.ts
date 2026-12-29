import { Bodoni_Moda, Jost } from "next/font/google";

// The two logo fonts: Bodoni Moda for large titles, Jost (the tagline) for small headings. Loaded only by pages that use the new look.
const bodoni = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], axes: ["opsz"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
export const display = { variable: `${bodoni.variable} ${jost.variable}` };
