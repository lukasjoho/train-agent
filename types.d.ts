declare module 'db-vendo-client' {
  import { Profile, HafasClient } from 'hafas-client';
  export function createClient(profile: Profile, userAgent: string, opts?: any): HafasClient;
}

declare module 'db-vendo-client/p/dbnav/index.js' {
  import { Profile } from 'hafas-client';
  export const profile: Profile;
}

