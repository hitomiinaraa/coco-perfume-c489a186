// A small bottle can hold a whole morning in Paris.
// Citrus wakes first, flowers follow with a smile.
// Woods and vanilla stay close like a soft scarf.
// This blend is my own kitchen-table invention.
// Drops are counted slowly so nothing shouts too loud.
// Alcohol carries the scent, water softens the edge.
// Patience in a dark drawer lets the notes marry.
// One gentle spray is enough for the day ahead.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = `Paris Morning Veil (30 ml)
A bright, rosy citrus blend with a soft woody hug, inspired by classic French elegance.
Top: 12 drops Sicilian orange oil, 8 drops bergamot oil
Heart: 10 drops May rose oil, 8 drops jasmine oil, 4 drops lychee fragrance oil
Base: 6 drops patchouli oil, 4 drops vetiver oil, 6 drops vanilla extract, 4 drops white musk fragrance oil
Put the base drops in a clean 30 ml spray bottle first, then heart, then top. Add 24 ml perfumer's alcohol (or plain vodka), cap and roll gently. Top up with 4 ml distilled water, shake lightly.
Rest in a dark drawer 14 days, rolling once a day, then spray.
Tip: patch-test on your inner wrist and avoid spraying in direct sunlight.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Quiet mornings teach the hand to move gently and wait.
