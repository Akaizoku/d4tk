// Runes reference data — Season 16 / patch 3.3.0 (Lord of Hatred).
// Patch 3.3.0: Que Offering requirement 300 → 500, Lac 400 → 600.
// ARCHIVED: the 12 Season 15 anniversary runes (Amn…Tir) were removed in Season 16
// together with the runewords and are kept in "archivedRunes" for reference.
// Sources: D4Guides.gg — "Twelve New Runes from Amn to Tir", "Runes Database — All 64 Runes",
// and "Runewords in Diablo 4: All 19 Recipes & Rune Ladder"; cross-checked with Fextralife and Icy Veins.
// Structure: { runes: [{ name, type, season, rarity, effect, upgrade }], archivedRunes: [...] }
// The runes list starts with the 4 pre-existing ladder runes (Thul, Vex, Ohm, Jah)
// in order of upgrade; the remaining standard Vessel of Hatred runes follow,
// alphabetically; they have no cube upgrade ('—').
// archivedRunes holds the 12 removed Season 15 ladder runes in upgrade order
// (low ladder Tir → … → Sol, then Mal → Ist, then Lo → Ber).
// upgrade = cube recipe to craft THIS rune from the previous ladder rune,
// runes + gem included ('—' = cannot be crafted: Tir and Mal are ladder entries,
// standard Vessel of Hatred runes have no recipe).
// Rarity per d4guides.gg: the 12 new Season 15 runes are Magic,
// Thul is Rare, and Vex / Ohm / Jah are Legendary.
window.D4TK_DATA = window.D4TK_DATA || {};
window.D4TK_DATA.runes = {
  "runes": [
    { "name": "Thul", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 250 Offering (Overflow: Up to 100% Increased Size) Cooldown: 2 seconds Invoke the Sorcerer's Frost Nova Skill, Freezing enemies.", "upgrade": "3 Ort" },
    { "name": "Vex", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 100 Offering (Overflow: More Skill ranks, up to 3.) Cooldown: 5 seconds Gain +1 to all Skills for 10 seconds.", "upgrade": "2 Ist + Flawless Ruby" },
    { "name": "Ohm", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 600 Offering (Overflow: Increased Duration) Cooldown: 2 seconds Invoke the Barbarian's War Cry Skill, increasing your damage dealt by 7.5% for 6 seconds.", "upgrade": "2 Vex + Flawless Emerald" },
    { "name": "Jah", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 350 Offering (Overflow: Store Excess Offering) Cooldown: 3.5 seconds Replace your next Evade with the Sorcerer's Teleport Skill, blinking further, dealing damage, and becoming Unstoppable.", "upgrade": "2 Ber + Grand Sapphire" },
    { "name": "Ahu", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 15 Offering Lucky Hit: Up to a 100% chance against non-Healthy enemies.", "upgrade": "—" },
    { "name": "Bac", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 50 Offering Travel 5 meters.", "upgrade": "—" },
    { "name": "Cem", "type": "Ritual", "season": "Eternal", "rarity": "Magic", "effect": "Gain: 75 Offering Cast Evade.", "upgrade": "—" },
    { "name": "Ceh", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 100 Offering (Overflow: Summon Multiple Wolves) Cooldown: 1 second Summon a Spirit Wolf Companion to attack enemies for 8 seconds.", "upgrade": "—" },
    { "name": "Chac", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 20 Offering (Overflow: Increased Bolts Spawned) Cooldown: 1 seconds Invoke the Druid's Lightning Bolt, striking a Nearby enemy.", "upgrade": "—" },
    { "name": "Cir", "type": "Ritual", "season": "Eternal", "rarity": "Magic", "effect": "Gain: 300 Offering Cast 5 Skills then become exhausted for 3 seconds.", "upgrade": "—" },
    { "name": "Eom", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 100 Offering (Overflow: Further Reduced Cooldowns) Cooldown: 1 second Reduce your active Cooldowns by 0.1 seconds.", "upgrade": "—" },
    { "name": "Feo", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 1,000 Offering Become Injured or Crowd Controlled. (Cooldown: 10 seconds)", "upgrade": "—" },
    { "name": "Gar", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 25 Offering (Overflow: Gain Multiple Stacks) Cooldown: 1 second Gain 2% Critical Strike Chance for 5 seconds, up to 10%.", "upgrade": "—" },
    { "name": "Igni", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 25 Offering Stores Offering every 0.3 seconds. Cast a Non-Basic Skill to gain the stored Offering. (Up to 500 Offering).", "upgrade": "—" },
    { "name": "Kaa", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 50 Offering Lose 25% of your Maximum Life.", "upgrade": "—" },
    { "name": "Kel", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 500 Offering (Overflow: Increased Resource) Cooldown: 3 seconds Invoke the Paladins's Rally Skill, gaining Resource and Movement Speed for 8 seconds.", "upgrade": "—" },
    { "name": "Kry", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 300 Offering (Overflow: Up to 100% Increased Size) Cooldown: 3 seconds Invoke the Spiritborn's Vortex Skill, dealing damage and Pulling In enemies.", "upgrade": "—" },
    { "name": "Lac", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 600 Offering (Overflow: Increased Duration) Cooldown: 1 second Invoke the Barbarian's Challenging Shout Skill, taunting enemies and reducing your damage taken for 3 seconds.", "upgrade": "—" },
    { "name": "Lith", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 25 Offering Stand still while fighting for 0.3 seconds.", "upgrade": "—" },
    { "name": "Lum", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 5 Offering (Overflow: Increased Resource Restored) Cooldown: 1 seconds Restore 3.5 Primary Resource.", "upgrade": "—" },
    { "name": "Met", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 100 Offering (Overflow: Increased Duration) Cooldown: 1 seconds You leave the Necromancer's Desecrated Ground behind you for 3 seconds, dealing damage to enemies within.", "upgrade": "—" },
    { "name": "Moni", "type": "Ritual", "season": "Eternal", "rarity": "Magic", "effect": "Gain: 100 Offering Cast 2 Mobility or Macabre Skills.", "upgrade": "—" },
    { "name": "Mot", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 150 Offering (Overflow: Gain Multiple Shadows) Cooldown: 1 second Gain 1 shadow, from the Rogue's Dark Shroud Skill, reducing damage taken per shadow.", "upgrade": "—" },
    { "name": "Nagu", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 100 Offering Maintain at least 1 active Summon for 5 seconds, gaining Offering for each up to 5 Summon.", "upgrade": "—" },
    { "name": "Neo", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 200 Offering Avoid health damage while fighting for 2 seconds.", "upgrade": "—" },
    { "name": "Ner", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 600 Offering (Overflow: Increased Duration) Cooldown: 6 seconds Invoke the Rogue's Concealment Skill for 5 seconds, gaining Movement Speed, Unstoppable, and Stealth.", "upgrade": "—" },
    { "name": "Noc", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 5 Offering Inflict a Crowd Control, gain double offering if it isn't a Slow or Chill.", "upgrade": "—" },
    { "name": "Obr", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 100 Offering (Overflow: Damage) Cooldown: 1 seconds Invoke to create a Warlock's Brimstone at your location.", "upgrade": "—" },
    { "name": "Ono", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 25 Offering (Overflow: Increased Bolts Spawned) Cooldown: 1 seconds Invoke the Druid's Dancing Bolts, seeking and dealing damage to enemies.", "upgrade": "—" },
    { "name": "Poc", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 5 Offering Spend 5% of your Maximum Resource.", "upgrade": "—" },
    { "name": "Prid", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 500 Offering (Overflow: Increase Dark Prison Duration) Cooldown: 3 seconds Invoke the Warlock's Dark Prison Skill, tethering enemies to the area for 3 seconds.", "upgrade": "—" },
    { "name": "Qax", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 400 Offering (Overflow: Further Increased Damage) Cooldown: 1 seconds Casting a Skill other than a Basic or Defensive Consumes all of your Primary Resource to increase your damage up to 100% for 1 second.", "upgrade": "—" },
    { "name": "Qua", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 50 Offering (Overflow: Increased Duration) Cooldown: 1 second Gain 10% Movement Speed for 5 seconds, up to 50%.", "upgrade": "—" },
    { "name": "Que", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 500 Offering (Overflow: Increased Duration) Cooldown: 1 second Invoke the Druid's Earthen Bulwark Skill for 3 seconds, granting yourself a Barrier.", "upgrade": "—" },
    { "name": "Tam", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 25 Offering Cast a non-Channeled Core Skill.", "upgrade": "—" },
    { "name": "Teb", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 100 Offering (Overflow: Increase damage by 1% per Offering) Cooldown: 1 second Invoke the Necromancer's Iron Maiden Skill, dealing damage over time and counterattacking damage from enemies.", "upgrade": "—" },
    { "name": "Tec", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 50 Offering (Overflow: Up to 100% Increased Size) Cooldown: 1 seconds Invoke the Barbarian's Earthquake, dealing damage to enemies within.", "upgrade": "—" },
    { "name": "Ton", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 20 Offering (Overflow: Increased Meteorites Spawned) Cooldown: 1 seconds Invoke the Sorcerer's Meteorites, dealing damage to enemies.", "upgrade": "—" },
    { "name": "Tun", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 25 Offering (Overflow: Increased Grenades Spawned) Cooldown: 1 seconds Invoke the Rogue's Stun Grenades, Stunning and dealing damage to enemies.", "upgrade": "—" },
    { "name": "Tzic", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 200 Offering (Overflow: Increase damage by 1% per Offering) Cooldown: 1 second Invoke the Spiritborn's Concussive Stomp Skill, dealing damage and Knocking Down enemies.", "upgrade": "—" },
    { "name": "Ur", "type": "Ritual", "season": "Eternal", "rarity": "Magic", "effect": "Gain: 10 Offering Your Minion or Companion kills an enemy or dies.", "upgrade": "—" },
    { "name": "Wat", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 100 Offering (Overflow: Increase duration) Cooldown: 1 second Invoke the Necromancer's Decrepify Skill, Weakening and Slowing enemies.", "upgrade": "—" },
    { "name": "Xal", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 300 Offering (Overflow: Gain More Maximum Life) Cooldown: 3 seconds Gain 20% Maximum Life for 6 seconds.", "upgrade": "—" },
    { "name": "Xan", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 300 Offering (Overflow: Increase Duration) Cooldown: 1 seconds Your next attack will cause your hits to be a guaranteed Critical Strike and Overpower for 0.35 seconds.", "upgrade": "—" },
    { "name": "Xol", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 150 Offering Invoke a Skill from another Class.", "upgrade": "—" },
    { "name": "Yax", "type": "Ritual", "season": "Eternal", "rarity": "Magic", "effect": "Gain: 200 Offering Drink a Healing Potion.", "upgrade": "—" },
    { "name": "Yom", "type": "Invocation", "season": "Eternal", "rarity": "Legendary", "effect": "Requires: 500 Offering (Overflow: Increase Stun Duration) Cooldown: 5 seconds Invoke the Druid's Petrify Skill, Stunning enemies and increasing your Critical Strike Damage against them.", "upgrade": "—" },
    { "name": "Yul", "type": "Ritual", "season": "Eternal", "rarity": "Legendary", "effect": "Gain: 50 Offering Cast a Skill with a Cooldown.", "upgrade": "—" },
    { "name": "Zan", "type": "Ritual", "season": "Eternal", "rarity": "Rare", "effect": "Gain: 200 Offering Cast an Ultimate Skill.", "upgrade": "—" },
    { "name": "Zec", "type": "Invocation", "season": "Eternal", "rarity": "Rare", "effect": "Requires: 100 Offering (Overflow: Further Reduced Cooldown) Cooldown: 1 seconds Reduce your active Ultimate Cooldown by 1 seconds.", "upgrade": "—" },
    { "name": "Zid", "type": "Invocation", "season": "Eternal", "rarity": "Magic", "effect": "Requires: 25 Offering (Overflow: Increase Damage) Cooldown: 1 seconds Invoke the Paladin's Blessed Spear, striking nearby to enemies.", "upgrade": "—" }
  ],
  "archivedRunes": [
    { "name": "Tir", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 300 Offering Gain +2 Primary Resource on Kill for 8 seconds, up to +8.", "upgrade": "—" },
    { "name": "Eth", "type": "Ritual", "season": "Seasonal", "rarity": "Magic", "effect": "Gain: 600 Offering Avoid spending Primary Resource while fighting for 5 seconds.", "upgrade": "3 Tir" },
    { "name": "Ith", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 175 Offering Gain +5 Weapon Damage for 5 seconds, up to +125.", "upgrade": "3 Eth" },
    { "name": "Tal", "type": "Ritual", "season": "Seasonal", "rarity": "Magic", "effect": "Gain: 3 Offering Deal Damage over Time.", "upgrade": "3 Ith" },
    { "name": "Ral", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 400 Offering Gain 250% Gold Find for 7 seconds.", "upgrade": "3 Tal" },
    { "name": "Ort", "type": "Ritual", "season": "Seasonal", "rarity": "Magic", "effect": "Gain: 1 Offering Deal Non-Physical Direct Damage.", "upgrade": "3 Ral" },
    { "name": "Amn", "type": "Ritual", "season": "Seasonal", "rarity": "Magic", "effect": "Gain: 4 Offering Deal Thorns Damage.", "upgrade": "3 Thul + Chipped Topaz" },
    { "name": "Sol", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 350 Offering Gain 15% Damage Reduction for ? seconds.", "upgrade": "—" },
    { "name": "Mal", "type": "Ritual", "season": "Seasonal", "rarity": "Magic", "effect": "Gain: 666 Offering Invoke your Prime Evil power.", "upgrade": "—" },
    { "name": "Ist", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 1000 Offering Invoke your Prime Evil power.", "upgrade": "2 Mal + Flawless Amethyst" },
    { "name": "Lo", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 600 Offering Gain 25% Deadly Strike Chance for 10 seconds.", "upgrade": "2 Ohm + Flawless Diamond" },
    { "name": "Ber", "type": "Invocation", "season": "Seasonal", "rarity": "Magic", "effect": "Requires: 200 Offering Lucky Hit: Your next 5 skills have up to a 10% Chance to deliver a Crushing Blow.", "upgrade": "2 Lo + Grand Topaz" }
  ]
};
