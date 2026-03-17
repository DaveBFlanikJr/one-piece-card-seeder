# cardarb-seeder

## What this is

A one-time data seeder that populates the `cards` table in the CardArb PostgreSQL database.

## Why it exists

Before any price comparison can happen, the system needs to know what cards exist. This repo handles that — fetch the card catalog once, store it, move on.

Every other repo in the CardArb ecosystem assumes this has already been run.

## What it does

1. Hits optcgapi.com to fetch all cards across booster sets (OP-01 to OP-13, EB-01 to EB-03, PRB-01, PRB-02)
2. Fetches all 880+ promo cards in one shot
3. Maps each card to the CardArb schema
4. Upserts everything into the Supabase `cards` table

## What it does NOT do

- It does not scrape prices — that's `cardarb-scraper`
- It does not serve any API — that's `cardarb-backend`
- It does not run on a schedule — run it manually when needed

## When to run it again

- A new set releases and optcgapi has added it
- The cards table gets corrupted or wiped
- You're setting up a new environment

Just add the new set to `SET_MAP` in `src/sets.ts` and run again. Upserts are safe — existing cards won't be duplicated.

## What's missing (intentionally)

- JP card names — `name_jp` is null for all cards. Will be enriched later via a separate source
- DON!! cards — separate endpoint, different structure, low priority
- Starter deck cards — low priority for v1
- OP-14, OP-15, EB-04 — optcgapi hasn't added these yet

## Setup
```bash
git clone https://github.com/yourname/cardarb-seeder
cd cardarb-seeder
make install
make seed
```

## Environment

Copy `.env.example` to `.env` and add your Supabase connection string:
```
DATABASE_URL=postgresql://postgres.xxxx:[YOUR-PASSWORD]@aws-1-us-east-1.pooler.supabase.com:5432/postgres
```

> ⚠️ **Important:** Use the **Session Pooler** URL from Supabase, not the Direct Connection.
> Supabase → Connect → Connection String → Method: Session Pooler
> Direct connection uses IPv6 which causes `EHOSTUNREACH` errors on most local machines.

## Running
```bash
make install   # install dependencies
make seed      # run the seeder
```

## Repo structure
```
cardarb-seeder/
├── src/
│   ├── main.ts              # entry point
│   ├── retrieve-data.ts     # fetches from optcgapi.com
│   ├── inserter.ts          # upserts into Supabase
│   ├── db.ts                # Postgres connection
│   ├── sets.ts              # SET_MAP with EN/JP set names
│   └── card-interfaces.ts   # Card type definition
├── db/
│   └── schema.sql           # run once in Supabase SQL editor before seeding
├── .env.example
├── .gitignore
├── Makefile
├── package.json
└── README.md
```

## Supabase setup

1. Create a new Supabase project
2. Go to SQL Editor and run the contents of `db/schema.sql`
3. Go to Connect → Connection String → Session Pooler
4. Copy the URL, replace `[YOUR-PASSWORD]`, and add it to `.env`

## CardArb ecosystem
```
cardarb-seeder      →  populates cards table (this repo, run once)
cardarb-scraper     →  populates prices table (runs every 30 min)
cardarb-backend     →  reads DB, serves API
cardarb-web         →  frontend
```
