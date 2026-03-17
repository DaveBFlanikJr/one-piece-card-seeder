CREATE TABLE IF NOT EXISTS cards (
  id                TEXT PRIMARY KEY,
  name_en           TEXT NOT NULL,
  name_jp           TEXT,
  card_type         TEXT NOT NULL,
  game              TEXT NOT NULL DEFAULT 'one_piece',
  set_id            TEXT NOT NULL,
  set_name_en       TEXT,
  set_name_jp       TEXT,
  rarity            TEXT,
  card_category     TEXT,
  card_color        TEXT,
  card_cost         TEXT,
  card_power        TEXT,
  counter_amount    INTEGER,
  attribute         TEXT,
  sub_types         TEXT,
  card_text         TEXT,
  card_image        TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cards_set_id ON cards(set_id);
CREATE INDEX IF NOT EXISTS idx_cards_card_type ON cards(card_type);
CREATE INDEX IF NOT EXISTS idx_cards_rarity ON cards(rarity);
