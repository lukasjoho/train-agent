import { createClient } from "db-vendo-client";
import { profile as dbnavProfile } from "db-vendo-client/p/dbnav/index.js";

// Initialize the client with the dbnav profile
// 'my-agent' should ideally be a contactable string (email or project URL)
const client = createClient(dbnavProfile, "my-agent");

export async function getLocations(query: string) {
  return await client.locations(query, { results: 5 });
}

export async function getJourneys(
  departureStationId: string,
  destinationStationId: string
) {
  return await client.journeys(departureStationId, destinationStationId, {
    results: 5,
  });
}
