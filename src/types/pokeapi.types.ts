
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
    name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
    };
  }[];
};
export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  base_experience: number;

  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];

  types: {
    type: {
      name: string;
    };
  }[];
};