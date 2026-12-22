// lib/residential.ts
// Shared data + lookups for the residential signup flow.
//
// Rate data: lib/residential-rates.json, extracted from APG&E's daily PJM
// matrix (this build: PJM_2026_12_22_072831.xlsx, issued 2026-12-22).
// Prices are CUSTOMER prices in cents/kWh: APG&E matrix (supplier) price
// + 1.0 cent broker margin, for the 0-200,000 annual-kWh band — the band
// every home falls in. Residential load profiles are offered by APG&E as
// Fixed Price only in the matrix, so every plan here is Fixed Price.

import ratesData from "./residential-rates.json";

export interface ResidentialProfile {
  name: string;
  /** start month "YYYY-MM" -> array of 36 customer prices, index = term-1 */
  pricesByStartMonth: Record<string, (number | null)[]>;
}

export interface ResidentialUtility {
  code: string;
  name: string;
  /** LDC code written onto the contract's Schedule B (from the matrix TaxTable). */
  ldcCode: string;
  profiles: ResidentialProfile[];
}

interface RatesFile {
  asOf: string;
  band: string;
  states: Record<string, ResidentialUtility[]>;
}

const data = ratesData as RatesFile;

export const RATES_AS_OF = data.asOf;
export const RESIDENTIAL_STATES = Object.keys(data.states); // ["NJ","OH","PA"] order in file

export function utilitiesForState(state: string): ResidentialUtility[] {
  return data.states[state] || [];
}

export function findUtility(
  state: string,
  utilityCode: string
): ResidentialUtility | undefined {
  return utilitiesForState(state).find((u) => u.code === utilityCode);
}

export function findProfile(
  state: string,
  utilityCode: string,
  profileName: string
): ResidentialProfile | undefined {
  return findUtility(state, utilityCode)?.profiles.find(
    (p) => p.name === profileName
  );
}

/** Customer price in cents/kWh, or null if that plan doesn't exist. */
export function lookupCustomerPrice(
  state: string,
  utilityCode: string,
  profileName: string,
  startMonth: string,
  termMonths: number
): number | null {
  const profile = findProfile(state, utilityCode, profileName);
  if (!profile) return null;
  const byTerm = profile.pricesByStartMonth[startMonth];
  if (!byTerm) return null;
  const v = byTerm[termMonths - 1];
  return typeof v === "number" ? v : null;
}

export interface PlanSelection {
  state: string;
  utilityCode: string;
  utilityName: string;
  ldcCode: string;
  profileName: string;
  product: "Fixed Price";
  startMonth: string; // "YYYY-MM"
  termMonths: number;
  customerPriceCents: number;
}

/** Contract price string: cents/kWh rounded to 3 decimals, e.g. "16.055". */
export function contractPriceString(customerPriceCents: number): string {
  return (Math.round(customerPriceCents * 1000) / 1000).toFixed(3);
}

/** Display price: same 3-decimal precision the contract carries. */
export function displayPrice(customerPriceCents: number): string {
  return contractPriceString(customerPriceCents);
}
