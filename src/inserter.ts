import pool from "./db";
import Card from "./card-interfaces";

export async function upsertCards(cards: Card[]): Promise<void> {
  const client = await pool.connect();

  try {
    const chunkSize = 100;
    for (let i = 0; i < cards.length; i += chunkSize) {
      const chunk = cards.slice(i, i + chunkSize);

      const keys = Object.keys(chunk[0]).filter(k => k !== 'created_at' && k !== 'updated_at');
      const columns = keys.join(", ");
      const updates = keys.map(k => `${k} = EXCLUDED.${k}`).join(", ");

      const placeholders = chunk.map((_, rowIndex) =>
        `(${keys.map((_, colIndex) => `$${rowIndex * keys.length + colIndex + 1}`).join(", ")})`
      ).join(", ");

      const values = chunk.flatMap(card => keys.map(k => (card as any)[k]));

      await client.query(`
        INSERT INTO cards (${columns})
        VALUES ${placeholders}
        ON CONFLICT (id) DO UPDATE SET
          ${updates},
          updated_at = NOW()
      `, values);
      console.log(`Upserted ${Math.min(i + chunkSize, cards.length)}/${cards.length}`);
    }
    console.log(`✓ Done`);
  } finally {
    client.release();
  }
}
