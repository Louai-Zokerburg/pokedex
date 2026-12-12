import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(cacheInterval: number) {
    this.#cache = new Cache(cacheInterval);
  }

  closeCache(): void {
    this.#cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    return this.get<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    return this.get<Location>(`${PokeAPI.baseURL}/location-area/${locationName}`);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    return this.get<Pokemon>(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
  }

  private async get<T>(url: string): Promise<T> {
    const cached = this.#cache.get<T>(url);
    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request to ${url} failed: ${response.status} ${response.statusText}`);
    }
    const data = (await response.json()) as T;
    this.#cache.add(url, data);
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
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
};
