// Builds public/cities/<ISO>.json (one list of city names per country) from the country-state-city package.
import { City } from "country-state-city";
import { mkdirSync, writeFileSync } from "node:fs";
const out = "public/cities"; mkdirSync(out, { recursive: true });
const by = {};
for (const c of City.getAllCities()) (by[c.countryCode] ||= new Set()).add(c.name);
let n = 0;
for (const [code, set] of Object.entries(by)) { writeFileSync(`${out}/${code}.json`, JSON.stringify([...set].sort((a, b) => a.localeCompare(b)))); n++; }
console.log("countries:", n);
