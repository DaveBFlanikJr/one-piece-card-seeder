import {seedAllSets} from "./retrieve-data"
import { upsertCards } from "./inserter";
import pool from "./db";
import Card from "./card-interfaces";

async function main() {
  const cards = await seedAllSets();

  // find duplicates
  const seen = new Map<string, Card>();
  const duplicates: Card[] = [];

  for (const card of cards) {
    if (seen.has(card.id)) {
      duplicates.push(card);
    } else {
      seen.set(card.id, card);
    }
  }

  if (duplicates.length > 0) {
    console.log(`\nDuplicates found: ${duplicates.length}`);
    duplicates.forEach(c => console.log(`  ${c.id} - ${c.name_en} - ${c.card_type} - set: ${c.set_id}`));
  }

  const deduped = Array.from(seen.values());
  console.log(`\nTotal fetched: ${cards.length}`);
  console.log(`After dedup: ${deduped.length}`);

  await upsertCards(deduped);
  await pool.end();
}

main();
