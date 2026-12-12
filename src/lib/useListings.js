import { reactive, readonly } from "vue";
import Papa from "papaparse";
import bundled from "../data/listings.json";
import { normalizeListings } from "./listings.js";

const csvUrl = import.meta.env.VITE_LISTINGS_CSV_URL;
const state = reactive({ listings: [], loading: true, stale: false });
let started = false;

async function load() {
  if (csvUrl) {
    try {
      const response = await fetch(csvUrl);
      if (!response.ok) throw new Error(`Listings request failed: ${response.status}`);
      const { data } = Papa.parse(await response.text(), {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim(),
      });
      state.listings = normalizeListings(data);
      if (!state.listings.length) throw new Error("The sheet has no listings");
    } catch (error) {
      console.error(error);
      state.stale = true;
    }
  }
  // Never show an empty directory: fall back to the copy in the repo
  if (!state.listings.length) state.listings = normalizeListings(bundled);
  state.loading = false;
}

// Loaded once and shared by every page
export function useListings() {
  if (!started) {
    started = true;
    load();
  }
  return readonly(state);
}
