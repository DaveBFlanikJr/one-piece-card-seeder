

async function test() {
  const response = await fetch("https://www.optcgapi.com/api/sets/OP14-EB04/");
  const result = await response.json();

  const op14Cards = result.filter((c: any) => c.card_set_id.startsWith("OP14"));
  const eb04Cards = result.filter((c: any) => c.card_set_id.startsWith("EB04"));
  const other = result.filter((c: any) => !c.card_set_id.startsWith("OP14") && !c.card_set_id.startsWith("EB04"));

  console.log(`OP14 cards: ${op14Cards.length}`);
  console.log(`EB04 cards: ${eb04Cards.length}`);
  console.log(`Other: ${other.length}`);
  console.log(`Total: ${result.length}`);

  console.log(op14Cards[0]);
  console.log(eb04Cards[0]);
  console.log(other[0]);
}

test();
