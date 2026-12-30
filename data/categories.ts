import type { Category } from "./types";

export const categories = [
  {
    "slug": "magic",
    "name": "Magic: The Gathering",
    "navigationLabel": "Magic",
    "description": "Trading card games, decks, and collectibles.",
    "theme": "magic",
    "showOnHome": true,
    "homeImage": {
      "src": "/images/Magic-The-Gathering-logo.png",
      "alt": "Magic: The Gathering logo"
    }
  },
  {
    "slug": "pokemon",
    "name": "Pokémon TCG",
    "navigationLabel": "Pokémon",
    "description": "Pokémon cards and trading card game products.",
    "theme": "pokemon",
    "showOnHome": true,
    "homeImage": {
      "src": "/images/pokemon-logo.png",
      "alt": "Pokémon Trading Card Game logo"
    }
  },
  {
    "slug": "dungeons-and-dragons",
    "name": "Dungeons & Dragons",
    "navigationLabel": "D&D",
    "description": "Roleplaying games, books, and accessories.",
    "theme": "dnd",
    "showOnHome": true,
    "homeImage": {
      "src": "/images/Dungeons-and-Dragons-logo.png",
      "alt": "Dungeons & Dragons logo"
    }
  },
  {
    "slug": "retro-games",
    "name": "Retro Games",
    "navigationLabel": "Retro Games",
    "description": "Classic games, consoles, and collectibles.",
    "theme": "retro",
    "showOnHome": true,
    "homeImage": {
      "src": "/images/UtopiaGames.png",
      "alt": "Utopia Games retro mascot"
    }
  },
  {
    "slug": "events",
    "name": "Events",
    "navigationLabel": "Events",
    "description": "Weekly play, tournaments, and community events.",
    "theme": "events",
    "showOnHome": false,
    "homeImage": null
  }
] satisfies Category[];
