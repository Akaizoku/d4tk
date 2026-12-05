// Season objectives data — the Season Rank chapters of every season, moved
// out of achievements-data.js onto their own page (seasons.html).
// Structure: { activeSeason: <number>, seasons: [{ name, title, start, end, subcategories }] }
// title/start/end are the season's name and run dates (end = "TBC" while live).
// Item ids stay <seasonSlug>-<slug(name)> (e.g. season-16-rank-i), so progress
// saved on the achievements page carries over via the migration in seasons.html.
window.D4TK_DATA = window.D4TK_DATA || {};
window.D4TK_DATA.seasons = {
  "activeSeason": 16,
  "seasons": [
  {
    "name": "Season 01",
    "title": "Season of the Malignant",
    "start": "20 Jul 2023",
    "end": "17 Oct 2023",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Den of Evil",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Heart of Corruption",
            "Collect a Malignant Heart, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Into the Frozen Dark",
            "Complete Dungeons in Fractured Peaks",
            "ðŸ’€",
            ""
          ],
          [
            "Keeper of the Keys",
            "Collect a Whispering Key, sold at the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Kind Stranger",
            "Complete priority or side quests",
            "ðŸ’€",
            ""
          ],
          [
            "The Hangman's Garden",
            "Collect Gallowvine, found nearly anywhere",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete a World Event found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Waste Not",
            "Salvage Common items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete a Cellar",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "A Torch in the Depths",
            "Complete Malignant Tunnels, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "A Warrior of Taste",
            "Change your gear's appearance at the Wardrobe",
            "ðŸ’€",
            ""
          ],
          [
            "Baptized in Blood",
            "Reach level 25",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Finer Clarity",
            "Upgrade your potion to Minor at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Gemcutter",
            "Craft any Chipped gem at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Lighting the Way",
            "Interact with waypoints for faster travel to new places",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer a Stronghold",
            "ðŸ’€",
            ""
          ],
          [
            "Spit and Polish",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Stopping the Spread",
            "Collect Malignant Hearts, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Undertaker",
            "Complete 10 Cellars",
            "ðŸ’€",
            ""
          ],
          [
            "Vivisector",
            "Collect Demon Hearts, found from killing Demons or in Cellars",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Conquer Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Corruption Cleansed",
            "Complete Malignant Tunnels, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Exceptional Potency",
            "Upgrade your Potion to Moderate at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Reward",
            "Obtain Caches from the Tree of Whispers, earned by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Hunter's Whisper",
            "Complete Whispers, available after reaching a certain point in or completing the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Purging the Plague",
            "Use Wrathful malignant invoker in a Malignant Tunnel after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Risk and Reward",
            "Buy equipment from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Shards of the Fiends",
            "Collect Scattered Prisms, found from killing World Bosses or Treasure Goblins",
            "ðŸ’€",
            ""
          ],
          [
            "Steel from Iron",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Touching the Eternal",
            "Unlock Aspects in the Codex of Power through completing Dungeons",
            "ðŸ’€",
            "https://diablo4.cc/us/Touching_the_Eternal"
          ],
          [
            "Transfer of Power",
            "Imprint an Aspect at the Occultist",
            "ðŸ’€",
            ""
          ],
          [
            "Wonders Distilled",
            "Craft Elixirs of any type at the Alchemist",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "A Legend at the Forge",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "A Trail of Mighty Corpses",
            "Kill Elite monsters",
            "ðŸ’€",
            ""
          ],
          [
            "A World Apart",
            "Change the World Tier. Look for this on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Benevolent Wanderer",
            "Complete priority or side quests",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Gifts of the Ancients",
            "Unlock Aspects in the Codex of Power through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Hardened by Battle",
            "Reach level 50",
            "ðŸ’€",
            ""
          ],
          [
            "Heartrender",
            "Collect Malignant Hearts, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Legacy of Sanctuary",
            "Equip a Legendary item in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Miracles of Alchemy",
            "Craft Elixirs at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Quelled Hatred",
            "Purify Seeds of Hatred in hostile areas. Look for this on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "The Father's Gate",
            "Complete the Cathedral of Light to unlock the Nightmare World Tier",
            "ðŸ’€",
            ""
          ],
          [
            "The Stuff of Legends",
            "Collect Coiling Wards, found by salvaging Legendary Armor",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "A Boon in the Tide",
            "Open one Tortured Gift of any type during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Cut the First Ear",
            "Kill another player in PVP",
            "ðŸ’€",
            ""
          ],
          [
            "Exceeded Potential",
            "Improve a Paragon Glyph to rank 4 after finishing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Keymaster",
            "Craft Nightmare Sigils at the Occultist",
            "ðŸ’€",
            ""
          ],
          [
            "Lingering Wrath",
            "Defeat the Echo of Varshan after completing the seasonal storyline",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Manifest",
            "Open a Tortured Gift of Mysteries during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Restored Glory",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Scourge of the Malignant",
            "Complete Malignant Tunnels, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into nightmare dungeons; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "The Depths of Fear",
            "Use Nightmare Sigils to empower dungeons, and then complete them",
            "ðŸ’€",
            ""
          ],
          [
            "The Paragon's Path",
            "Unlock 15 Paragon nodes after reaching level 50, through using Paragon points",
            "ðŸ’€",
            ""
          ],
          [
            "Wrath's Beating Heart",
            "Acquire a Wrathful Malignant Heart, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "A Fiend Brought Low",
            "Kill a World Boss in Nightmare",
            "ðŸ’€",
            ""
          ],
          [
            "Ancestral Artisan",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Crown to Foot",
            "Imprint Aspects at the Occultist",
            "ðŸ’€",
            ""
          ],
          [
            "Lilith's Undoing",
            "Purify Seeds of Hatred in hostile areas. Look for these on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "No Mere Mortal",
            "Unlock a Legendary Paragon node after reaching level 50, through using Paragon points",
            "ðŸ’€",
            ""
          ],
          [
            "Pilgrimage of Nightmares",
            "Complete a Tier 15 Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Reaching for Greatness",
            "Improve a Paragon Glyph to rank 20 after finishing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Tempered by Hellfire",
            "Reach level 75",
            "ðŸ’€",
            ""
          ],
          [
            "The Gathering Fires",
            "Acquire Cinders during Helltide in Nightmare",
            "ðŸ’€",
            ""
          ],
          [
            "Threshold of Damnation",
            "Complete the Fallen Temple to unlock the Torment World Tier",
            "ðŸ’€",
            ""
          ],
          [
            "Wrath's Vengeance",
            "Defeat the Nightmare Echo of Varshan after completing the seasonal storyline",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Annointed Immortal",
            "Reach Level 100",
            "ðŸ’€",
            ""
          ],
          [
            "Blessed Mother Departed",
            "Kill the Echo of Lilith in the Echo of the Blessed Mother in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Heads of the Snake",
            "Kill 5 Helltide Commanders during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Lord of Nightmares",
            "Complete a Tier 43 Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Bane",
            "Purify Seeds of Hatred in hostile areas. Look for these on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Shattered Fiends",
            "Kill World Bosses in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "The Spoils of Hell",
            "Open Tortured Gifts of Mysteries during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Wrath's Dying Breath",
            "Defeat the Tormented Echo of Varshan after completing the seasonal storyline",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 02",
    "title": "Season of Blood",
    "start": "17 Oct 2023",
    "end": "23 Jan 2024",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "A Drop of Blood",
            "Activate a Vampiric Power, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Across the Golden Wastes",
            "Complete Dungeons in Dry Steppes",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Contract Forged",
            "Equip a piece of Pact Armor, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Kind Stranger",
            "Complete Priority or Side Quests",
            "ðŸ’€",
            ""
          ],
          [
            "The Crimson Garden",
            "Collect Reddamine, found in Dry Steppes",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete a World Event",
            "ðŸ’€",
            ""
          ],
          [
            "Waste Not",
            "Salvage Common items at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete a Cellar",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Baptized in Blood",
            "Reach Level 25",
            "ðŸ’€",
            ""
          ],
          [
            "Bejeweled",
            "Craft a Gem at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Contract Reforged",
            "Add or remove Pacts from a piece of armor, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Deliver Us From Evil",
            "Rescue Villagers within the Blood Harvest, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Finer Clarity",
            "Upgrade your Potion to Minor at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Forsaken Offerings",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Path to Strength",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer a Stronghold",
            "ðŸ’€",
            ""
          ],
          [
            "Tides of Blood",
            "Activate a Vampiric Power that requires at least 3 Pacts, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Vampire No More",
            "Defeat a Blood Seeker, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Vault Delver",
            "Complete 8 Cellars",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Ascending Darkness",
            "Upgrade a Vampiric Power to Level 2 by consuming Potent Blood, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Conquer Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Exceptional Potency",
            "Upgrade your Potion to Light at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Claim",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Lancing Boils",
            "Destroy Blood Blisters within the Blood Harvest, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Novice Reaper",
            "Reach Reputation Level 3 in the Blood Harvest, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Vows",
            "Equip a piece of armor with 5 Pacts engraved on it",
            "ðŸ’€",
            ""
          ],
          [
            "Sought Out",
            "Defeat Blood Seekers, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Susurration",
            "Open a Silent Chest, found randomly in Sanctuary, with a Whispering Key from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "The Father's Gate",
            "Complete the Cathedral of Light to unlock the Nightmare World Tier",
            "ðŸ’€",
            ""
          ],
          [
            "Therapeutic",
            "Purify Seeds of Hatred in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Touching the Eternal",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            "https://diablo4.cc/us/Touching_the_Eternal"
          ],
          [
            "Wonders Distilled",
            "Craft Elixirs of any type at the Alchemist",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "A Congealed God",
            "Defeat Lord Zir, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Cut the First Ear",
            "Kill another Player in a Hostile area",
            "ðŸ’€",
            ""
          ],
          [
            "Exceeded Potential",
            "Improve a Paragon Glyph to Rank 4 after finishing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat the Echo of Varshan in Nightmare, summoned beneath the Tree of Whispers with materials from Nightmare Whisper Caches",
            "ðŸ’€",
            ""
          ],
          [
            "In Agreement",
            "Equip a piece of Ancestral armor with 5 identical pacts engraved on it",
            "ðŸ’€",
            ""
          ],
          [
            "Mark of Vampirism",
            "Upgrade a Vampiric Power to Level 3 by consuming Potent Blood, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Pilgrim of Horror",
            "Complete a Tier 10 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Restored Glory",
            "Upgrade items to at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Sanguine Culling",
            "Defeat the Blood Seeker Council, summoned with Blood Lures in the Blood Harvest",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat a World Boss",
            "ðŸ’€",
            ""
          ],
          [
            "The Depths of Fear",
            "Use Nightmare Sigils to empower Dungeons, and then complete them",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Blessing of the Strong",
            "Equip Sacred Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Crop of Blood",
            "Reach Reputation Level 10 in the Blood Harvest, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Fully Avowed",
            "Possess 20 total Pacts across equipped armor at once",
            "ðŸ’€",
            ""
          ],
          [
            "Jewel Crush",
            "Craft a Flawless Gem at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Lilith's Undoing",
            "Purify Seeds of Hatred in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Potable",
            "Craft an Elixir of at least Required Level 65 at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Pluripotent",
            "Open Tortured Gifts of 6 different types during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Reaching for Greatness",
            "Improve a Paragon Glyph to Rank 21 after finishing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into nightmare dungeons; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "Sojourner into Darkness",
            "Complete a Tier 20 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Stormwatch",
            "Defeat Grigoire in Nightmare, summoned in Dry Steppes with Living Steel from Helltides",
            "ðŸ’€",
            ""
          ],
          [
            "Threshold of Damnation",
            "Complete the Fallen Temple to unlock the Torment World Tier",
            "ðŸ’€",
            ""
          ],
          [
            "Triple Threat",
            "Upgrade Vampiric Powers to Level 3 by consuming Potent Blood",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Anointed in Blood",
            "Reach Level 90",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Dark Dreamer",
            "Complete a Tier 50 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Lord Zir in Torment, summoned in Fractured Peaks with Exquisite Blood from Torment World Bosses or Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Goliath Slayer",
            "Kill every World Boss in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat the Cold Megademon",
            "ðŸ’€",
            ""
          ],
          [
            "Heir to Transcendence",
            "Equip Ancestral Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Lifegiving Draught",
            "Upgrade your Potion to Major at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Bane",
            "Purify Seeds of Hatred in hostile areas. Look for these on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Quintessence",
            "Upgrade Vampiric Powers to Level 3 by consuming Potent Blood",
            "ðŸ’€",
            ""
          ],
          [
            "Remembrance",
            "Defeat the Echo of Varshan in Torment, summoned beneath the Tree of Whispers with materials from Nightmare or Torment Whisper Caches",
            "ðŸ’€",
            ""
          ],
          [
            "Shock and Awe",
            "Defeat the Tormented Lightning Penitent Knight",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran of Ashes",
            "Acquire Cinders during Helltide",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "A Bloodied Head, High",
            "Reach Reputation Level 18 in the Blood Harvest, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Avatar of Sanctuary's Might",
            "Equip at least 8 Ancestral Unique items simultaneously",
            "ðŸ’€",
            ""
          ],
          [
            "Blessed Mother Departed",
            "Defeat the Echo of Lilith in Torment, remembered in Nevesk after reaching Level 90",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Exterminator",
            "Defeat Duriel in Torment, summoned in Kehjistan with materials from Grigoire and the Echo of Varshan",
            "ðŸ’€",
            ""
          ],
          [
            "Glyphmaster",
            "Improve Paragon Glyphs to Rank 21 by completing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Incarnate of Nightmares",
            "Complete a Tier 90 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Labor of Love",
            "Purify Seeds of Hatred in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open multiple Tortured Gifts during a single Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Titanomachy",
            "Defeat World Bosses",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 03",
    "title": "Season of the Construct",
    "start": "23 Jan 2024",
    "end": "14 May 2024",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Beneath the Sands",
            "Complete Dungeons in Kehjistan",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Eerie Harvest",
            "Collect Lifesbane, found only in Kehjistan",
            "ðŸ’€",
            ""
          ],
          [
            "Inauguration of Power",
            "Equip Governing Stones to your Construct, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Soulless Threat",
            "Defeat Constructs, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Mettle",
            "Defeat Elite Monsters",
            "ðŸ’€",
            ""
          ],
          [
            "Tiny Clarity",
            "Upgrade your Potion to Tiny at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete World Events",
            "ðŸ’€",
            ""
          ],
          [
            "Waste Not",
            "Salvage Magic items at the Blacksmith",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Finer Clarity",
            "Upgrade your Potion to Minor at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Lapidarist Novice",
            "Craft Uncertain Seneschal Stone Caches at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Path to Strength",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Susurration",
            "Open a Silent Chest, found randomly in Sanctuary, with a Whispering Key from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Undertaker",
            "Complete Cellars",
            "ðŸ’€",
            ""
          ],
          [
            "Wellspring of Power",
            "Acquire Governing Stones, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Battle Hardened",
            "Reach Level 35",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Exceptional Potency",
            "Upgrade your Potion to Light at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Expert Deconstruction",
            "Defeat Elite Constructs, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Claim",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Kill the Messengers",
            "Defeat Vault Heralds summoned at Braziers, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Play For Keeps",
            "Defeat Malphas, Keeper of the Vault, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Plexus Array",
            "Acquire Tuning Stones, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ],
          [
            "Predator and Prey",
            "Defeat Monsters while Bloodmarked in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Touching the Eternal",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            "https://diablo4.cc/us/Touching_the_Eternal"
          ],
          [
            "Zoltun's Judgment",
            "Acquire Zoltun's Warding by spending a Pearl of Warding at any Statue of Zoltun Kulle, available after completing or skipping the Campaign",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Beginning of the End",
            "Reach Level 55",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Facing Dark Terrors",
            "Complete Nightmare Vaults",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Reward",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat Echo of Varshan in Nightmare, summoned beneath the Tree of Whispers with materials from Nightmare Whisper Caches",
            "ðŸ’€",
            ""
          ],
          [
            "Hard Fought Victory",
            "Complete Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Harnessing Nightmares",
            "Craft a Vault Sigil at the Occultist",
            "ðŸ’€",
            ""
          ],
          [
            "Quelled Hatred",
            "Purify Seeds of Hatred obtained in Hostile areas at an Altar of Extraction",
            "ðŸ’€",
            ""
          ],
          [
            "Scouring the Vaults",
            "Complete Vaults",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat World Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Turning the Tide",
            "Defeat Vault Heralds summoned at Braziers",
            "ðŸ’€",
            ""
          ],
          [
            "Zoltun's Prize",
            "Unlock Wardwoven Chests by preserving Zoltun's Warding",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Blessing of the Strong",
            "Equip Sacred Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Confronting Ancestral Terror",
            "Complete Tier 21 or higher Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Heads of the Snake",
            "Defeat Helltide Commanders during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Invasion of Privacy",
            "Rummage through Wardwoven Chests until you have read all of Zoltun Kulle's journal entries",
            "",
            ""
          ],
          [
            "Lapidarist Proficient",
            "Craft Uncertain Seneschal Stone Caches or Murmuring Caches at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Overcoming Terrors",
            "Complete Nightmare Vaults",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Pluripotent",
            "Open Tortured Gifts of 3 different types during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Seneschal Ascendant",
            "Advance Tuning Stones to Rank 10",
            "ðŸ’€",
            ""
          ],
          [
            "Shock and Awe",
            "Defeat Grigoire, the Galvanic Saint in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into nightmare dungeons; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "Vanquishing Hell's Best",
            "Defeat Champion Monsters",
            "ðŸ’€",
            ""
          ],
          [
            "Zoltun's Bounty",
            "Unlock Wardwoven Chests by preserving Zoltun's Warding",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Bastion of Humanity",
            "Reach Level 90",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Lord Zir in Torment, summoned in Fractured Peaks with Exquisite Blood from Torment World Bosses or Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat The Beast in the Ice in Torment, summoned with Distilled Fear from Tier 30 or higher Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Heir to Transcendence",
            "Equip Ancestral Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Keeper of Nothing",
            "Defeat Echo of Malphas in Torment, summoned in the Vault of the Loom with Igneous Cores and Shattered Stone materials",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Bane",
            "Purify Seeds of Hatred obtained in Hostile areas at an Altar of Extraction",
            "ðŸ’€",
            ""
          ],
          [
            "Panoply of Power",
            "Acquire all 12 Governing Stones",
            "ðŸ’€",
            ""
          ],
          [
            "Plexus Arsenal",
            "Acquire Tuning Stones",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran of Ashes",
            "Acquire Aberrant Cinders during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Zoltun's Treasures",
            "Unlock Wardwoven Chests by preserving Zoltun's Warding",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Avatar of Sanctuary's Might",
            "Equip at least 8 Ancestral Unique items simultaneously",
            "ðŸ’€",
            ""
          ],
          [
            "Blessed Mother Departed",
            "Defeat Echo of Lilith in Torment, remembered in Nevesk",
            "ðŸ’€",
            ""
          ],
          [
            "Death Comes For Us All",
            "Defeat the World Boss, The Wandering Death, in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Exterminator",
            "Defeat Echo of Duriel in Torment, summoned in Kehjistan with materials from Grigoire and Varshan in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Glyphmaster",
            "Improve Paragon Glyphs to Rank 15 by completing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts during a single Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Master of the Vaults",
            "Complete Tier 90 Nightmare Vaults",
            "ðŸ’€",
            ""
          ],
          [
            "Not All Who Wander",
            "Defeat the Seething Abomination while Bloodmarked in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Seneschal Supremacy",
            "Equip 4 different types of Legendary Tuning Stones that are Rank 10 to your Construct",
            "ðŸ’€",
            ""
          ],
          [
            "Treasures of the Damned",
            "Defeat the World Boss, Avarice the Gold Cursed, in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Unyielding Scourge",
            "Defeat the World Boss, Ashava the Pestilent, in Torment",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 04",
    "title": "Loot Reborn",
    "start": "14 May 2024",
    "end": "6 Aug 2024",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Den of Evil",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Forager",
            "Collect Bundled Herbs from Harvest Nodes, Cellars, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Fragrant Find",
            "Collect Angelbreath from Harvest Nodes, Cellar Mastery, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Joining the Fray",
            "Complete Iron Wolf Events found during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "One of the Pack",
            "Increase your Wolf's Honor Rank to 1 by battling evil in Helltide zones",
            "ðŸ’€",
            ""
          ],
          [
            "Prospector",
            "Collect Iron Chunks from salvaging Weapons and Jewelry, Mineral Nodes, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Spoils of Hell",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Tanner's Apprentice",
            "Collect Rawhide from salvaging Armor, defeating Monsters, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete World Events",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete a Cellar",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Cinder Spender",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Demonic Presences",
            "Disrupt Cultist Rituals found during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Expanded Repertoire",
            "Learn Recipes of Magic rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Honorary Wolf",
            "Increase your Wolf's Honor Rank to 6 by battling evil in Helltide zones",
            "ðŸ’€",
            ""
          ],
          [
            "Keeper of the Keys",
            "Collect a Whispering Key, sold at the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Mad Prophecies",
            "Complete Doomsayer Events found during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Miracles of Alchemy",
            "Craft Elixirs at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Notarized Nuisance",
            "Increase your Threat Level to Max by defeating monsters during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Touching the Eternal",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            "https://diablo4.cc/us/Touching_the_Eternal"
          ],
          [
            "Veteran of Ashes",
            "Acquire Aberrant Cinders during Helltide",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "Basic Needs",
            "Temper Affixes onto Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Capable Craftsmen",
            "Learn Recipes of Rare rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Forsaken Offerings",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Hard Fought Victory",
            "Complete Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Ineffable Draughts",
            "Consume Seasonal Elixirs, Elixir of Momentum or Elixir of Holy Bolts",
            "ðŸ’€",
            ""
          ],
          [
            "Predator and Prey",
            "Defeat Monsters while Bloodmarked in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Raised by Wolves",
            "Increase your Wolf's Honor Rank to 9 by battling evil in Helltide zones",
            "ðŸ’€",
            ""
          ],
          [
            "Risk and Reward",
            "Buy equipment from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Thorn in Hell",
            "Defeat Monsters while at Max Threat Level during Helltide",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Baptized In Hell",
            "Defeat Hellborne during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Blessing of the Strong",
            "Equip Sacred Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Brink of Madness",
            "Defeat Monsters while using the Profane Mindcage during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Confront the Creature",
            "Defeat the Blood Maiden during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Descent into Delirium",
            "Defeat Elite Monsters while using the Profane Mindcage during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Most Dangerous Game",
            "Defeat Elite Monsters while Bloodmarked in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Pilgrim of Horror",
            "Complete a Tier 10 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Seed to Evil",
            "Collect Baneful Hearts by defeating Hellborne during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Shards of the Fiends",
            "Collect Scattered Prisms, found primarily from defeating World Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Stem the Tide",
            "Defeat Monsters while at Max Threat Level during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ],
          [
            "The Long Howl",
            "Complete Iron Wolf Events found during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Alpha Member",
            "Increase your Wolf's Honor Rank to 15 by battling evil in Helltide zones",
            "ðŸ’€",
            ""
          ],
          [
            "Ancient Craft",
            "Temper Affixes onto Ancestral Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Damnation's Downfall",
            "Defeat each of the 5 Helltide Commanders while using the Profane Mindcage during Helltides, summoned after completing Helltide Events",
            "ðŸ’€",
            ""
          ],
          [
            "Form and Function",
            "Upgrade Gear by adding Sockets to them at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat Echo of Varshan in Nightmare, summoned beneath the Tree of Whispers with materials from Nightmare Whisper Caches",
            "ðŸ’€",
            ""
          ],
          [
            "Heir to Transcendence",
            "Equip Ancestral Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Bane",
            "Purify Seeds of Hatred obtained in Hostile areas at an Altar of Extraction",
            "ðŸ’€",
            ""
          ],
          [
            "No Mere Mortal",
            "Unlock a Legendary Paragon node after reaching level 50, through using Paragon points",
            "ðŸ’€",
            ""
          ],
          [
            "Precious Shards",
            "Salvage Ancestral Legendary items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Shock and Awe",
            "Defeat Grigoire, the Galvanic Saint in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into nightmare dungeons; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "The Gathering Fires",
            "Acquire Aberrant Cinders during Helltide in Torment",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Anguish Ignited",
            "Defeat Echo of Andariel in Torment, summoned in Kehjistan with materials from The Beast In The Ice and Lord Zir",
            "ðŸ’€",
            ""
          ],
          [
            "Anointed in Blood",
            "Reach Level 90",
            "ðŸ’€",
            ""
          ],
          [
            "Born In Torment",
            "Defeat Hellborne while using the Profane Mindcage during Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Cleaning Day",
            "Defeat 666 Monsters within 6 Minutes while using a Profane Mindcage during Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Exterminator",
            "Defeat Echo of Duriel in Torment, summoned in Kehjistan with materials from Grigoire and the Echo of Varshan",
            "ðŸ’€",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Lord Zir in Torment, summoned in Fractured Peaks with Exquisite Blood from Torment World Bosses or Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat The Beast in the Ice in Torment, summoned with Distilled Fear from Tier 30 or higher Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Heritage of Artisans",
            "Learn Recipes of Legendary rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Honing Craft",
            "Attempt to Masterwork gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts during a single Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Not All Who Wander",
            "Defeat the Seething Abomination while Bloodmarked in Hostile areas",
            "ðŸ’€",
            ""
          ],
          [
            "Preamble",
            "Complete Artificer's Tier 1 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar and activated with Runeshards",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Alpha of the Pack",
            "Increase your Wolf's Honor Rank to 18 by battling evil in Helltide zones",
            "ðŸ’€",
            ""
          ],
          [
            "Anathema",
            "Defeat the Blood Maiden while using the Profane Mindcage during Helltide in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Anguish Extinguished",
            "Use Stygian Stones to summon and defeat Tormented Echo of Andariel",
            "ðŸ’€",
            ""
          ],
          [
            "Blessed Mother Departed",
            "Defeat Echo of Lilith in Torment, remembered in Nevesk",
            "ðŸ’€",
            ""
          ],
          [
            "Delved Deep",
            "Complete Artificer's Tier 21 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar and activated with Runeshards",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Eradicator",
            "Use Stygian Stones to summon and defeat Tormented Echo of Duriel",
            "ðŸ’€",
            ""
          ],
          [
            "Glyphmaster",
            "Improve Paragon Glyphs to Rank 15 by completing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Smith",
            "Masterwork gear to Rank 8 at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat World Bosses",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 05",
    "title": "Season of the Infernal Hordes",
    "start": "6 Aug 2024",
    "end": "7 Oct 2024",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Begone Devils",
            "Defeat Demons throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Dubious Allegiance",
            "Meet with Istel in Zarbinzet and increase Mother's Gift reputation to Rank 1",
            "ðŸ’€",
            ""
          ],
          [
            "Forager",
            "Collect Bundled Herbs from Harvest Nodes, Cellars, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Into the Breach",
            "Complete a Hellbreach",
            "ðŸ’€",
            ""
          ],
          [
            "Prospector",
            "Collect Iron Chunks from salvaging Weapons and Jewelry, Mineral Nodes, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Risk and Reward",
            "Buy equipment from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Spoils of Hell",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Tanner's Apprentice",
            "Collect Rawhide from salvaging Armor, defeating Monsters, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Mettle",
            "Defeat Elite Monsters",
            "ðŸ’€",
            ""
          ],
          [
            "Tiny Clarity",
            "Upgrade your Potion to Tiny at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete World Events",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Den of Evil",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Enemy of my Enemy",
            "Increase Mother's Gift reputation to Rank 3",
            "ðŸ’€",
            ""
          ],
          [
            "Expanded Repertoire",
            "Learn Recipes of Magic rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Miracles of Alchemy",
            "Craft Elixirs at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Path to Strength",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Prelude of Doom",
            "Defeat Harbingers during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Seething Wounds",
            "Complete Hellbreaches",
            "ðŸ’€",
            ""
          ],
          [
            "Stuff of Legends",
            "Collect Veiled Crystals from salvaging gear at the Blacksmith or other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Basic Needs",
            "Temper Affixes onto Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Capable Craftsmen",
            "Learn Recipes of Rare rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Cinder Spender",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Deeper Evil Within",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Forsaken Offerings",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Gifts of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Hard Fought Victory",
            "Complete Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Hardened by Battle",
            "Reach Level 40",
            "ðŸ’€",
            ""
          ],
          [
            "Purging the Infernal",
            "Complete Hellbreaches",
            "ðŸ’€",
            ""
          ],
          [
            "The Mother's Chosen",
            "Increase Mother's Gift reputation to Rank 5",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "A Deathless Heart",
            "Defeat an Aether Fiend",
            "ðŸ’€",
            ""
          ],
          [
            "Against all Hatred",
            "Increase Mother's Gift reputation to Rank 7",
            "ðŸ’€",
            ""
          ],
          [
            "Blessing of the Strong",
            "Equip Sacred Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Grim Claim",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat Echo of Varshan in Nightmare, summoned beneath the Tree of Whispers with materials from Nightmare Whisper Caches",
            "ðŸ’€",
            ""
          ],
          [
            "Infernal Champion",
            "Enhance Infernal Compasses with Abyssal Scrolls",
            "ðŸ’€",
            ""
          ],
          [
            "Stem the Tide",
            "Defeat Monsters while at Max Threat Level during Helltide in Nightmare or higher",
            "ðŸ’€",
            ""
          ],
          [
            "The Depths of Fear",
            "Use Nightmare Sigils to empower Dungeons, and then complete them",
            "ðŸ’€",
            ""
          ],
          [
            "The Hordes Falter",
            "Defeat The Fell Council in the Infernal Hordes",
            "ðŸ’€",
            ""
          ],
          [
            "The Way Down",
            "Acquire an Infernal Compass",
            "ðŸ’€",
            ""
          ],
          [
            "Touching the Eternal",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            "https://diablo4.cc/us/Touching_the_Eternal"
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Corruption Consumed",
            "Collect Burning Aether from Hellbreaches and Infernal Hordes in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Damnation's Downfall",
            "Defeat Helltide Commanders during Helltides, summoned after completing Helltide Events",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Excommunication",
            "Defeat The Fell Council in the Infernal Hordes Tier 2",
            "ðŸ’€",
            ""
          ],
          [
            "Heir to Transcendence",
            "Equip Ancestral Legendary items in every slot",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into nightmare dungeons; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "Strip their Souls",
            "Defeat Aether Fiends, Aether Lords, and Infernal Demons",
            "ðŸ’€",
            ""
          ],
          [
            "Tempered by Hellfire",
            "Reach level 75",
            "ðŸ’€",
            ""
          ],
          [
            "This is No Dream",
            "Complete a Tier 21 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Through Bile and Brimstone",
            "Increase Mother's Gift reputation to Rank 12",
            "ðŸ’€",
            ""
          ],
          [
            "Vanquishing Hell's Best",
            "Defeat Champion Monsters in Torment",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Ancient Craft",
            "Temper Affixes onto Ancestral Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Collapsing the System",
            "Defeat any Ladder Bosses in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Death to the Wicked",
            "Defeat The Fell Council in the Infernal Hordes Tier 3",
            "ðŸ’€",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Lord Zir in Torment, summoned in Fractured Peaks with Exquisite Blood from Torment World Bosses or Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat The Beast in the Ice in Torment, summoned with Distilled Fear from Tier 31 or higher Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Holding Back the Hells",
            "Increase Mother's Gift reputation to Rank 17",
            "ðŸ’€",
            ""
          ],
          [
            "Infernal Hordes",
            "Destroy Aetheric Mass in Torment",
            "ðŸ’€",
            ""
          ],
          [
            "Preamble",
            "Complete Artificer's Tier 1 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar and activated with Runeshards",
            "ðŸ’€",
            ""
          ],
          [
            "The Brink of Madness",
            "Complete a Tier 30 or higher Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "The Gathering Fires",
            "Acquire Cinders during Helltide in Torment",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Anguish Extinguished",
            "Use Stygian Stones to summon and defeat Tormented Echo of Andariel",
            "ðŸ’€",
            ""
          ],
          [
            "Anointed Immortal",
            "Reach Level 100",
            "ðŸ’€",
            ""
          ],
          [
            "Avatar of Sanctuary's Might",
            "Equip at least 8 Ancestral Unique items simultaneously",
            "ðŸ’€",
            ""
          ],
          [
            "Become the Weapon",
            "Increase Mother's Gift reputation to Rank 20",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Eradicator",
            "Use Stygian Stones to summon and defeat Tormented Echo of Duriel",
            "ðŸ’€",
            ""
          ],
          [
            "Glyphmaster",
            "Improve Paragon Glyphs to Rank 15 by completing Nightmare Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Smith",
            "Masterwork gear to Rank 8 at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Infernal Challenger",
            "Enhance Infernal Compasses to Tier 8 with Abyssal Scrolls",
            "ðŸ’€",
            ""
          ],
          [
            "May they Burn Forever",
            "Defeat The Fell Council in the Infernal Hordes Tier 6",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat World Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Unholy Coffers",
            "Open a Greater Spoils of Hell chest after defeating The Fell Council in the Infernal Hordes",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 06",
    "title": "Season of Hatred Rising",
    "start": "8 Oct 2024",
    "end": "21 Jan 2025",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Creeping Hatred",
            "Speak with Crusader Damond in Zarbinzet and increase your standing with the Zakarum Remnants to Rank 1",
            "ðŸ’€",
            ""
          ],
          [
            "Den of Evil",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Forager",
            "Collect Bundled Herbs from Harvest Nodes, Cellars, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Fragrant Find",
            "Collect Angelbreath from Harvest Nodes, Cellar Mastery, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Prospector",
            "Collect Iron Chunks from salvaging Weapons and Jewelry, Mineral Nodes, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Spoils of Hell",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Tiny Clarity",
            "Upgrade your Potion to Tiny at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete World Events",
            "ðŸ’€",
            ""
          ],
          [
            "Wake of Chaos",
            "Slay minions summoned by the Realmwalker",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete a Cellar",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "A Sliver of Light",
            "Increase your standing with the Zakarum Remnants to Rank 3",
            "ðŸ’€",
            ""
          ],
          [
            "Blood from the Stone",
            "Defeat Bloodbound Guardians summoned by the Realmwalker",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "Expanded Repertoire",
            "Learn Recipes of Magic rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Harder Than They Look",
            "Defeat Monsters in Hard or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Notarized Nuisance",
            "Increase your Threat Level to Max by defeating monsters during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Power in Hate",
            "Collect Seething Opals, found in Seething Realms opened by slaying the Realmwalker",
            "ðŸ’€",
            ""
          ],
          [
            "Risk and Reward",
            "Buy equipment from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Twilight Dream",
            "Acquire a Nightmare Dungeon Sigil",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "A Slight Challenge",
            "Defeat Monsters in Expert or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Basic Needs",
            "Temper Affixes onto Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Damnation's Downfall",
            "Defeat Helltide Commanders during Helltides, summoned after completing Helltide Events",
            "ðŸ’€",
            ""
          ],
          [
            "Deeper Evil Within",
            "Complete any Dungeon found on your Map",
            "ðŸ’€",
            ""
          ],
          [
            "Ember of Faith",
            "Increase your standing with the Zakarum Remnants to Rank 5",
            "ðŸ’€",
            ""
          ],
          [
            "Forsaken Offerings",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Gifts of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons or salvaging Legendary items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Miracles of Alchemy",
            "Craft Elixirs at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Pilgrimage of Nightmares",
            "Complete a Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "The Scorned",
            "Defeat Scorned Heroes found in the Seething Realm",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Anathema",
            "Defeat the Blood Maiden summoned during Helltide with Baneful Hearts in Penitent or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Beginning of the End",
            "Reach Level 60",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Hard Fought Victory",
            "Complete Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Light of the Zakarum",
            "Increase your standing with the Zakarum Remnants to Rank 8",
            "ðŸ’€",
            ""
          ],
          [
            "Oodles of Opals",
            "Collect Seething Opals, found in Seething Realms opened by slaying the Realmwalker",
            "ðŸ’€",
            ""
          ],
          [
            "Penitential Path",
            "Defeat Monsters in Penitent or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Preamble",
            "Complete Artificer's Tier 1 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar and activated with Artificer's Stones",
            "ðŸ’€",
            ""
          ],
          [
            "The Harder They Fall",
            "Defeat the Realmwalker in Penitent or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Unwanted Visitors",
            "Slay minions summoned by the Realmwalker in Penitent or higher",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Akarat's Blessing",
            "Increase your standing with the Zakarum Remnants to Rank 12",
            "ðŸ’€",
            ""
          ],
          [
            "Alternative Method",
            "Collect Obducite from Infernal Hordes",
            "ðŸ’€",
            ""
          ],
          [
            "Broken Vessels",
            "Defeat Scorned Heroes found in the Seething Realm, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Cusp of Power",
            "Have 25 Paragon Points spent",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons or salvaging Legendary items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Form and Function",
            "Upgrade Gear by adding Sockets to them at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Glyph Expert",
            "Improve Paragon Glyphs to Rank 15 by running The Pit",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat Tormented Echo of Varshan, summoned within the Malignant Burrow beneath The Tree of Whispers with Malignant Hearts, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Nightmare",
            "Complete Nightmare Dungeons in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Shards of the Fiends",
            "Collect Scattered Prisms, found primarily from defeating World Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Shock and Awe",
            "Defeat Tormented Echo of Grigoire, The Galvanic Saint, summoned within the Hall of the Penitent in central Dry Steppes with Living Steel, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into The Pit; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "Tormented Threat",
            "Defeat Monsters in Torment I or higher",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "A Taste for Hatred",
            "Consume Seething Opals acquired from completing the Realm Walker Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Ancient Craft",
            "Temper Affixes onto Ancestral Gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Born In Torment",
            "Defeat Hellborne during Helltide in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Champion's Challenge",
            "Defeat Monsters in Torment II or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Tormented Echo of Lord Zir, summoned within the Ancient's Seat in The Darkened Way with Exquisite Blood, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat Tormented Echo of The Beast in the Ice, summoned within the Glacial Fissure in the Fractured Peaks with Distilled Fear, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Heritage of Artisans",
            "Learn Recipes of Legendary rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Honing Craft",
            "Attempt to Masterwork gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "No Mere Mortal",
            "Unlock a Legendary Paragon node after reaching level 60, through using Paragon points",
            "ðŸ’€",
            ""
          ],
          [
            "Precious Shards",
            "Salvage Ancestral Legendary items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Unholy Coffers",
            "Open a Greater Spoils of Hell chest after defeating The Fell Council in the Infernal Hordes",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Anguish Extinguished",
            "Defeat Tormented Echo of Andariel, Maiden of Anguish, summoned within the Hanged Man's Hall in Kehjistan with Sandscorched Shackles and Pincushioned Doll, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Arduous Task",
            "Complete Artificer's Tier 50 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar and activated with Artificer's Stones",
            "ðŸ’€",
            ""
          ],
          [
            "Avatar of Sanctuary's Might",
            "Equip at least 8 Ancestral Unique items simultaneously",
            "ðŸ’€",
            ""
          ],
          [
            "Collapsing the System",
            "Defeat any Ladder Boss, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Dangerous Confrontation",
            "Defeat Monsters in Torment III or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Eradicator",
            "Defeat Tormented Echo of Duriel, Maggot King, summoned within the Gaping Crevasse in southern Kehjistan with Mucus-Slick Egg and Shard of Agony, in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Glyphmaster",
            "Improve Paragon Glyphs to Rank 45 by running The Pit",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Smith",
            "Masterwork gear to Rank 8 at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Preeminence",
            "Reach Paragon Level 100",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat World Bosses",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 07",
    "title": "Season of Witchcraft",
    "start": "21 Jan 2025",
    "end": "29 Apr 2025",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "A Witch's Debt",
            "Speak with Gelena near the Tree of Whispers and increase standing with The Coven to Rank 1 by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter I",
            "The Season Journey will help guide you through the game and reward you along the way. Each objective completed gives Favor to progress the Battle Pass. Get out there and slay some demons!",
            "",
            ""
          ],
          [
            "Deafening Whispers",
            "Complete Whispers, available on your Map after unlocking the Tree of Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Forager",
            "Collect Bundled Herbs from Harvest Nodes, Cellars, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "In the Back Pocket",
            "Discover the Armory to save and access builds",
            "ðŸ’€",
            ""
          ],
          [
            "Just a Sip",
            "Upgrade your Potion to Tiny at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Prospector",
            "Collect Iron Chunks from salvaging Weapons and Jewelry, Mineral Nodes, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Spoils of Hell",
            "Open Tortured Gifts during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Tanner's Apprentice",
            "Collect Rawhide from salvaging Armor, defeating Monsters, or various other sources throughout Sanctuary",
            "ðŸ’€",
            ""
          ],
          [
            "Trinkets from the Nest",
            "Obtain Caches from the Raven during a Headhunt by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Trouble in the Wilds",
            "Complete World Events",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran of Ashes",
            "Acquire Aberrant Cinders during Helltide",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "A Master at Work",
            "Complete World Events with Mastery",
            "ðŸ’€",
            ""
          ],
          [
            "Capable Craftsmen",
            "Learn Recipes of Rare rarity or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter II",
            "Continue your journey. Secure strongholds to gain access to new waypoints and dungeons. Complete cellars and dungeons for resources, and gear to increase your power. Keep your elixirs stocked and mind your gems.",
            "",
            ""
          ],
          [
            "In Service to the Tree",
            "Increase your standing with The Coven to Rank 3",
            "ðŸ’€",
            ""
          ],
          [
            "Notarized Nuisance",
            "Increase your Threat Level to Max by defeating monsters during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Pilgrimage of Nightmares",
            "Complete a Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Prelude of Doom",
            "Defeat Harbingers during Helltide",
            "ðŸ’€",
            ""
          ],
          [
            "Risk and Reward",
            "Buy equipment from the Purveyor of Curiosities",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Clear a Stronghold",
            "ðŸ’€",
            ""
          ],
          [
            "Taste of Power",
            "Collect Witch Powers from any Altar of Witchcraft found near the Tree of Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Mettle",
            "Defeat Elite Monsters",
            "ðŸ’€",
            ""
          ],
          [
            "Twilight Dream",
            "Acquire a Nightmare Dungeon Sigil",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Band of Killers",
            "Defeat a World Boss while in a party",
            "ðŸ’€",
            ""
          ],
          [
            "Basic Needs",
            "Temper Affixes onto gear at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Carve Out the Necrosis",
            "Defeat Thralls of Rot which can be found during Headhunts or in Rootholds",
            "ðŸ’€",
            ""
          ],
          [
            "Champion of the Lost",
            "Clear Strongholds",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter III",
            "Reach greater heights. Upgrade your gear, indulge in curiosities, achieve mastery, stockpile survival tools, and fight the largest monsters in Sanctuary. From here, your journey becomes ever more challenging.",
            "",
            ""
          ],
          [
            "Confront the Creature",
            "Defeat the Blood Maiden summoned during Helltide with Baneful Hearts",
            "ðŸ’€",
            ""
          ],
          [
            "Forsaken Offerings",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "Gifts of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons",
            "ðŸ’€",
            ""
          ],
          [
            "Hard Fought Victory",
            "Complete Legion Events",
            "ðŸ’€",
            ""
          ],
          [
            "Miracles of Alchemy",
            "Craft Elixirs at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Rot Cleanser",
            "Use Whispering Wood to complete Rootholds",
            "ðŸ’€",
            ""
          ],
          [
            "Sacrificial Blade",
            "Increase your standing with The Coven to Rank 5",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Born In Torment",
            "Defeat Hellborne spawned by reaching Max Threat Level during Helltide in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Ceremonial Smoke",
            "Craft Incense at the Alchemist",
            "ðŸ’€",
            ""
          ],
          [
            "Chapter IV",
            "Ready yourself and venture into the most dangerous places of all - the more hellish shadows of the world, places where Mephisto's hatred has left lingering traces. Enter the nightmare.",
            "",
            ""
          ],
          [
            "Damnation's Downfall",
            "Defeat Helltide Commanders during Helltides, summoned after completing Helltide Events",
            "ðŸ’€",
            ""
          ],
          [
            "Endless Nightmares",
            "Complete a Nightmare Dungeon",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Blood",
            "Craft a Blacksmith Cache at the Blacksmith after reaching Level 60",
            "ðŸ’€",
            ""
          ],
          [
            "Form and Function",
            "Upgrade gear by adding Sockets at the Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Gifts of the Tree",
            "Obtain Caches from the Tree of Whispers by completing Whispers",
            "ðŸ’€",
            ""
          ],
          [
            "In the Eyes of the Coven",
            "Increase your standing with The Coven to Rank 8",
            "ðŸ’€",
            ""
          ],
          [
            "Penitential Path",
            "Defeat Monsters in Penitent or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Power Primordial",
            "Upgrade Witchcraft powers to Rank 10 through the Seasonal Powers Panel",
            "ðŸ’€",
            ""
          ],
          [
            "Strength in Numbers",
            "Complete Legion Events while in a Party",
            "ðŸ’€",
            ""
          ],
          [
            "Third Eye Open",
            "Consume Draught of Whispers to increase the likelihood of encountering Forgotten Altars and Fugitive Heads",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "A Tortured Gamble",
            "Open Tortured Gifts of Mysteries during Helltide in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Cultivate Fear",
            "Collect Obducite from such sources as Nightmare Dungeons or Infernal Hordes",
            "ðŸ’€",
            ""
          ],
          [
            "Finder of Secrets",
            "Find a Forgotten Altar",
            "ðŸ’€",
            ""
          ],
          [
            "Guilt",
            "Defeat Tormented Echo of Varshan, summoned within the Malignant Burrow beneath The Tree of Whispers with Malignant Hearts, on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Headhunter",
            "Collect Fugitive Heads during Headhunts",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Nightmare",
            "Complete Nightmare Dungeons in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "No Mere Mortal",
            "Unlock a Legendary Paragon node after reaching level 60, through using Paragon points",
            "ðŸ’€",
            ""
          ],
          [
            "Preamble",
            "Complete Artificer's Tier 20 or higher in The Pit of the Artificer located in Cerrigar",
            "ðŸ’€",
            ""
          ],
          [
            "Precious Shards",
            "Salvage Ancestral Legendary items at the Blacksmith or Jeweler",
            "ðŸ’€",
            ""
          ],
          [
            "Rite Keeper",
            "Increase your standing with The Coven to Rank 15",
            "ðŸ’€",
            ""
          ],
          [
            "Shards of the Fiends",
            "Collect Scattered Prisms, found primarily from defeating World Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Shock and Awe",
            "Defeat Tormented Echo of Grigoire, The Galvanic Saint, summoned within the Hall of the Penitent in central Dry Steppes with Living Steel, on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Slayer",
            "You are now inarguably a paragon. Strengthen your glyphs through ventures into The Pit; continue to upgrade your legendary items; venture into places where Hell itself intrudes upon Sanctuary. You can handle it.",
            "",
            ""
          ],
          [
            "The Hordes Falter",
            "Defeat the Fell Council in the Infernal Hordes on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Transfer of Power",
            "Imprint an Aspect onto Gear at the Occultist",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Champion",
            "At this point, you know how to get stronger, and what challenges lie in store for you. Can you overcome them?",
            "",
            ""
          ],
          [
            "Champion's Challenge",
            "Defeat Monsters on Torment II or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Coordinated Kill",
            "While in a Party, defeat Lair Bosses",
            "ðŸ’€",
            ""
          ],
          [
            "Drink Deep from the Chalice",
            "Upgrade Witchcraft powers to Rank 20 through the Seasonal Powers Panel",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of the Ancients",
            "Unlock Aspects in the Codex of Power, such as through completing Dungeons or salvaging Legendary items at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Forgiveness",
            "Defeat Tormented Echo of Lord Zir, summoned within the Ancient's Seat in The Darkened Way with Exquisite Blood, on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Glyph Expert",
            "Improve Paragon Glyphs to Rank 15 by completing The Pit",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Ice",
            "Defeat Tormented Echo of The Beast in the Ice, summoned within the Glacial Fissure in the Fractured Peaks with Distilled Fear, on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Smith",
            "Masterwork gear to Rank 5 at the Blacksmith",
            "ðŸ’€",
            ""
          ],
          [
            "Preeminence",
            "Reach Paragon Level 100",
            "ðŸ’€",
            ""
          ],
          [
            "Thorn in Hell",
            "Defeat Monsters while at Max Threat Level during Helltide, on Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Unholy Coffers",
            "Open a Greater Spoils of Hell chest after defeating The Fell Council in the Infernal Hordes",
            "ðŸ’€",
            ""
          ],
          [
            "Warbringer's Wealth",
            "Craft 10 Occult Gems learned from Grimoires",
            "ðŸ’€",
            ""
          ],
          [
            "Warden of the Swamp",
            "Increase your standing with The Coven to Rank 20",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Assassin's List",
            "Defeat 5 Lair Bosses within 5 minutes in Torment I or higher",
            "ðŸ’€",
            ""
          ],
          [
            "Bloodstained Hoard",
            "Collect 750 Aether in a single run of the Infernal Hordes in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Destroyer",
            "Complete your Paragon journey. Defeat the most challenging foes. Fully immerse yourself in the ordeals you face.",
            "",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 250 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Root Pulverizer",
            "Activate 2 Legendary Ceremony Shrines within a single Roothold in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Roots Ablaze",
            "Open 25 Exposed Roots within 15 minutes during Headhunts in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Silencer",
            "Complete 5 Whispers within 15 minutes during Headhunts in Torment IV",
            "ðŸ’€",
            ""
          ],
          [
            "Triumph of the Tormented",
            "Defeat 666 Monsters in Torment IV without dying",
            "ðŸ’€",
            ""
          ],
          [
            "Waking Horrors",
            "Defeat 50 Elite Monsters while in Nightmare Dungeons in Torment IV without dying",
            "ðŸ’€",
            ""
          ],
          [
            "With Sand to Spare",
            "Complete Artificer's Tier 75 or higher in The Pit of the Artificer, with more than 5 minutes remaining",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 08",
    "title": "Belial's Return",
    "start": "29 Apr 2025",
    "end": "1 Jul 2025",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "A Taste of What's to Come",
            "Defeat various Monsters around Sanctuary in Hard or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lies and Illusions",
            "Grow more powerful by stealing Boss powers and defeating Illusions.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alchemy",
            "Gather the necessary resources to brew powerful Elixirs and Health Potions.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Rising Through the Ranks",
            "Become a formidable opponent by Imprinting gear with Aspects of Power.",
            "ðŸ’€",
            ""
          ],
          [
            "Sharpest Tool in the Shed",
            "Learn Tempering Recipes and Temper your gear at the Blacksmith to increase your Power.",
            "ðŸ’€",
            ""
          ],
          [
            "Uninvited Guests",
            "Gain power as you repel Belial's Incursions.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Pretense to Power",
            "Utilize Gems and Paragon Points to push your power to Tormented levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Protecting the Realm",
            "Complete the following tasks during various Activities throughout Sanctuary.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Unlock Torment I in The Pit of the Artificer to access Lair bosses and steal their powers.",
            "ðŸ’€",
            ""
          ],
          [
            "What Lies Are Ahead",
            "Grow more powerful as you defend Sanctuary from the Lord of Lies.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Into The Pit",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment II.",
            "ðŸ’€",
            ""
          ],
          [
            "Master at Work",
            "Use the Blacksmith to increase your gear's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Above and Beyond",
            "Continue your journey for the ultimate power through Paragon Levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Prepare for Battle",
            "Gather yourself and confront the Lord of Lies.",
            "ðŸ’€",
            ""
          ],
          [
            "Summon and Destroy",
            "Slay these Lair Bosses, steal their powers, and use the appropriate Materials to pillage their Hoards.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Apparition Hunt",
            "Hunt down and defeat the following Apparitions in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Refined Tastes",
            "Acquire each the following Unique gear.",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment III.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Royalty",
            "Slay these Lair Bosses, steal their powers, and pillage their Hoards in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Unbound Power",
            "Establish your presence by progressing the Unveiler's Oath and further your control over Boss Powers.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Infernal Hordes",
            "Complete the following while in Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "It Has Come to This",
            "Continue your adventure at the Unveiler's Oath and test your mettle against Belial in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Live in Excess",
            "See the Jeweler and Blacksmith about crafting powerful gear Caches with your excess materials.",
            "ðŸ’€",
            ""
          ],
          [
            "Tides of Hell",
            "Complete the following tasks during Helltide in Torment III or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Bloodstained Hoard",
            "Collect 750 Aether in a single run of the Infernal Hordes in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Pinnacle Power",
            "Defeat Lilith using Belial's Eye Beams Main Boss Power in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Quit Hitting Yourself",
            "Use Boss Powers in your Main Power Slot to defeat their original owners in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Wanderer of Lies",
            "Defeat Belial, Lord of Lies using Lilith's Wind of Hate Main Boss Power in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "With Sand to Spare",
            "Complete Artificer's Tier 75 or higher in The Pit of the Artificer, with more than 5 minutes remaining.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 09",
    "title": "Sins of the Horadrim",
    "start": "1 Jul 2025",
    "end": "23 Sep 2025",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Horadric Arrival",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alchemy",
            "Gather the necessary resources to brew powerful Elixirs and Health Potions.",
            "ðŸ’€",
            ""
          ],
          [
            "Restless Slumber",
            "Become acquainted with Nightmare Dungeons by using Nightmare Sigils to reveal their location.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Fitful Sleep",
            "Delve into Nightmare Dungeons.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Apprentice",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Rising Through the Ranks",
            "Become a formidable opponent by Imprinting gear with Aspects of Power.",
            "ðŸ’€",
            ""
          ],
          [
            "Sharpest Tool in the Shed",
            "Learn Tempering Recipes and Temper your gear at the Blacksmith to increase your Power.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Fever Dreams",
            "Search for rare Sigils empowered by Horadric magic. Wield your strength in the service of Sanctuary.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Scholar",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Pretense to Power",
            "Utilize Gems and Paragon Points to push your power to Tormented levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment I.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Figments of Madness",
            "Complete the following tasks during Escalating Nightmares in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Mage",
            "Delve into Escalating Nightmares and progress the Horadric Focus while furthering your control over Horadic Spellcraft.",
            "ðŸ’€",
            ""
          ],
          [
            "Into The Pit",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment II.",
            "ðŸ’€",
            ""
          ],
          [
            "Master at Work",
            "Use the Blacksmith to increase your gear's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Summon and Destroy",
            "Summon these great beasts, defeat them, then use the appropriate Materials to open their Hoards.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Horadric Perseverance",
            "Rank your chosen Horadric Spells and explore other options for gaining Horadric Knowledge.",
            "ðŸ’€",
            ""
          ],
          [
            "Master Spellcrafter",
            "Weaken enemies by using Infusion Spells to deactivate Affixes on Monsters in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Night Terrors",
            "Complete the following tasks during Escalating Nightmares in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment III.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Royalty",
            "Summon these great beasts, defeat them, then use the appropriate Materials to open their Hoards in Torment II or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Cache Claimer",
            "Assist the Tree of Whispers and collect Bounty Caches.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Legacy",
            "Craft Horadric Jewels and expand the breadth of your power.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Live in Excess",
            "See the Jeweler and Blacksmith about crafting powerful gear Caches with your excess materials.",
            "ðŸ’€",
            ""
          ],
          [
            "Psyche's Depths",
            "Complete the following tasks during Escalating Nightmares in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tides of Hell",
            "Complete the following tasks during Helltide in Torment III or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Beastmaster's Bane",
            "Defeat Astaroth before the Amalgam is resurrected in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Legacies of Hatred",
            "Defeat Astaroth while specific Affixes are active in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Mastery Maker",
            "Complete 5 Local Events with Mastery in 30 minutes in Torment IV. (Time starts when first event is completed with Mastery.)",
            "ðŸ’€",
            ""
          ],
          [
            "Strongroom Breaker",
            "During a single Horadric Strongroom, reach Attunement V* in Torment IV*.",
            "ðŸ’€",
            ""
          ],
          [
            "Visions of Pain",
            "Complete a run of Escalating Nightmares in less than 10 minutes in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "With Sand to Spare",
            "Complete Artificer's Tier 70 or higher in The Pit of the Artificer, with more than 5 minutes remaining.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 10",
    "title": "Season of Infernal Chaos",
    "start": "23 Sep 2025",
    "end": "12 Dec 2025",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Potent Alchemy",
            "Gather the necessary resources to brew powerful Elixirs and Health Potions.",
            "ðŸ’€",
            ""
          ],
          [
            "Tides of Chaos",
            "Complete the following tasks during Helltides.",
            "ðŸ’€",
            ""
          ],
          [
            "Viz-Jaq'taar Initiation",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Chaos Rises",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Chaotic Murmurs",
            "Complete the following tasks to appease the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Rising Through the Ranks",
            "Become a formidable opponent by Imprinting gear with Aspects of Power.",
            "ðŸ’€",
            ""
          ],
          [
            "Sharpest Tool in the Shed",
            "Learn Tempering Recipes and Temper your gear at the Blacksmith to increase your Power.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Fleeting Hordes",
            "Face the Hordes of Hell and complete the following.",
            "ðŸ’€",
            ""
          ],
          [
            "Infiltrated Dreams",
            "Use Sigils to delve deep into Nightmare Dungeons and complete the following tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Passage into Pandemonium",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Pretense to Power",
            "Utilize Gems and Paragon Points to push your power to Tormented levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment I.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Gate to Hell",
            "Enter the Infernal Hordes and complete the following.",
            "ðŸ’€",
            ""
          ],
          [
            "Harbinger of Discord",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Into The Pit",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment II.",
            "ðŸ’€",
            ""
          ],
          [
            "Master at Work",
            "Use the Blacksmith to increase your gear's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Summon and Destroy",
            "Summon these great beasts, defeat them, then use the appropriate Materials to open their Hoards.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Bloody Warlord",
            "Face the Hordes of Hell and complete the following during Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Mesmerizing Mayhem",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Reciprocal Chaos",
            "Defeat Chaos Monsters to earn unique powers and demonstrate your mastery with them in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment III.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Royalty",
            "Summon these great beasts, defeat them, then use the appropriate Materials to open their Hoards in Torment II or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Chaos of Hell",
            "Complete the following tasks during Helltide in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Push the limits of your Power in The Pit of the Artificer to unlock Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Live in Excess",
            "See the Jeweler and Blacksmith about crafting powerful gear Caches with your excess materials.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Face the Hordes of Hell and complete the following during Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Protecting the Realm",
            "Complete the following tasks during various Activities throughout Sanctuary in Torment III.",
            "ðŸ’€",
            ""
          ],
          [
            "Rifted Out of Madness",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Bloodstained Chaos",
            "While wearing Chaos Armor, collect 1000 Aether in a single run of the Infernal Hordes in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Chaos in Hell",
            "While wearing Chaos Armor, defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Entropy",
            "While wearing Chaos Armor, close 15 Chaos Rifts in the Overworld within 30 minutes in Torment IV. (Time starts when first Chaos Rift is Closed.)",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Mastery Maker",
            "Complete 5 Local Events with Mastery in 30 minutes in Torment IV. (Time starts when first event is completed with Mastery.)",
            "ðŸ’€",
            ""
          ],
          [
            "Pinnacle of Chaos",
            "While wearing Chaos Armor, defeat Lilith in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "With Sand to Spare",
            "Complete Artificer's Tier 70 or higher in The Pit of the Artificer, with more than 5 minutes remaining.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 11",
    "title": "Season of Divine Intervention",
    "start": "12 Dec 2025",
    "end": "11 Mar 2026",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Corruption from Within",
            "The presence of Andariel, Maiden of Anguish has been felt in the Kurast Undercity. Complete a run of the Kurast Undercity and see if the rumors are true.",
            "ðŸ’€",
            ""
          ],
          [
            "Divine Intervention",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Divine Salutations",
            "The four Lesser Evils have invaded Sanctuary. Travel through Helltides, the Kurast Undercity, The Pit of the Artificer and the Fields of Desecration to expel their presence. Take this boon to begin your journey!",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Sanctuary",
            "Utilize a Blacksmith's services in any major Town to repurpose gear and enhance their qualities.",
            "ðŸ’€",
            ""
          ],
          [
            "Herald of Pain",
            "Defeat Duriel, Lord of Pain summoned during Helltide with Baneful Hearts on Hard difficulty or higher. Change difficulty at the Select Difficulty statue located in major towns.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank I",
            "Complete Vault of the Crucible (Monster Lv. 30 - Hard) to earn rewards and unlock access to Rank II.",
            "",
            ""
          ],
          [
            "Righteous Path",
            "May the light guide you to take the path less traveled. Complete the \"Call of the Paladin\" Quest then speak with the Paladin Justelle near the Amber Sand in Kehjistan and complete the \"Path of the Paladin\" Side Quest.",
            "ðŸ’€",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer Strongholds to reclaim the area from evil.",
            "ðŸ’€",
            ""
          ],
          [
            "Surging Tides",
            "The presence of Duriel, Lord of Pain has been felt during Helltides. Open Tortured Gifts while searching the area for evidence of the Lesser Evil's invasion.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Descend into Madness",
            "Use Nightmare Sigils and complete Nightmare Dungeons on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Fate",
            "Obtain 3 Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Expertly Executed",
            "Defeat 50 monsters within 10 seconds on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Fields of Desecration",
            "Defeat Azmodan, Lord of Sin at the Fields of Desecration on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Hadriel's Blessings",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Invading Forces",
            "Hunt down and defeat the Lesser Evils' minions. Defeat monsters with the Infested, Illusory, Anguished Souls or Sinful Torment Affix on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alterations",
            "Visit an Occultist in any major Town, they can bestow items with magical properties and craft keys to nightmarish hellscapes.",
            "ðŸ’€",
            "https://dotesports.com/diablo/news/all-diablo-4-trophies-and-achievements"
          ],
          [
            "Proficient Ally",
            "Complete World Events with Mastery on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank II",
            "Complete Hellish Descent (Monster Lv. 50 - Penitent) to earn rewards and unlock access to Rank III.",
            "",
            ""
          ],
          [
            "Rune Linguistics",
            "Search for Runes in the Kurast Undercity or around Sanctuary, then socket a Rune of Ritual and a Rune of Invocation on an item to create a Runeword.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "A Blessing in Disguise",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Artisan's Touch",
            "Contact a Jeweler in any major Town and use them to add a Socket to an Item.",
            "ðŸ’€",
            ""
          ],
          [
            "Awaiting Torment",
            "Complete Artificer's Tier 7 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar.",
            "ðŸ’€",
            ""
          ],
          [
            "Commander in Sin",
            "Hunt down and defeat a Helltide Commander during a Helltide in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Pang of the Hunt",
            "Defeat Pangs of Duriel during Helltides on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Pit of Lies",
            "Defeat Belial, Lord of Lies in Artificer's Tier 10 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank III",
            "Complete Enclave of Darkness (Monster Lv. Pit Tier 15 - Torment I) to earn rewards and unlock access to Rank IV.",
            "",
            ""
          ],
          [
            "Sanctuary's Hero",
            "Complete a Legion Event on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Luck",
            "Come, come! Take a chance to earn Rare and Legendary Gear from a Purveyor of Curiosities! Always in-stock but may never drop!",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete Cellars on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "World in Sin",
            "The presence of Azmodan, Lord of Sin has been felt during World Boss Events. Investigate these events and defeat a World Boss on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Beasts Beneath",
            "Summon these great beasts, defeat them, then use the appropriate materials to open their Hoards.",
            "ðŸ’€",
            ""
          ],
          [
            "Bloody Warlord",
            "Defeat Bartuc, Lord of Chaos during the Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Contracted Courage",
            "Level up any Mercenary to Level 10.",
            "",
            ""
          ],
          [
            "Finely Attuned",
            "Complete a run of the Kurast Undercity with Max Attunement in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Facet",
            "Contact a Jeweler in any major Town to craft Flawless Gems to enhance your gear.",
            "ðŸ’€",
            ""
          ],
          [
            "Gate to Hell",
            "Face the Hordes of Hell and collect Aether during Infernal Hordes in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater Hoard",
            "Use Corrupted Tongues of Azmodan to open Azmodan's Hoard after defeating Azmodan, Lord of Sin during a World Event in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Into The Pit",
            "Dive deeper into The Pit and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Judgement Unleashed",
            "Defeat Tormented Echo of Urivar, summoned within the Fields of Judgement and use Judicator's Masks to open Urivar's Hoard.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser Corruption",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Unleashed",
            "Continue your journey for the ultimate power through Paragon Levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IV",
            "Complete Den of the Apostate (Monster Lv. Pit Tier 30 - Torment II) to earn rewards and unlock access to Rank V.",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Deceiver's Tower",
            "Defeat Belial, Lord of Lies summoned in Artificer's Tier 40 or higher within The Pit, located at the Artificer's Obelisk in Cerrigar.",
            "",
            ""
          ],
          [
            "Divine Powers",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Denied",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use Abhorrent Hearts to open the Harbinger of Hatred's Hoard in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser than Evil",
            "Summon these great beasts, defeat them, then use the appropriate materials to open their Hoards in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Liar Boss",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment II or higher.",
            "",
            ""
          ],
          [
            "Master of the Forge",
            "Use a Blacksmith to increase your gear's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Corrupted",
            "Defeat Hollows in Nahantu while in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Myiasis Preventative",
            "Defeat 10 Afflicted Maggots without getting Infected in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank V",
            "Complete Breach of Sins (Monster Lv. Pit Tier 45 - Torment III) to earn rewards and unlock access to Rank VI.",
            "",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Dive deeper into The Pit and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Beck and Call",
            "Defeat Azmodan, Lord of Sin at the Fields of Desecration summoned through each of the Lesser Evil's Altars in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Enticing Offerings",
            "Face the Hordes of Hell and complete the following during Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater of Two Evils",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell Pangs",
            "Defeat 150 Monsters before the Pang of Duriel's arrival after increasing your Threat Level to Max in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Secrets",
            "Reach Attunement III while in a Horadic Strongroom in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Fever",
            "Delve into Nightmare Dungeons in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Beyond Comprehension",
            "Masterwork gear to upgrade its Quality to 25 at a Blacksmith.",
            "ðŸ’€",
            ""
          ],
          [
            "Precursor of Might",
            "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VI",
            "Complete Pit Tier 60 in The Pit of the Artificer to earn rewards and unlock access to Rank VII.",
            "",
            ""
          ],
          [
            "Swift Whisperers",
            "Complete 5 Whispers within 15 minutes in Torment IV.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Bane of Astaroth",
            "Defeat Astaroth and the Amalgam of Rage in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Darkness to Dawn",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Den of Dread",
            "There is no time to savor our victories. Defeat 6 Lair Bosses within 6 minutes in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Grand Shimmer",
            "Contact a Jeweler in any major Town about crafting powerful socketables and caches with your excess materials.",
            "ðŸ’€",
            ""
          ],
          [
            "Irrefutable Power",
            "Sanctify any Ancestral items.",
            "ðŸ’€",
            ""
          ],
          [
            "Lords of Nothing",
            "Defeat all the Lesser Evils in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Monster Mash",
            "Defeat 6,666 Elite or Champion Monsters in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VII",
            "Complete Pit Tier 75 in The Pit of the Artificer to conquer the Season of Divine Intervention and earn your Gilded Laurels.",
            "",
            ""
          ],
          [
            "Unyielding Ascent",
            "Reach Paragon Level 250.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 12",
    "title": "Season of Slaughter",
    "start": "11 Mar 2026",
    "end": "28 Apr 2026",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "A Butcher's Tithing",
            "Transform into The Butcher during Helltides with a Meaty Offering, which can be found in Tortured Gifts, at the Shrine of Slaughter and complete the following tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption from Within",
            "Complete a Kurast Undercity run.",
            "ðŸ’€",
            ""
          ],
          [
            "Creator of Carnage",
            "Defeat 100 Monsters in succession to reach Kill Streak Tier: Carnage",
            "ðŸ’€",
            ""
          ],
          [
            "Deafening Whispers",
            "Complete Whispers, available on your Map after unlocking the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Sanctuary",
            "Utilize a Blacksmith's services in any major Town to repurpose gear and enhance their qualities.",
            "ðŸ’€",
            ""
          ],
          [
            "Hastily Butchered",
            "Defeat 200 monsters within 60 seconds as the Butcher on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Mangled Message",
            "The scent of blood lingers throughout Sanctuary. Transform into The Butcher and rampage through Helltides with the Shrine of Slaughter, decimate the Fields of Hatred during the Ceremony of Slaughter (PvP) and wreak havoc in Slaughterhouses. Utilize Rampage, Feast and Hunger Affixes on Bloodied Items to gain their effects during Kill Streaks.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank I",
            "Complete Vault of the Crucible (Monster Lv. 30 - Hard) to earn rewards and unlock access to Rank II.",
            "",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer Strongholds to reclaim the area from evil.",
            "ðŸ’€",
            ""
          ],
          [
            "Stranger's Request",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Bloodied Provisions",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Brutal Purge",
            "Defeat 100 Monsters in succession to reach Kill Streak Tier: Carnage on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Descend into Madness",
            "Use Nightmare Sigils and complete Nightmare Dungeons on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Fate",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Expertly Butchered",
            "Defeat 225 monsters within 60 seconds as the Butcher on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alterations",
            "Visit an Occultist in any major Town, they can bestow items with magical properties and craft keys to nightmarish hellscapes.",
            "ðŸ’€",
            "https://dotesports.com/diablo/news/all-diablo-4-trophies-and-achievements"
          ],
          [
            "Proficient Ally",
            "Complete World Events with Mastery on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank II",
            "Complete Hellish Descent (Monster Lv. 50 - Penitent) to earn rewards and unlock access to Rank III.",
            "",
            ""
          ],
          [
            "Rune Linguistics",
            "Search for Runes in the Kurast Undercity or around Sanctuary, then socket a Rune of Ritual and a Rune of Invocation on an item to create a Runeword.",
            "ðŸ’€",
            ""
          ],
          [
            "Scorched Sanctuary",
            "The Iron Wolves need your assistance to defend Sanctuary from Hell's invasion. Complete the following during Helltides on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Slaughterhouse",
            "Complete Slaughterhouses",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Artisan's Touch",
            "Contact a Jeweler in any major Town and use them to add a Socket to an Item.",
            "ðŸ’€",
            ""
          ],
          [
            "Awaiting Torment",
            "Complete Artificer's Tier 7 or higher in The Pit, located at the Artificer's Obelisk in Cerrigar.",
            "ðŸ’€",
            ""
          ],
          [
            "Kill Those Who Wander",
            "Defeat Wanderers while in Slaughterhouses",
            "ðŸ’€",
            ""
          ],
          [
            "Medium Rare",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Merciful Penitence",
            "Defeat 100 Monsters in succession to reach Kill Streak Tier: Carnage on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank III",
            "Complete Enclave of Darkness (Monster Lv. Pit Tier 15 - Torment I) to earn rewards and unlock access to Rank IV.",
            "",
            ""
          ],
          [
            "Sanctuary's Hero",
            "Complete a Legion Event on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Luck",
            "Come, come! Take a chance to earn Rare and Legendary Gear from a Purveyor of Curiosities! Always in-stock but may never drop!",
            "ðŸ’€",
            ""
          ],
          [
            "Tormently Butchered",
            "Defeat 250 monsters within 60 seconds as the Butcher in Torment I difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "What Lurks Below",
            "Complete Cellars on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Whispers of Hatred",
            "Enter the Fields of Hatred and complete Whispers on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Beasts Beneath",
            "Summon these great beasts, defeat them, then use the appropriate materials to open their Hoards.",
            "ðŸ’€",
            ""
          ],
          [
            "Blood Meal",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Blood Soaked Fields",
            "Defeat Monsters in the Fields of Hatred as The Butcher in Torment II or higher difficulty.",
            "ðŸ’€",
            ""
          ],
          [
            "Bloodied Smudge",
            "Defeat 250 Monsters in succession to reach a Kill Streak Tier: Devastation in Torment I difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Brink of Darkness",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Butcher of Butchers",
            "Defeat Butchers in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Contracted Courage",
            "Level up any Mercenary to Level 3.",
            "",
            ""
          ],
          [
            "Finely Attuned",
            "Complete a run of the Kurast Undercity with Max Attunement in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Facet",
            "Contact a Jeweler in any major Town to craft Flawless Gems to enhance your gear.",
            "ðŸ’€",
            ""
          ],
          [
            "Friends and Foes",
            "Complete the Ceremony of Slaughter (PvP) in the Fields of Hatred in Torment I difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Gate to Hell",
            "Face the Hordes of Hell and collect Aether during Infernal Hordes in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Into The Pit",
            "Dive deeper into The Pit and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Judgement Unleashed",
            "Defeat Tormented Echo of Urivar, summoned within the Fields of Judgement and use Judicator's Masks to open Urivar's Hoard.",
            "ðŸ’€",
            ""
          ],
          [
            "Master of the Slaughter",
            "Complete Slaughterhouses with Mastery.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Unleashed",
            "Continue your journey for the ultimate power through Paragon Levels.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IV",
            "Complete Den of the Apostate (Monster Lv. Pit Tier 30 - Torment II) to earn rewards and unlock access to Rank V.",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Bloody Lucky",
            "Gamble for Legendary or higher Bloodied Items with Kael Rills at the The Butcher shop located in Gea Kul.",
            "ðŸ’€",
            ""
          ],
          [
            "Butcher's Nightmare",
            "Defeat 10 Butchers in a single Bloodied Nightmare Dungeon in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Clean Streets",
            "Defeat 30 Wanderers in a single Slaughterhouse.",
            "ðŸ’€",
            ""
          ],
          [
            "Enticing Offerings",
            "Face the Hordes of Hell and complete the following during Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Filet-O-Flesh",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater Decimation",
            "Defeat 500 Monsters in succession to reach a Kill Streak Tier: Bloodbath in Torment II difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Denied",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use Abhorrent Hearts to open the Harbinger of Hatred's Hoard in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser than Evil",
            "Summon these great beasts, defeat them, then use the appropriate materials to open their Hoards in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Liar Boss",
            "Defeat Belial, Lord of Lies, summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment II or higher.",
            "",
            ""
          ],
          [
            "Master of the Forge",
            "Use a Blacksmith to increase your gear's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto's Corrupted",
            "Defeat Hollows in Nahantu while in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank V",
            "Defeat The Butcher and open The Butcher's Hoard in Torment III to earn rewards and unlock access to Rank VI.",
            "",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Dive deeper into The Pit and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Bloodied Horrors",
            "Defeat 50 Elite Monsters while in Bloodied Nightmare Dungeons without dying in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Bloodied Offerings",
            "Face the Bloodied Hordes of Hell and complete the following during Bloodied Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Butchered Heroes",
            "Defeat a Player in the Fields of Hatred as The Butcher in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Den of Blood",
            "Defeat 6 Bloodied Lair Bosses within 10 minutes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Fabled Power",
            "Equip an Ancestral Mythic Unique",
            "ðŸ’€",
            ""
          ],
          [
            "Fields of Hatred",
            "Not all who wander are lost..... some are on the hunt. Enter the Fields of Hatred and complete the following tasks while in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Secrets",
            "Reach Attunement III while in a Horadric Strongroom in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Fever",
            "Delve into Nightmare Dungeons in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Make this Slaughterhouse a Home",
            "Defeat 1000 Monsters in succession to reach a Kill Streak Tier: Massacre in Torment III difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Beyond Comprehension",
            "Masterwork any piece of gear to upgrade its Quality to 25 at a Blacksmith.",
            "ðŸ’€",
            ""
          ],
          [
            "Precursor of Might",
            "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VI",
            "Defeat a Bloodied Lair Boss in Torment III or higher to earn rewards and unlock access to Rank VII.",
            "",
            ""
          ],
          [
            "Reconstituted Meat Slurry",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Bane of Astaroth",
            "Defeat Astaroth and the Amalgam of Rage in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Bloodied Power",
            "Equip a Bloodied Ancestral Mythic Unique .",
            "ðŸ’€",
            ""
          ],
          [
            "Darkness to Dawn",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Monster Mash",
            "Defeat Elite or Champion Monsters in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Nonstop Slaughter",
            "Defeat over 1000 Monsters in succession to reach a Kill Streak Tier: Massacre in Torment IV difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Purified Hatred",
            "Purify Seeds of Hatred at an Altar of Extraction in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VII",
            "Defeat a Bloodied Greater Lair Boss in Torment IV to conquer the Season of Slaughter and earn your Gilded Laurels.",
            "",
            ""
          ],
          [
            "Season of Slaughter",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Slaughterhouse Massacre",
            "Defeat Wanderers while in Slaughterhouses",
            "ðŸ’€",
            ""
          ],
          [
            "Super Soaked",
            "Complete any Bloodied Activities in Torment IV.",
            "ðŸ’€",
            ""
          ],
          [
            "Unyielding Ascent",
            "Reach Paragon Level 250.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 13",
    "title": "Season of Reckoning",
    "start": "28 Apr 2026",
    "end": "30 Jun 2026",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Choose Wisely",
            "Reach Level 30 as a Paladin or Warlock.",
            "ðŸ’€",
            ""
          ],
          [
            "Contracted Courage",
            "Reach Level 3 with any Mercenary.",
            "",
            ""
          ],
          [
            "Deafening Whispers",
            "Complete Whispers, available on your Map after unlocking the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Sanctuary",
            "Visit a Blacksmith's services in any major Town to repurpose items and enhance their qualities.",
            "ðŸ’€",
            ""
          ],
          [
            "Initial Expedition",
            "Complete a Kurast Undercity run.",
            "ðŸ’€",
            ""
          ],
          [
            "Magical Wardrobe",
            "Equip a Full Set of Magic items.",
            "ðŸ’€",
            ""
          ],
          [
            "Quell the Swell",
            "Defeat Elite or Champion Monsters in Skovos.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank I",
            "Complete Lord of Hatred Campaign or complete Vault of the Crucible (Monster Lv. 30 - Hard) in the Scouring Sands of Kehjistan to earn rewards and unlock access to Rank II.",
            "",
            ""
          ],
          [
            "Trouble in Skovos",
            "Complete World Events in Skovos.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Better Together",
            "Activate a 3-piece bonus on a Charm Set",
            "ðŸ’€",
            ""
          ],
          [
            "Chosen's Path",
            "Reach Level 50 as a Paladin or Warlock.",
            "ðŸ’€",
            ""
          ],
          [
            "Confront the Creature",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Fate",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Eviction of Evil",
            "Conquer a Stronghold in Skovos.",
            "ðŸ’€",
            ""
          ],
          [
            "Finely Attuned",
            "Complete a run of the Kurast Undercity with Max Attunement on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "First Battle",
            "Complete War Plans planned in Temis on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alterations",
            "Visit an Occultist in any major Town, they can bestow items with magical properties and craft keys to nightmarish hellscapes.",
            "ðŸ’€",
            "https://dotesports.com/diablo/news/all-diablo-4-trophies-and-achievements"
          ],
          [
            "Rank II",
            "Complete Hellish Descent (Monster Lv. 60 - Penitent) in the Dismal Foothills of Hawezar to earn rewards and unlock access to Rank III.",
            "",
            ""
          ],
          [
            "Rare Fit",
            "Equip a Full Set of Rare items.",
            "ðŸ’€",
            ""
          ],
          [
            "Rune Linguistics",
            "Search for Runes in the Kurast Undercity or around Sanctuary, then socket a Rune of Ritual and a Rune of Invocation on an item to create a Runeword.",
            "ðŸ’€",
            ""
          ],
          [
            "Scorched Sanctuary",
            "Complete the following during Helltides on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Artisan's Touch",
            "Visit a Jeweler in any major Town and use them to add a Socket to an item.",
            "ðŸ’€",
            ""
          ],
          [
            "Be Prepared",
            "Open Silent Chests found around Sanctuary with Murmuring Obols.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption from Within",
            "Complete Kurast Undercity runs on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Descend into Madness",
            "Use Nightmare Sigils to enter then complete Nightmare Dungeons on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Feed'em for life",
            "Complete the quest Favor for a Favor after unlocking the action Cast Fishing Line.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Craft",
            "Use Horadric Cube Recipes",
            "ðŸ’€",
            ""
          ],
          [
            "Legendary Garb",
            "Equip a Full Set of Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Novice Strategist",
            "Reach Activity Level 2 on any two War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Proficient Ally",
            "Complete World Events with Mastery on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank III",
            "Complete Enclave of Darkness (Tier 12 - Torment I) in the Westering Lowlands of Scosglen to earn rewards and unlock access to Rank IV.",
            "",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer Strongholds to reclaim the area from evil.",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat a World Boss on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Complete Artificer's Tier 10 or higher in The Pit, located at the Artificer's Obelisk to unlock Torment I.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Aether Collector",
            "Collect 500 Aether in a single run of the Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Beasts Beneath",
            "Summon these great beasts, defeat them, then use a Lair Key to open their Hoards.",
            "ðŸ’€",
            ""
          ],
          [
            "Butcher of Butchers",
            "Defeat Butchers in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Delved Deep",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Frontline Push",
            "Complete War Plans planned in Temis in Skovos in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Gate to Hell",
            "Face the Hordes of Hell and collect Aether during the Infernal Hordes in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Ground Floor",
            "Complete Tier 18 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Judgement Unleashed",
            "Defeat Tormented Echo of Urivar, summoned within the Fields of Judgement and use a Lair Key to open Urivar's Hoard.",
            "ðŸ’€",
            ""
          ],
          [
            "Modest Offering",
            "Complete a Kurast Undercity run with Max Attunement while using a Magic Tribute in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Nightmares in Skovos",
            "Complete Nightmare Dungeons in Skovos in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Precursor of Might",
            "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Pluripotent",
            "Complete the following during Helltides in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IV",
            "Complete Den of the Apostate (Tier 18 - Torment II) in the Southern Expanse of Kehjistan to earn rewards and unlock access to Rank V.",
            "",
            ""
          ],
          [
            "Tales from the Tree",
            "Complete Whispers in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Luck",
            "Come, come! Take a chance to earn Rare and Legendary Gear from a Purveyor of Curiosities! Always in-stock but may never drop!",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Arduous Task",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Begin the Ascent",
            "Complete Tier 28 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Chaotic Offerings",
            "Complete the following during the Infernal Hordes in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Enticing Offerings",
            "Face the Hordes of Hell and complete the following during the Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Facet",
            "Visit a Jeweler in any major Town to craft Flawless Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Secrets",
            "Reach Attunement III while in a Horadric Strongroom in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Fever",
            "Delve into Nightmare Dungeons in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Master of the Forge",
            "Visit a Blacksmith to increase your item's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank V",
            "Defeat any Lair Boss in Torment IV or higher to earn rewards and unlock access to Rank VI.",
            "",
            ""
          ],
          [
            "Realm of Influence",
            "Reach Activity Level 3 on any three War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Sanctuary's Hero",
            "Complete Legion Events in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Seal of Approval",
            "Equip a Legendary Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Time Well Spent",
            "Complete Kurast Undercity runs in Torment III or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Best Friends Forever",
            "Reach Max Level with any Mercenary.",
            "",
            ""
          ],
          [
            "Continuous Climb",
            "Complete Tier 45 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Hatred",
            "Complete Tier 20 or higher during a run of Echoing Hatred.",
            "ðŸ’€",
            ""
          ],
          [
            "Fishing Trip",
            "Catch a Fish in each of the following regions.",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Collector",
            "Obtain Greater Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Refinement",
            "Add affixes to items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Beyond Comprehension",
            "Masterwork items to upgrade thier Quality to 25 at a Blacksmith.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VI",
            "Defeat any Greater Lair Boss in Torment VI or higher to earn rewards and unlock access to Rank VII.",
            "",
            ""
          ],
          [
            "Scorched Shores",
            "Complete the following during Helltides in Skovos in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Stand Your Ground",
            "Complete War Plans planned in Temis in Skovos in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Vintage Flair",
            "Equip a Full Set of Ancestral Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Willing Sacrifice",
            "Complete a Kurast Undercity run with Max Attunement while using a Rare Tribute in Torment VI or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Awaiting Torment",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Bane of Astaroth",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Battle Hardened",
            "Reach Activity Level 4 on any four War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Convened Power",
            "Equip a Ancestral Unique",
            "ðŸ’€",
            ""
          ],
          [
            "Grand Gems",
            "Visit a Jeweler in any major Town to craft Grand Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Denied",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Higher Ground",
            "Complete Tier 65 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser than Evil",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment VIII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Metamorphose",
            "Use Horadric Cube to Transfigure items.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VII",
            "Defeat the Echo Of Lilith, Mother of Mankind in Torment VIII or higher to earn rewards and unlock access to Rank VIII.",
            "",
            ""
          ],
          [
            "Rare Nightmares",
            "Delve into Nightmare Dungeons with Rare or higher Affixes in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tangled Catacombs",
            "Complete Kurast Undercity runs in Torment VII or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 08",
        "items": [
          [
            "Counter Offensive",
            "Complete War Plans planned in Temis in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Experienced Ally",
            "Complete World Events with Mastery in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Fabled Power",
            "Equip a Ancestral Mythic Unique",
            "ðŸ’€",
            ""
          ],
          [
            "Hecatomb",
            "Complete a Kurast Undercity run with Max Attunement while using a Legendary Tribute in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Gems",
            "Craft a Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Liar Boss",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment IX or higher.",
            "",
            ""
          ],
          [
            "Monster Mash",
            "Defeat Elite or Champion Monsters in Torment IX.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VIII",
            "Defeat the Echo of Mephisto in Torment X to earn rewards and unlock access to Rank IX.",
            "",
            ""
          ],
          [
            "So We Meet Again",
            "Defeat a World Boss on Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Such Great Heights",
            "Complete Tier 85 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Swift Whisperers",
            "Complete 5 Whispers within 15 minutes in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Tenacious",
            "Collect Obols to continue Gambling with the Purveyor of Curiosities!",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Unyielding Ascent",
            "Reach Paragon Level 250.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 09",
        "items": [
          [
            "Bane of the Tormented",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Commander in Sin",
            "Hunt down and defeat a Helltide Commander during a Helltide in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption Obliterated",
            "Complete a Kurast Undercity run with Max Attunement while using a Mythic Tribute in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Crux of Power",
            "Equip a Mythic Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Darkness to Dawn",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Endless Depths",
            "Complete Kurast Undercity runs in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Horadric Gems",
            "Craft a Flawless Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater the Torment",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Confirmed",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Lair Wrecker",
            "Use a Lair Key to open Lair Boss Hoards in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto",
            "Defeat Echo of Mephisto in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IX",
            "Complete 10 of the following Objectives or Challenges to prove to all those who doubted your strength and constitution and claim the Gilded Laurel of Hatred.",
            "",
            ""
          ],
          [
            "Silence the whispers",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers in Torment XI difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Terrorize the Night",
            "Complete Nightmare Dungeon in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Art of War",
            "Reach Activity Level 7 on any War Plan Activity.",
            "ðŸ’€",
            ""
          ],
          [
            "The Penthouse",
            "Complete Tier 105 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Deceiver",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment XII.",
            "",
            ""
          ],
          [
            "Tormented Hero",
            "Complete Legion Events on Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Maiden",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Offerings",
            "Collect Aether during the Infernal Hordes in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormentor in Chaos",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tortured Gift Giver",
            "Open Tortured Gifts in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran Commander",
            "Reach Activity Level 5 on any five War Plan Activities.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 14",
    "title": "Season of Death Awakening",
    "start": "30 Jun 2026",
    "end": "15 Sep 2026",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "A Shadow Falls on Sanctuary",
            "Akarat is dead. Despair is spreading. And a cult of death is opening the way to Pandemonium itself. Find their Ruptures in Helltides and Nightmare Dungeons, push back their Risen Monsters, and bring down their Realmwalkers to face what lurks in Pandemonium.",
            "ðŸ’€",
            ""
          ],
          [
            "Candle in the Dark",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ],
          [
            "Contracted Courage",
            "Reach Level 3 with any Mercenary.",
            "",
            ""
          ],
          [
            "Deafening Whispers",
            "Complete Whispers, available on your Map after unlocking the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Sanctuary",
            "Visit a Blacksmith's services in any major Town to repurpose items and enhance their qualities.",
            "ðŸ’€",
            ""
          ],
          [
            "Initial Expedition",
            "Complete a Kurast Undercity run.",
            "ðŸ’€",
            ""
          ],
          [
            "Magical Wardrobe",
            "Equip a Full Set of Magic or higher items.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank I",
            "Complete Vault of the Crucible (Monster Lv. 30 - Hard) in the Scouring Sands of Kehjistan to earn rewards and unlock access to Rank II.",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Better Together",
            "Activate a 3-piece bonus on a Charm Set",
            "ðŸ’€",
            ""
          ],
          [
            "Confront the Creature",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Fate",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Finely Attuned",
            "Complete a run of the Kurast Undercity with Max Attunement on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "First Battle",
            "Complete War Plans planned in Temis on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Refinement",
            "Add affixes to items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Lighting the Torch",
            "Complete the following seasonal tasks on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alterations",
            "Visit an Occultist in any major Town, they can bestow items with magical properties and craft keys to nightmarish hellscapes.",
            "ðŸ’€",
            "https://dotesports.com/diablo/news/all-diablo-4-trophies-and-achievements"
          ],
          [
            "Rank II",
            "Complete Hellish Descent (Monster Lv. 60 - Penitent) in the Dismal Foothills of Hawezar to earn rewards and unlock access to Rank III.",
            "",
            ""
          ],
          [
            "Rare Fit",
            "Equip a Full Set of Rare or higher items.",
            "ðŸ’€",
            ""
          ],
          [
            "Rune Linguistics",
            "Search for Runes in the Kurast Undercity or around Sanctuary, then socket a Rune of Ritual and a Rune of Invocation on an item to create a Runeword.",
            "ðŸ’€",
            ""
          ],
          [
            "Scorched Sanctuary",
            "Complete the following during Helltides on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Wounded Veil",
            "Close 5 or more Tears caused by a single Rupture on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Artisan's Touch",
            "Visit a Jeweler in any major Town and use them to add a Socket to an item.",
            "ðŸ’€",
            ""
          ],
          [
            "Be Prepared",
            "Open Silent Chests found around Sanctuary with Murmuring Obols.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption from Within",
            "Complete Kurast Undercity runs on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Descend into Madness",
            "Use Nightmare Sigils to enter then complete Nightmare Dungeons on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Craft",
            "Use Horadric Cube Recipes",
            "ðŸ’€",
            ""
          ],
          [
            "Legendary Garb",
            "Equip a Full Set of Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Novice Strategist",
            "Reach Activity Level 2 on any two War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Proficient Ally",
            "Complete World Events with Mastery on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank III",
            "Complete Enclave of Darkness (Tier 12 - Torment I) in the Westering Lowlands of Scosglen to earn rewards and unlock access to Rank IV.",
            "",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer Strongholds to reclaim the area from evil.",
            "ðŸ’€",
            ""
          ],
          [
            "Set Fire the Beacons",
            "Complete the following seasonal tasks on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Stanch the Bleed",
            "Close 10 or more Tears caused by a single Rupture on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat a World Boss on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Complete Artificer's Tier 10 or higher in The Pit, located at the Artificer's Obelisk to unlock Torment I.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Aether Collector",
            "Collect 500 Aether in a single run of the Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Beasts Beneath",
            "Summon these great beasts, defeat them, then use a Lair Key to open their Hoards.",
            "ðŸ’€",
            ""
          ],
          [
            "Burn Away the Shadows",
            "Complete the following seasonal tasks in Torment I difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Delved Deep",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Frontline Push",
            "Complete War Plans planned in Temis in Skovos in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Gate to Hell",
            "Face the Hordes of Hell and collect Aether during the Infernal Hordes in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Ground Floor",
            "Complete Tier 18 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Judgement Unleashed",
            "Defeat Tormented Echo of Urivar, summoned within the Fields of Judgement and use a Lair Key to open Urivar's Hoard.",
            "ðŸ’€",
            ""
          ],
          [
            "Modest Offering",
            "Complete a Kurast Undercity run with Max Attunement while using a Magic Tribute in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Precursor of Might",
            "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Pluripotent",
            "Complete the following during Helltides in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IV",
            "Complete Den of the Apostate (Tier 18 - Torment II) in the Southern Expanse of Kehjistan to earn rewards and unlock access to Rank V.",
            "",
            ""
          ],
          [
            "Sanctuary Sealed",
            "Close 15 or more Tears caused by a single Rupture in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tales from the Tree",
            "Complete Whispers in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Luck",
            "Come, come! Take a chance to earn Rare and Legendary Gear from a Purveyor of Curiosities! Always in-stock but may never drop!",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Arduous Task",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Beating Back the Dead",
            "Close 10 or more Tears and slay 300 monsters during a single Surging Rupture in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Begin the Ascent",
            "Complete Tier 28 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Chaotic Offerings",
            "Complete the following during the Infernal Hordes in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Enticing Offerings",
            "Face the Hordes of Hell and complete the following during the Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Facet",
            "Visit a Jeweler in any major Town to craft Flawless Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Secrets",
            "Reach Attunement III while in a Horadric Strongroom in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Fever",
            "Delve into Nightmare Dungeons in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Master of the Forge",
            "Visit a Blacksmith to increase your item's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank V",
            "Defeat any Lair Boss in Torment IV or higher to earn rewards and unlock access to Rank VI.",
            "",
            ""
          ],
          [
            "Realm of Influence",
            "Reach Activity Level 3 on any three War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Sanctuary's Hero",
            "Complete a Legion Event in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Seal of Approval",
            "Equip a Legendary Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Time Well Spent",
            "Complete Kurast Undercity runs in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Weary Hearts Ablaze",
            "Complete the following seasonal tasks in Torment III or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Best Friends Forever",
            "Reach Max Level with any Mercenary.",
            "",
            ""
          ],
          [
            "Continuous Climb",
            "Complete Tier 45 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Hatred",
            "Complete Tier 20 or higher during a run of Echoing Hatred.",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Collector",
            "Obtain Greater Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Amalgamation",
            "Use the Horadric Cube to Amalgamate Boss Trophies into Uniques.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Laughing at the Darkness",
            "Complete the following seasonal tasks in Torment V difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Beyond Comprehension",
            "Masterwork items to upgrade their Quality to 25 at a Blacksmith.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VI",
            "Defeat a Corrupted Reaper summoned within The Pandemonium Threshold in Torment VI or higher to earn rewards and unlock access to Rank VII.",
            "",
            ""
          ],
          [
            "Stand Your Ground",
            "Complete War Plans planned in Temis in Skovos in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Vintage Flair",
            "Equip a Full Set of Ancestral Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Willing Sacrifice",
            "Complete a Kurast Undercity run with Max Attunement while using a Rare Tribute in Torment VI or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Awaiting Torment",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Bane of Astaroth",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Battle Hardened",
            "Reach Activity Level 4 on any four War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Convened Power",
            "Equip an Ancestral Unique",
            "ðŸ’€",
            ""
          ],
          [
            "Grand Gems",
            "Visit a Jeweler in any major Town to craft Grand Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Denied",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Higher Ground",
            "Complete Tier 65 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser than Evil",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment VIII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Metamorphose",
            "Use Horadric Cube to Transfigure items.",
            "ðŸ’€",
            ""
          ],
          [
            "One Against Pandemonium",
            "Close 13 or more Tears and slay 300 monsters during a single Surging Rupture in Torment VIII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Only the Beginning",
            "Summon the Corrupted Reaper in The Pandemonium Threshold then use a Superior Lair Key to open their Hoard in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VII",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment VIII or higher to earn rewards and unlock access to Rank VIII.",
            "",
            ""
          ],
          [
            "Rare Nightmares",
            "Delve into Nightmare Dungeons with Rare or higher Affixes in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tangled Catacombs",
            "Complete Kurast Undercity runs in Torment VII or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 08",
        "items": [
          [
            "Counter Offensive",
            "Complete War Plans planned in Temis in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Experienced Ally",
            "Complete World Events with Mastery in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Fabled Power",
            "Equip an Ancestral Mythic Unique.",
            "ðŸ’€",
            ""
          ],
          [
            "Hecatomb",
            "Complete a Kurast Undercity run with Max Attunement while using a Legendary Tribute in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Gems",
            "Craft a Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Liar Boss",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use a Superior Lair Key to open Belial's Hoard in Torment IX or higher.",
            "",
            ""
          ],
          [
            "Monster Mash",
            "Defeat Elite or Champion Monsters in Torment IX.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VIII",
            "Defeat Echo of Mephisto in Torment X to earn rewards and unlock access to Rank IX.",
            "",
            ""
          ],
          [
            "So We Meet Again",
            "Defeat a World Boss on Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Such Great Heights",
            "Complete Tier 85 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Swift Whisperers",
            "Complete 5 Whispers within 15 minutes in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Tenacious",
            "Collect Obols to continue Gambling with the Purveyor of Curiosities!",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Unyielding Ascent",
            "Reach Paragon Level 250.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 09",
        "items": [
          [
            "Bane of the Tormented",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Commander in Sin",
            "Hunt down and defeat a Helltide Commander during a Helltide in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption Obliterated",
            "Complete a Kurast Undercity run with Max Attunement while using a Mythic Tribute in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Crux of Power",
            "Equip a Mythic Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Darkness to Dawn",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Edge of Annihilation",
            "Close 15 or more Tears and slay 300 monsters during a single Surging Rupture in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Endless Depths",
            "Complete Kurast Undercity runs in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Horadric Gems",
            "Craft a Flawless Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater the Torment",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Confirmed",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Lair Wrecker",
            "Use a Lair Key to open Lair Boss Hoards in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto",
            "Defeat Echo of Mephisto in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IX",
            "Complete 10 of the following Objectives or Challenges to prove to all those who doubted your strength and constitution and claim the Gilded Laurel of Hatred.",
            "",
            ""
          ],
          [
            "Silence the whispers",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers in Torment XI difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Terrorize the Night",
            "Complete Nightmare Dungeon in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Art of War",
            "Reach Activity Level 7 on any War Plan Activity.",
            "ðŸ’€",
            ""
          ],
          [
            "The Penthouse",
            "Complete Tier 105 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "The Swamp Shook",
            "Summon and slay the Realmwalker in Hawezar at the Fields of Desecration in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Deceiver",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use a Superior Lair Key to open Belial's Hoard in Torment XII.",
            "",
            ""
          ],
          [
            "Tormented Hero",
            "Complete Legion Events on Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Maiden",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Offerings",
            "Collect Aether during the Infernal Hordes in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormentor in Chaos",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tortured Gift Giver",
            "Open Tortured Gifts in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran Commander",
            "Reach Activity Level 5 on any five War Plan Activities.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 15",
    "title": "Season of Hell's Legacy",
    "start": "15 Sep 2026",
    "end": "1 Dec 2026",
    "subcategories": [
      {
        "name": "Chapter 01",
        "items": [
          [
            "Contracted Courage",
            "Reach Level 3 with any Mercenary.",
            "",
            ""
          ],
          [
            "Deafening Whispers",
            "Complete Whispers, available on your Map after unlocking the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Forged in Sanctuary",
            "Visit a Blacksmith's services in any major Town to repurpose items and enhance their qualities.",
            "ðŸ’€",
            ""
          ],
          [
            "Initial Expedition",
            "Complete a Kurast Undercity run.",
            "ðŸ’€",
            ""
          ],
          [
            "Magical Wardrobe",
            "Equip a Full Set of Magic or higher items.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank I",
            "Complete Diablo: Halls of the Blind on Expert or higher to earn rewards and unlock access to Rank II.",
            "",
            ""
          ],
          [
            "The Nightmares of the Past",
            "The dead spill forth, laying waste to the living. Three wander among them-- Tal Rasha, Sankekur, and Prince Aidan. The lost vessels of the Primes, still tormented by the nightmares of their past. They must be found and laid to rest, as must others who plague the land. But you need not do it alone. An old friend has returned to offer his help...",
            "ðŸ’€",
            ""
          ],
          [
            "The Wanderer's Burden",
            "Complete the following seasonal tasks.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 02",
        "items": [
          [
            "Better Together",
            "Activate a 3-piece bonus on a Charm Set",
            "ðŸ’€",
            ""
          ],
          [
            "Confront the Creature",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Fate",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Finely Attuned",
            "Complete a run of the Kurast Undercity with Max Attunement on Expert difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "First Battle",
            "Complete War Plans planned in Temis on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Gathering Shadows",
            "Complete the following seasonal tasks on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Refinement",
            "Add affixes to items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Potent Alterations",
            "Visit an Occultist in any major Town, they can bestow items with magical properties and craft keys to nightmarish hellscapes.",
            "ðŸ’€",
            "https://dotesports.com/diablo/news/all-diablo-4-trophies-and-achievements"
          ],
          [
            "Rank II",
            "Complete Diablo II: Den of Evil on Penitent or higher to earn rewards and unlock access to Rank III.",
            "",
            ""
          ],
          [
            "Rare Fit",
            "Equip a Full Set of Rare or higher items.",
            "ðŸ’€",
            ""
          ],
          [
            "Rune Linguistics",
            "Search for Runes in the Kurast Undercity or around Sanctuary, then socket a Rune of Ritual and a Rune of Invocation on an item to create a Runeword.",
            "ðŸ’€",
            ""
          ],
          [
            "Scorched Sanctuary",
            "Complete the following during Helltides on Hard difficulty or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 03",
        "items": [
          [
            "Artisan's Touch",
            "Visit a Jeweler in any major Town and use them to add a Socket to an item.",
            "ðŸ’€",
            ""
          ],
          [
            "Be Prepared",
            "Open Silent Chests found around Sanctuary with Murmuring Obols.",
            "ðŸ’€",
            ""
          ],
          [
            "Channeling Corruption",
            "Complete the following seasonal tasks on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption from Within",
            "Complete Kurast Undercity runs on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Descend into Madness",
            "Use Nightmare Sigils to enter then complete Nightmare Dungeons on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Craft",
            "Use Horadric Cube Recipes",
            "ðŸ’€",
            ""
          ],
          [
            "Legendary Garb",
            "Equip a Full Set of Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Novice Strategist",
            "Reach Activity Level 2 on any two War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Proficient Ally",
            "Complete World Events with Mastery on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank III",
            "Complete Diablo III: The Scouring of Caldeum in Torment I or higher to earn rewards and unlock access to Rank IV.",
            "",
            ""
          ],
          [
            "Ruins Reclaimed",
            "Conquer Strongholds to reclaim the area from evil.",
            "ðŸ’€",
            ""
          ],
          [
            "The Bigger They Are",
            "Defeat a World Boss on Penitent difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Welcome to the Pit",
            "Complete Artificer's Tier 10 or higher in The Pit, located at the Artificer's Obelisk to unlock Torment I.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 04",
        "items": [
          [
            "Aether Collector",
            "Collect 500 Aether in a single run of the Infernal Hordes in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Beasts Beneath",
            "Summon these great beasts, defeat them, then use a Lair Key to open their Hoards.",
            "ðŸ’€",
            ""
          ],
          [
            "Delved Deep",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Frontline Push",
            "Complete War Plans planned in Temis in Skovos in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Gate to Hell",
            "Face the Hordes of Hell and collect Aether during the Infernal Hordes in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Ground Floor",
            "Complete Tier 18 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Judgement Unleashed",
            "Defeat Tormented Echo of Urivar, summoned within the Fields of Judgement and use a Lair Key to open Urivar's Hoard.",
            "ðŸ’€",
            ""
          ],
          [
            "Modest Offering",
            "Complete a Kurast Undercity run with Max Attunement while using a Magic Tribute in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Precursor of Might",
            "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment II or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Prophecy Pluripotent",
            "Complete the following during Helltides in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IV",
            "Complete Diablo Immortal: Horadric Library in Torment II or higher to earn rewards and unlock access to Rank V.",
            "",
            ""
          ],
          [
            "Tales from the Tree",
            "Complete Whispers in Torment I or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Luck",
            "Come, come! Take a chance to earn Rare and Legendary Gear from a Purveyor of Curiosities! Always in-stock but may never drop!",
            "ðŸ’€",
            ""
          ],
          [
            "Vessel of Horrors",
            "Complete the following seasonal tasks in Torment I or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 05",
        "items": [
          [
            "Arduous Task",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Begin the Ascent",
            "Complete Tier 28 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Chaotic Offerings",
            "Complete the following during the Infernal Hordes in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Enticing Offerings",
            "Face the Hordes of Hell and complete the following during the Infernal Hordes in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Facet",
            "Visit a Jeweler in any major Town to craft Flawless Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Hellfire Overflowing",
            "Reach Rank 20 with any Prime Evil at Deckard's Table",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Secrets",
            "Reach Attunement III while in a Horadric Strongroom in Torment IV or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lucid Fever",
            "Delve into Nightmare Dungeons in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Master of the Forge",
            "Visit a Blacksmith to increase your item's powers beyond what was thought possible.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank V",
            "Complete Worldstone Keep (Tier 30 - Torment IV) in The Pallid Glade of Fractured Peaks to earn rewards and unlock access to Rank VI.",
            "",
            ""
          ],
          [
            "Realm of Influence",
            "Reach Activity Level 3 on any three War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Sanctuary's Hero",
            "Complete a Legion Event in Torment III or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Seal of Approval",
            "Equip a Legendary Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Time Well Spent",
            "Complete Kurast Undercity runs in Torment III or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 06",
        "items": [
          [
            "Best Friends Forever",
            "Reach Max Level with any Mercenary.",
            "",
            ""
          ],
          [
            "Continuous Climb",
            "Complete Tier 45 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Echoes of Hatred",
            "Complete Tier 20 or higher during a run of Echoing Hatred.",
            "ðŸ’€",
            ""
          ],
          [
            "Grim Collector",
            "Obtain Greater Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Amalgamation",
            "Use the Horadric Cube to Amalgamate Boss Trophies into Uniques.",
            "ðŸ’€",
            ""
          ],
          [
            "Immortal Legacy",
            "Complete Diablo Immortal: Horadric Library in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Into the East",
            "Complete the following Waking Nightmares from Diablo II in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Knock at the Gate of Hell",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Na-Krul and Unusual",
            "Complete Diablo Hellfire: Lester's Farm in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Power Beyond Comprehension",
            "Masterwork items to upgrade their Quality to 25 at a Blacksmith.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VI",
            "Complete Durance of Hate (Tier 45 - Torment VI) in the Fethis Wetlands of Hawezar to earn rewards and unlock access to Rank VII.",
            "",
            ""
          ],
          [
            "Remember Tristram",
            "Complete the following Waking Nightmares from Diablo in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Rest for the Wicked",
            "Reach Rank 24 with any Prime Evil at Deckard's Table",
            "ðŸ’€",
            ""
          ],
          [
            "Sin, Lies, and Sacrifice",
            "Complete Diablo III: The Scouring of Caldeum in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Stand Your Ground",
            "Complete War Plans planned in Temis in Skovos in Torment V or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Vintage Flair",
            "Equip a Full Set of Ancestral Legendary items.",
            "ðŸ’€",
            ""
          ],
          [
            "Willing Sacrifice",
            "Complete a Kurast Undercity run with Max Attunement while using a Rare Tribute in Torment VI or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 07",
        "items": [
          [
            "Awaiting Torment",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Bane of Astaroth",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Battle Hardened",
            "Reach Activity Level 4 on any four War Plan Activities.",
            "ðŸ’€",
            ""
          ],
          [
            "Convened Power",
            "Equip an Ancestral Unique",
            "ðŸ’€",
            ""
          ],
          [
            "Grand Gems",
            "Visit a Jeweler in any major Town to craft Grand Gems to enhance your items.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Denied",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Higher Ground",
            "Complete Tier 65 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Lesser than Evil",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Lootmaster",
            "Open 10 Tortured Gifts within a single Helltide in Torment VIII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Metamorphose",
            "Use Horadric Cube to Transfigure items.",
            "ðŸ’€",
            ""
          ],
          [
            "Plutonian Havoc",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment VIII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VII",
            "Complete The Labyrinth (Tier 65 - Torment VIII) in the Strand of Scosglen to earn rewards and unlock access to Rank VIII.",
            "",
            ""
          ],
          [
            "Rare Nightmares",
            "Delve into Nightmare Dungeons with Rare or higher Affixes in Torment VII or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tangled Catacombs",
            "Complete Kurast Undercity runs in Torment VII or higher.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 08",
        "items": [
          [
            "Counter Offensive",
            "Complete War Plans planned in Temis in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Experienced Ally",
            "Complete World Events with Mastery in Torment IX or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Fabled Power",
            "Equip an Ancestral Mythic Unique.",
            "ðŸ’€",
            ""
          ],
          [
            "Hecatomb",
            "Complete a Kurast Undercity run with Max Attunement while using a Legendary Tribute in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Hell's Fury",
            "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Horadric Gems",
            "Craft a Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Liar Boss",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use a Superior Lair Key to open Belial's Hoard in Torment IX or higher.",
            "",
            ""
          ],
          [
            "Monster Mash",
            "Defeat Elite or Champion Monsters in Torment IX.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank VIII",
            "Defeat Echo of Mephisto in Torment X to earn rewards and unlock access to Rank IX.",
            "",
            ""
          ],
          [
            "So We Meet Again",
            "Defeat a World Boss on Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Such Great Heights",
            "Complete Tier 85 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Swift Whisperers",
            "Complete 5 Whispers within 15 minutes in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Test of Tenacious",
            "Collect Obols to continue Gambling with the Purveyor of Curiosities!",
            "ðŸ’€",
            ""
          ],
          [
            "The Hunt for the Three",
            "Slay the Prime Evils in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Pit of the Artificer",
            "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
            "ðŸ’€",
            ""
          ],
          [
            "Unyielding Ascent",
            "Reach Paragon Level 250.",
            "ðŸ’€",
            ""
          ]
        ]
      },
      {
        "name": "Chapter 09",
        "items": [
          [
            "Bane of the Tormented",
            "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Commander in Sin",
            "Hunt down and defeat a Helltide Commander during a Helltide in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Corruption Obliterated",
            "Complete a Kurast Undercity run with Max Attunement while using a Mythic Tribute in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Crux of Power",
            "Equip a Mythic Horadric Seal.",
            "ðŸ’€",
            ""
          ],
          [
            "Darkness to Dawn",
            "Defeat Echo Of Lilith, Mother of Mankind in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Destruction, Hatred, Terror",
            "Reach Rank 24 with all Prime Evils at Deckard's Table",
            "ðŸ’€",
            ""
          ],
          [
            "Endless Depths",
            "Complete Kurast Undercity runs in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Flawless Horadric Gems",
            "Craft a Flawless Horadric Gem to enhance your items using the Horadric Cube.",
            "ðŸ’€",
            ""
          ],
          [
            "Greater the Torment",
            "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Hatred Confirmed",
            "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Lair Wrecker",
            "Use a Lair Key or Greater Lair Key to open Lair Boss Hoards in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Mephisto",
            "Defeat Echo of Mephisto in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Nephalem Glory",
            "Gain 3 Stacks of Nephalem Glory buff and slay 30 monsters within 30 seconds in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Rank IX",
            "Complete 10 of the following Objectives or Challenges to prove to all those who doubted your strength and constitution and claim the Gilded Laurel of Hatred.",
            "",
            ""
          ],
          [
            "Silence the Whispers",
            "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers in Torment XI difficulty or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Soul for a Soul",
            "Slay the Prime Evils while attuned to their Prime Evil Power in Torment X or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Terrorize the Night",
            "Complete Nightmare Dungeon in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "The Art of War",
            "Reach Activity Level 7 on any War Plan Activity.",
            "ðŸ’€",
            ""
          ],
          [
            "The Penthouse",
            "Complete Tier 105 or higher in The Tower, located at the Artificer's Obelisk.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Deceiver",
            "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use a Superior Lair Key to open Belial's Hoard in Torment XII.",
            "",
            ""
          ],
          [
            "Tormented Hero",
            "Complete Legion Events on Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Maiden",
            "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormented Offerings",
            "Collect Aether during the Infernal Hordes in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Tormentor in Chaos",
            "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment XII.",
            "ðŸ’€",
            ""
          ],
          [
            "Tortured Gift Giver",
            "Open Tortured Gifts in Torment XI or higher.",
            "ðŸ’€",
            ""
          ],
          [
            "Veteran Commander",
            "Reach Activity Level 5 on any five War Plan Activities.",
            "ðŸ’€",
            ""
          ]
        ]
      }
    ]
  },
  {
    "name": "Season 16",
    "title": "Season of Tyrael's Gambit",
    "start": "1 Dec 2026",
    "end": "TBC",
      "subcategories": [
        {
          "name": "Chapter 01",
          "items": [
            [
              "Contracted Courage",
              "Reach Level 3 with any Mercenary.",
              "",
              ""
            ],
            [
              "Deny The Cult of Death",
              "The Ullo Sar death cult is on the war path and Tyrael has joined the fight against them! Work with him to fight the cult on every front, reap the spoils via War Plans, and investigate the mysterious leader of the Ullo Sar.",
              "",
              ""
            ],
            [
              "Echoes of Fate",
              "Obtain Bounty Caches by completing Whispers to earn Grim Favors and exchange them at the Tree of Whispers.",
              "",
              ""
            ],
            [
              "Forged in Sanctuary",
              "Visit a Blacksmith's services in any major Town to repurpose items and enhance their qualities.",
              "",
              ""
            ],
            [
              "Magical Wardrobe",
              "Equip a Full Set of Magic or higher items.",
              "",
              ""
            ],
            [
              "Rank I",
              "Complete Vault of the Crucible (Monster Lv. 30 - Hard) in the Scouring Sands of Kehjistan to earn rewards and unlock access to Rank II.",
              "",
              ""
            ],
            [
              "The Plot Thickens",
              "Complete the following seasonal tasks.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 02",
          "items": [
            [
              "Better Together",
              "Activate a 3-piece bonus on a Charm Set.",
              "",
              ""
            ],
            [
              "Corruption From Within",
              "Complete Kurast Undercity runs on Hard difficulty or higher.",
              "",
              ""
            ],
            [
              "First Battle",
              "Complete War Plans planned in Temis on Hard difficulty or higher.",
              "",
              ""
            ],
            [
              "Horadric Refinement",
              "Add affixes to items using the Horadric Cube.",
              "",
              ""
            ],
            [
              "It Cannot Be",
              "Complete the following seasonal tasks on Hard difficulty or higher.",
              "",
              ""
            ],
            [
              "Rank II",
              "Complete Hellish Descent (Monster Lv. 60 - Penitent) in the Dismal Foothills of Hawezar to earn rewards and unlock access to Rank III.",
              "",
              ""
            ],
            [
              "Rare Fit",
              "Equip a Full Set of Rare items.",
              "",
              ""
            ],
            [
              "Scorched Sanctuary",
              "Complete the following during Hellitides on Hard difficulty or higher:",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 03",
          "items": [
            [
              "Descend into Madness",
              "Use Nightmare Sigils to enter then complete Nightmare Dungeons on Penitent difficulty or higher.",
              "",
              ""
            ],
            [
              "Horadric Craft",
              "Use Horadric Cube Recipes.",
              "",
              ""
            ],
            [
              "Legendary Garb",
              "Equip a Full Set of Legendary items.",
              "",
              ""
            ],
            [
              "Novice Strategist",
              "Reach Activity Level 2 on any two War Plan Activities.",
              "",
              ""
            ],
            [
              "Rank III",
              "Complete Enclave of Darkness (Tier 12 - Torment I) in the Westering Lowlands of Scosglen to earn rewards and unlock access to Rank IV.",
              "",
              ""
            ],
            [
              "Savoring Sunlight",
              "Complete the following seasonal tasks.",
              "",
              ""
            ],
            [
              "Welcome to the Pit",
              "Complete Artificer's Tier 10 or higher in The Pit, located at the Artificer's Obelisk to unlock Torment I.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 04",
          "items": [
            [
              "Beasts Beneath",
              "Summon these great beasts, defeat them, then use a Lair Key to open their Hoards.",
              "",
              ""
            ],
            [
              "Delved Deep",
              "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock hidden powers within.",
              "",
              ""
            ],
            [
              "Frontline Push",
              "Complete War Plans planned in Temis in Skovos in Torment I or higher.",
              "",
              ""
            ],
            [
              "Gate to Hell",
              "Face the Hordes of Hell and collect Aether during the Infernal Hordes in Torment I or higher.",
              "",
              ""
            ],
            [
              "Judgement Unleashed",
              "Defeat Tormented Echo of Urivar, summoned within the Judgement and use a Lair Key to open Urivar's Hoard.",
              "",
              ""
            ],
            [
              "Promise of Dawn",
              "Complete the following seasonal tasks.",
              "",
              ""
            ],
            [
              "Rank IV",
              "Complete Den of the Apostate (Tier 18 - Torment II) in the Southern Expanse of Kehjistan to earn rewards and unlock access to Rank V.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 05",
          "items": [
            [
              "Arduos Task",
              "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
              "",
              ""
            ],
            [
              "Enticing Offerings",
              "Face the Hordes of Hell and complete the following during the Infernal Hordes in Torment III or higher.",
              "",
              ""
            ],
            [
              "Lucid Fever",
              "Delve into Nightmare Dungeons in Torment III or higher.",
              "",
              ""
            ],
            [
              "Master of the Forge",
              "Visit a Blacksmith to increase your item's powers beyond what was thought possible.",
              "",
              ""
            ],
            [
              "Rank V",
              "Complete Worldstone Keep (Tier 25 - Torment IV) in The Pallid Glade of Fractured Peaks to earn rewards and unlock access to Rank VI.",
              "",
              ""
            ],
            [
              "Realm of Influence",
              "Reach Activity Level 3 on any three War Plan Activities.",
              "",
              ""
            ],
            [
              "Refusing Despair",
              "Complete the following seasonal tasks.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 06",
          "items": [
            [
              "Anointed in Light",
              "Reach Activity Level 30 in Tyrael's Boons.",
              "",
              ""
            ],
            [
              "Best Friends Forever",
              "Reach Max Level with any Mercenary.",
              "",
              ""
            ],
            [
              "Knock at the Gate of Hell",
              "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
              "",
              ""
            ],
            [
              "Power Beyond Comprehension",
              "Masterwork items to upgrade their Quality to 25 at a Blacksmith.",
              "",
              ""
            ],
            [
              "Rank VI",
              "Complete Durance of Hate (Tier 45 - Torment VI) in the Fethis Wetlands of Hawezar to earn rewards and unlock access to Rank VII.",
              "",
              ""
            ],
            [
              "Stand Your Ground",
              "Complete War Plans planned in Temis in Skovos in Torment V or higher.",
              "",
              ""
            ],
            [
              "Vintage Flair",
              "Equip a Full Set of Ancestral Legendary items.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 07",
          "items": [
            [
              "Aether Collector",
              "Collect 500 Aether in a single run of the Infernal Hordes in Torment VIII or higher.",
              "",
              ""
            ],
            [
              "Archangel's Blessings",
              "Reach Activity Level 60 in Tyrael's Boons.",
              "",
              ""
            ],
            [
              "Awaiting Torment",
              "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
              "",
              ""
            ],
            [
              "Bane of Astaroth",
              "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment VIII.",
              "",
              ""
            ],
            [
              "Battle Hardened",
              "Reach Activity Level 4 on any four War Plan Activities.",
              "",
              ""
            ],
            [
              "Convened Power",
              "Equip an Ancestral Unique.",
              "",
              ""
            ],
            [
              "Hatred Denied",
              "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment VII or higher.",
              "",
              ""
            ],
            [
              "Hecatomb",
              "Visit a Jeweler in any major Town to craft Grand Gems to enhance your items.",
              "",
              ""
            ],
            [
              "Horadric Secrets",
              "Reach Attunement III while in a Horadric Strongroom in Torment VIII or higher.",
              "",
              ""
            ],
            [
              "Lesser Than Evil",
              "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment VII or higher.",
              "",
              ""
            ],
            [
              "Lootmaster",
              "Open 10 Tortured Gifts within a single Helltide in Torment VIII or higher.",
              "",
              ""
            ],
            [
              "Metamorphose",
              "Use Horadric Cube to Transfigure items.",
              "",
              ""
            ],
            [
              "Plutonian Havoc",
              "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment VIII.",
              "",
              ""
            ],
            [
              "Precursor of Might",
              "Defeat 15 Harbingers within 20 minutes during a Helltide in Torment VIII or higher.",
              "",
              ""
            ],
            [
              "Rank VII",
              "Complete The Labyrinth (Tier 65 - Torment VIII) in the Strand of Scosglen to earn rewards and unlock access to Rank VIII.",
              "",
              ""
            ],
            [
              "So We Meet Again",
              "Defeat a World Boss in Torment VIII or higher.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 08",
          "items": [
            [
              "Aim for The Head",
              "Defeat Andariel during the Pit using the \"Embers of Anguish\" Lair Bosses Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Charnel Pit",
              "Defeat the Butcher as the Pit Guardian while using the \"Pit Butcher\" Pit Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Counter Offensive",
              "Complete War Plans planned in Temis in Torment IX or higher.",
              "",
              ""
            ],
            [
              "Dark Vendetta",
              "Use Superior Lair Keys to enter and complete the Ultimate Nemesis Lair using the Ultimate Nemesis Lair Bosses Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Den of the Dog",
              "Defeat the Amalgam of Rage within a Nightmare Dungeon using \"Dog of Astaroth\" Lair Bosses Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Guts and Glory",
              "Open a Conviction Chest while using the \"Fearless Conviction\" Nightmare Dungeon Activity Modifier in a Nightmare Dungeon with 50 Conviction or more in Torment X or higher.",
              "",
              ""
            ],
            [
              "Hecatomb",
              "Complete a Kurast Undercity run with Max Attunement while using a Legendary Tribute in Torment X or higher.",
              "",
              ""
            ],
            [
              "Hell's Fury",
              "Defeat 200 Monsters before the Hellborne's arrival after increasing your Threat Level to Max in Torment X or higher.",
              "",
              ""
            ],
            [
              "Liar Boss",
              "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment IX or higher.",
              "",
              ""
            ],
            [
              "Malignant Invasion",
              "Defeat Varshan during a Whisper Ambush which can occur after completing a Whisper Bounty using the \"Malignant Invasion\" Tree of Whispers Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Plucked from Hellfire",
              "Open a Hell's Prize chest during Helltide using \"Hell's Prize\" Helltide Activity Modifier in Torment X or higher.",
              "",
              ""
            ],
            [
              "Rank VIII",
              "Complete Echo of the False Prophet in Torment X on the isle of Atanos in Skovos to earn rewards and unlock access to Rank IX.",
              "",
              ""
            ],
            [
              "Reaper Council",
              "Defeat the Reaper Council summoned within Pandemonium Threshold and use a Superior Lair Key to open Reaper Council's Hoard in Torment IX or higher.",
              "",
              ""
            ],
            [
              "Rewards of Justice",
              "Reach Activity Level 90 in Tyrael's Boons.",
              "",
              ""
            ],
            [
              "The Pit of the Artificer",
              "Dive deeper into The Pit, located at the Artificer's Obelisk and unlock the hidden powers within.",
              "",
              ""
            ],
            [
              "Unyielding Ascent",
              "Reach Paragon Level 250.",
              "",
              ""
            ]
          ]
        },
        {
          "name": "Chapter 09",
          "items": [
            [
              "Bane of the Tormented",
              "Use an Escalation Sigil and defeat Astaroth and the Amalgam of Rage in Torment XII.",
              "",
              ""
            ],
            [
              "Commander in Sin",
              "Hunt down and defeat a Helltide Commander during a Helltide in Torment XII.",
              "",
              ""
            ],
            [
              "Corruption Obliterated",
              "Complete a Kurast Undercity run with Max Attunement while using a Mythic Tribute in Torment XIII.",
              "",
              ""
            ],
            [
              "Crux of Power",
              "Equip a Mythic Horadric Seal.",
              "",
              ""
            ],
            [
              "Darkness to Dawn",
              "Defeat Echo of Lilith, Mother of Mankind in Torment XII.",
              "",
              ""
            ],
            [
              "Edge of Annihilation",
              "Close 15 or more Tears and slay 300 monsters during a single Surging Rupture in Torment XII.",
              "",
              ""
            ],
            [
              "Fruits of Wisdom",
              "Reach Activity Level 120 in Tyrael's Boons.",
              "",
              ""
            ],
            [
              "Greater The Torment",
              "Summon these great beasts, defeat them, then use a Greater Lair Key to open their Hoards in Torment XII.",
              "",
              ""
            ],
            [
              "Hatred Confirmed",
              "Defeat Tormented Echo of the Harbinger of Hatred, summoned within the Harbinger's Den and use a Greater Lair Key to open the Harbinger of Hatred's Hoard in Torment XII.",
              "",
              ""
            ],
            [
              "Mephisto",
              "Defeat Echo of Mephisto in Torment XII.",
              "",
              ""
            ],
            [
              "Mind Over Meat",
              "While under the influence of a Profane Mind Cage defeat the Helltide Terrorizers within 30 seconds of each other using the \"Meat Brothers\" Helltide Activity Modifier in Torment XII.",
              "",
              ""
            ],
            [
              "Rank IX",
              "Complete 10 of the following Objectives or Challenges to prove to all those who doubted your strength and constitution and claim the Gilded Laurel of Hatred.",
              "",
              ""
            ],
            [
              "The Art of War",
              "Reach Activity Level 7 on any War Plan Activity.",
              "",
              ""
            ],
            [
              "The Penthouse",
              "Complete Tier 105 or higher in The Tower, located at the Artificer's Obelisk.",
              "",
              ""
            ],
            [
              "Tormented Deceiver",
              "Defeat Belial, Lord of Lies summoned within the Palace of the Deceiver and use Betrayer's Husk to open Belial's Hoard in Torment XII.",
              "",
              ""
            ],
            [
              "Tormented Maiden",
              "Defeat the Blood Maiden summoned during Helltides with Baneful Hearts in Torment XII.",
              "",
              ""
            ],
            [
              "Tormentor in Chaos",
              "Within an Infernal Hordes, defeat Bartuc, Lord of Chaos and open the Spoils of Greater Equipment Chest in Torment XII.",
              "",
              ""
            ],
            [
              "Veteran Commander",
              "Reach Activity Level 5 on any five War Plan Activities.",
              "",
              ""
            ]
          ]
        }
      ]
  }
  ]
};
