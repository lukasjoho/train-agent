import { getLocations } from "./functions/get-locations";

const locations = await getLocations("marienplatz");
console.log(locations);
