import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  pokeCache=new Cache(6000);

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {

    const url =
      pageURL ??
      `${PokeAPI.baseURL}/location-area`;
    console.log("requesting:", url);
    const cacheKey = url.replace("?offset=0&limit=20", "");
    const cached=this.pokeCache.get<ShallowLocations>(cacheKey);
    if(cached){
      console.log("Cache hit !");
      return cached.val;
    }
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.status}`);
    }

    const data: ShallowLocations = await response.json();
    this.pokeCache.add(url, data);
    return data;
  }


  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    console.log("requesting fetchLocation: ", url);
        const cacheKey = url.replace("?offset=0&limit=20", "");

  const cached = this.pokeCache.get<Location>(cacheKey);
    if (cached) {
    console.log("Cache hit!");
    return cached.val;
  }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${locationName}`);
    }

    const data: Location = await response.json();
  this.pokeCache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
     count: number;
    next: string | null;
    previous: string | null;

    results: {
        name: string;
        url: string;
    }[];
};

export type Location = {
  // TODO
};