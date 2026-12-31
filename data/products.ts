import type { Product } from "./types";

export const products = [
  {
    "id": "mtg-final-fantasy-commander-cloud",
    "slug": "final-fantasy-commander-cloud",
    "name": "Final Fantasy Commander – Cloud",
    "categorySlug": "magic",
    "game": "Magic: The Gathering",
    "format": "Commander",
    "description": "Ready-to-play 100-card Commander deck from Magic's Final Fantasy set, led by Cloud Strife. Includes a foil commander, a collector booster sample, and a deck box.",
    "shortDescription": "Ready-to-play 100-card Commander deck led by Cloud Strife.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/cloud.png",
      "alt": "Magic: The Gathering Final Fantasy Commander deck featuring Cloud Strife"
    },
    "availability": {
      "status": "in-stock",
      "label": "In store · Tully Rd",
      "message": "In stock. Call to hold one at the counter."
    },
    "featured": true
  },
  {
    "id": "mtg-final-fantasy-commander-terra",
    "slug": "final-fantasy-commander-terra",
    "name": "Final Fantasy Commander – Terra",
    "categorySlug": "magic",
    "game": "Magic: The Gathering",
    "format": "Commander",
    "description": "Ready-to-play 100-card Commander deck led by Terra Branford.",
    "shortDescription": "Ready-to-play 100-card Commander deck led by Terra Branford.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/terra.png",
      "alt": "Magic: The Gathering Final Fantasy Commander deck featuring Terra Branford"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "mtg-final-fantasy-commander-yshtola",
    "slug": "final-fantasy-commander-yshtola",
    "name": "Final Fantasy Commander – Y'shtola",
    "categorySlug": "magic",
    "game": "Magic: The Gathering",
    "format": "Commander",
    "description": "Ready-to-play 100-card Commander deck led by Y'shtola Rhul.",
    "shortDescription": "Ready-to-play 100-card Commander deck led by Y'shtola Rhul.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/Yshtola.png",
      "alt": "Magic: The Gathering Final Fantasy Commander deck featuring Y'shtola Rhul"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "mtg-final-fantasy-commander-tidus",
    "slug": "final-fantasy-commander-tidus",
    "name": "Final Fantasy Commander – Tidus",
    "categorySlug": "magic",
    "game": "Magic: The Gathering",
    "format": "Commander",
    "description": "Ready-to-play 100-card Commander deck led by Tidus, Blitzball star.",
    "shortDescription": "Ready-to-play 100-card Commander deck led by Tidus, Blitzball star.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/tidus.png",
      "alt": "Magic: The Gathering Final Fantasy Commander deck featuring Tidus"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "pokemon-30th-anniversary-elite-trainer-box",
    "slug": "pokemon-30th-anniversary-elite-trainer-box",
    "name": "30th Anniversary Elite Trainer Box",
    "categorySlug": "pokemon",
    "game": "Pokémon TCG",
    "format": "Elite Trainer Box",
    "description": "Nine booster packs, sleeves, dice, and a storage box celebrating Pokémon's 30th anniversary.",
    "shortDescription": "Nine booster packs, sleeves, dice and a storage box for Pokémon's 30th.",
    "price": {
      "amount": 100,
      "currency": "USD"
    },
    "image": {
      "src": "/images/30thBox.png",
      "alt": "Pokémon 30th Anniversary Elite Trainer Box"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "pokemon-30th-anniversary-ditto-box",
    "slug": "pokemon-30th-anniversary-ditto-box",
    "name": "30th Anniversary Ditto Box",
    "categorySlug": "pokemon",
    "game": "Pokémon TCG",
    "format": "Collector box",
    "description": "Collector box with a Ditto promo, booster packs, and an oversize card.",
    "shortDescription": "Collector box with Ditto promo, booster packs and an oversize card.",
    "price": {
      "amount": 85,
      "currency": "USD"
    },
    "image": {
      "src": "/images/30thDitto.png",
      "alt": "Pokémon 30th Anniversary Ditto collector box"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "pokemon-30th-anniversary-booster-bundle",
    "slug": "pokemon-30th-anniversary-booster-bundle",
    "name": "30th Anniversary Booster Bundle",
    "categorySlug": "pokemon",
    "game": "Pokémon TCG",
    "format": "Booster bundle",
    "description": "Six 30th Anniversary booster packs in one bundle.",
    "shortDescription": "Six 30th Anniversary booster packs in one bundle.",
    "price": {
      "amount": 60,
      "currency": "USD"
    },
    "image": {
      "src": "/images/30thBundle6.png",
      "alt": "Pokémon 30th Anniversary booster bundle"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "pokemon-30th-anniversary-booster",
    "slug": "pokemon-30th-anniversary-booster",
    "name": "30th Anniversary Booster",
    "categorySlug": "pokemon",
    "game": "Pokémon TCG",
    "format": "Booster pack",
    "description": "A single 30th Anniversary booster pack. Pull something shiny.",
    "shortDescription": "A single 30th Anniversary booster pack. Pull something shiny.",
    "price": {
      "amount": 10,
      "currency": "USD"
    },
    "image": {
      "src": "/images/30thBooster.png",
      "alt": "Pokémon 30th Anniversary booster pack"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "dnd-players-handbook",
    "slug": "dungeons-and-dragons-players-handbook",
    "name": "Player's Handbook",
    "categorySlug": "dungeons-and-dragons",
    "game": "Dungeons & Dragons",
    "format": "Core rulebook",
    "description": "The core rulebook for creating characters and playing Dungeons & Dragons.",
    "shortDescription": "The core rulebook for creating characters and playing D&D.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/PlayerHandbook.png",
      "alt": "Dungeons & Dragons Player's Handbook"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "dnd-dungeon-masters-guide",
    "slug": "dungeons-and-dragons-dungeon-masters-guide",
    "name": "Dungeon Master's Guide",
    "categorySlug": "dungeons-and-dragons",
    "game": "Dungeons & Dragons",
    "format": "Core rulebook",
    "description": "Everything a Dungeon Master needs to build worlds and run the table.",
    "shortDescription": "Everything a DM needs to build worlds and run the table.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/DungeonMasterGuide.png",
      "alt": "Dungeons & Dragons Dungeon Master's Guide"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "dnd-monster-manual",
    "slug": "dungeons-and-dragons-monster-manual",
    "name": "Monster Manual",
    "categorySlug": "dungeons-and-dragons",
    "game": "Dungeons & Dragons",
    "format": "Core rulebook",
    "description": "Hundreds of creatures to throw at your party, with full stat blocks.",
    "shortDescription": "Hundreds of creatures to throw at your party, with full stat blocks.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/MonsterManual.png",
      "alt": "Dungeons & Dragons Monster Manual"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "dnd-world-of-warcraft",
    "slug": "dungeons-and-dragons-world-of-warcraft",
    "name": "D&D: World of Warcraft",
    "categorySlug": "dungeons-and-dragons",
    "game": "Dungeons & Dragons",
    "format": "Sourcebook",
    "description": "Adventure in Azeroth with fifth-edition rules and classes.",
    "shortDescription": "Adventure in Azeroth with 5th-edition rules and classes.",
    "price": {
      "amount": 50,
      "currency": "USD"
    },
    "image": {
      "src": "/images/WorldWarCraft.png",
      "alt": "Dungeons & Dragons World of Warcraft sourcebook"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "retro-double-dragon-ii-nes",
    "slug": "double-dragon-ii-nes",
    "name": "Double Dragon II – NES",
    "categorySlug": "retro-games",
    "game": "Double Dragon II",
    "format": "NES cartridge",
    "description": "Original NES cartridge, cleaned and tested.",
    "shortDescription": "Original NES cartridge, cleaned and tested.",
    "price": {
      "amount": 15,
      "currency": "USD"
    },
    "image": {
      "src": "/images/DoubleDragon2.png",
      "alt": "Double Dragon II cartridge for the Nintendo Entertainment System"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "retro-sonic-blast-game-gear",
    "slug": "sonic-blast-game-gear",
    "name": "Sonic Blast – Game Gear",
    "categorySlug": "retro-games",
    "game": "Sonic Blast",
    "format": "Game Gear cartridge",
    "description": "Sega Game Gear cartridge. Tested and ready to play.",
    "shortDescription": "Sega Game Gear cartridge. Tested and ready to play.",
    "price": {
      "amount": 32,
      "currency": "USD"
    },
    "image": {
      "src": "/images/SonicBlast.png",
      "alt": "Sonic Blast cartridge for the Sega Game Gear"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "retro-majoras-mask-n64-gold-cart",
    "slug": "majoras-mask-n64-gold-cart",
    "name": "Zelda: Majora's Mask – N64 Gold Cart",
    "categorySlug": "retro-games",
    "game": "The Legend of Zelda: Majora's Mask",
    "format": "Nintendo 64 cartridge",
    "description": "Collector's gold cartridge for Nintendo 64, tested and ready to play.",
    "shortDescription": "Collector's gold cartridge for Nintendo 64, tested and ready to play.",
    "price": {
      "amount": 100,
      "currency": "USD"
    },
    "image": {
      "src": "/images/ZeldaN64.png",
      "alt": "Gold Nintendo 64 cartridge of The Legend of Zelda: Majora's Mask"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  },
  {
    "id": "retro-mario-kart-ds",
    "slug": "mario-kart-ds",
    "name": "Mario Kart – DS",
    "categorySlug": "retro-games",
    "game": "Mario Kart",
    "format": "Nintendo DS cartridge",
    "description": "Nintendo DS cartridge with case. Race online or local.",
    "shortDescription": "Nintendo DS cartridge with case. Race online or local.",
    "price": {
      "amount": 32,
      "currency": "USD"
    },
    "image": {
      "src": "/images/MarioKartDS.png",
      "alt": "Mario Kart for Nintendo DS"
    },
    "availability": {
      "status": "call-to-confirm",
      "label": "Call to confirm",
      "message": "Call (209) 526-7184 to confirm current availability."
    }
  }
] satisfies Product[];
