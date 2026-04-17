// Logic script for the API requests

import { API_URL } from "../environment.js";

/**
 * @param {string} query
 * @returns {string}
 */
const queryFormatter = (query) => {
  return `search.json?q=${query}`;
};

/**
 * @param {string} query
 * @returns {Promise<Object[]>}
 */
export const getSearchResults = async (query) => {
  try {
    const rep = await fetch(`${API_URL}/${queryFormatter(query)}`);
    if (!rep.ok) {
      throw new Error(`Failed to fetch data: ${rep.status}`);
    }
    const results = await rep.json();
    return results.docs || [];
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};
