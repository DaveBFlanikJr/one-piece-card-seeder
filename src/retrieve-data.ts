import Card from "./card-interfaces";
import { SET_MAP } from "./sets";

async function getCardsInSet(set_id: string): Promise<any[]> {
  const url = `https://www.optcgapi.com/api/sets/${set_id}/`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Response status: ${response.status}`);
    return await response.json();
  } catch(error: any) {
    console.error(`Failed to fetch ${set_id}:`, error.message);
    return [];
  }
}

async function getAllPromos(): Promise<any[]> {
  const url = `https://www.optcgapi.com/api/allPromos/`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Response status: ${response.status}`);
    return await response.json();
  } catch(error: any) {
    console.error(`Failed to fetch promos:`, error.message);
    return [];
  }
}

function mapCard(raw: any, card_type: "booster" | "promo" | "starter_deck" | "don"): Card | null {
  if (!raw.card_image_id) return null;

  const setInfo = SET_MAP.find(s => s.set_id === raw.set_id);

  return {
    id: raw.card_image_id,
    card_set_id: raw.card_set_id,
    name_en: raw.card_name,
    name_jp: null,
    card_type: card_type,
    game: "one_piece",
    set_id: raw.set_id,
    set_name_en: raw.set_name,
    set_name_jp: setInfo?.set_name_jp ?? null,
    rarity: raw.rarity,
    card_category: raw.card_type,
    card_color: raw.card_color,
    card_cost: raw.card_cost,
    card_power: raw.card_power,
    counter_amount: raw.counter_amount,
    attribute: raw.attribute,
    sub_types: raw.sub_types,
    card_text: raw.card_text,
    card_image: raw.card_image,
  }
}

export async function seedAllSets(): Promise<Card[]> {
  const allCards: Card[] = [];

  for (const set of SET_MAP) {
    console.log(`Fetching ${set.set_id} - ${set.set_name_en}...`);
    const rawSetCards = await getCardsInSet(set.set_id);
    const mapped = rawSetCards
      .map(c => mapCard(c, "booster"))
      .filter((c): c is Card => c !== null);
    allCards.push(...mapped);
    console.log(`  → ${mapped.length} cards`);
  }

  console.log(`\nFetching promos...`);
  const rawPromos = await getAllPromos();
  const mappedPromos = rawPromos
    .map(c => mapCard(c, "promo"))
    .filter((c): c is Card => c !== null);
  allCards.push(...mappedPromos);
  console.log(`  → ${mappedPromos.length} promos`);

  return allCards;
}
