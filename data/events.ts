import type { StoreEvent } from "./types";

export const events = [
  {
    "id": "cedh-tournament",
    "day": "Monday",
    "time": "3–7 PM",
    "title": "cEDH Tournament",
    "description": "Competitive Commander. Full proxy allowed.",
    "entryFee": {
      "amount": 10,
      "currency": "USD"
    },
    "image": {
      "src": "/images/CedhTourn.png",
      "alt": "Utopia Games cEDH tournament flyer"
    }
  },
  {
    "id": "pokemon-tcg-championships",
    "day": "Sunday",
    "time": "12–3 PM",
    "title": "Pokémon TCG Championships",
    "description": "Bring a 60-card deck. Prizes for top four.",
    "entryFee": {
      "amount": 15,
      "currency": "USD"
    },
    "image": {
      "src": "/images/pokeChamp.png",
      "alt": "Pokémon Championship Series graphic"
    }
  },
  {
    "id": "pokemon-vgc-champions",
    "day": "Sunday",
    "time": "3 PM",
    "title": "Pokémon VGC Champions",
    "description": "Video Game Champions. Switch, Switch 2, or mobile.",
    "entryFee": {
      "amount": 15,
      "currency": "USD"
    },
    "image": {
      "src": "/images/pokeChampAd.png",
      "alt": "Pokémon VGC Champions event graphic"
    }
  }
] satisfies StoreEvent[];
