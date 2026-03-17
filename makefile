.PHONY: install seed help

help:
	@echo "cardarb-seeder"
	@echo ""
	@echo "Commands:"
	@echo "  make install   - install dependencies"
	@echo "  make seed      - run the card catalog seeder"

install:
	npm install

seed:
	@echo "Making sure .env exists..."
	@test -f .env || (echo "ERROR: .env file not found. Copy .env.example to .env and add your DATABASE_URL" && exit 1)
	@echo "Running seeder..."
	npx tsx src/main.ts
