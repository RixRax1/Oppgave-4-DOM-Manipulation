const pokemons = [
  {
    name: "Goldeen",
    type: "Water",
    hp: 70,
    weakness: ["Electric", "Grass"],
    abilities: ["Swift swim", "Water veil"],
  },
  {
    name: "Ponyta",
    type: "Fire",
    hp: 70,
    weakness: ["Water", "Rock"],
    abilities: ["Run away", "Flash fire"],
  },
  {
    name: "Roselia",
    type: "Grass",
    hp: 80,
    weakness: ["Fire", "Ice"],
    abilities: ["Natural cure", "Soothing sent"],
  },
  {
    name: "Pikachu",
    type: "Electric",
    hp: 90,
    weakness: ["Ground", "Water"],
    abilities: ["Thunderbolt", "Volt Tackle"],
  },
  {
    name: "Quaxly",
    type: "Water",
    hp: 70,
    weakness: ["Grass", "Electric"],
    abilities: ["Reckless Charge", "Water Splash"],
  },
  {
    name: "Eevee",
    type: "Normal",
    hp: 190,
    weakness: ["Ice", "Rock"],
    abilities: ["Run away", "Tail whip"],
  },
  {
    name: "Sylveon",
    type: "Fairy",
    hp: 110,
    weakness: ["Normal", "Psychic"],
    abilities: ["Dazzling gleam", "Moonblast"],
  },
  {
    name: "Haunter",
    type: "Ghost",
    hp: 80,
    weakness: ["Ghost", "Psychic"],
    abilities: ["Levitate", "Bite"],
  },
  {
    name: "Swablu",
    type: "Flying",
    hp: 50,
    weakness: ["Electric", "Rock", "Ice"],
    abilities: ["Peck", "Natural cure"],
  },
  {
    name: "Clefairy",
    type: "Fairy",
    hp: 150,
    weakness: ["Poison", "Steel"],
    abilities: ["Cute charm", "Magic guard"],
  },
  {
    name: "Charmeleon",
    type: "Fire",
    hp: 90,
    weakness: ["Water", "Rock"],
    abilities: ["Whip", "Blaze"],
  },
  {
    name: "Mr. Mime",
    type: "Psychic",
    hp: 50,
    weakness: ["Posion", "Ghost", "Steel"],
    abilities: ["Soundproof", "Filter"],
  },
];

// Target card-container
const container = document.querySelector("#card-container");

// Loop through the pokemons array
for (let pokemon of pokemons) {
  // Create a card (article)
  const card = document.createElement("article");

  // give the new article a class of card
  card.classList.add("pokemon-card");
  // add an extra class based on type
  card.classList.add(pokemon.type.toLowerCase());

  // Create H2
  const title = document.createElement("h2");
  // give h2 some text content
  title.textContent = pokemon.name;
  // give h2 a class of pokemon-name
  title.classList.add("pokemon-name");

  // create img
  const image = document.createElement("img");
  image.src = `images/${pokemon.name}.jpeg`;
  image.alt = `a ${pokemon.type} type pokemon named ${pokemon.name}`;
  image.classList.add("pokemon-image");

  // create type paragraph
  const type = document.createElement("p");
  type.textContent = `Type: ${pokemon.type}`;
  // add a class
  type.classList.add("pokemon-type");

  // create hp paragraph
  const hp = document.createElement("p");
  hp.textContent = `HP: ${pokemon.hp}`;
  // add a class
  hp.classList.add("pokemon-hp");

  // create weakness paragraph
  const weakness = document.createElement("p");
  weakness.textContent = `Weakness: ${pokemon.weakness.join(", ")}`;
  // add a class
  weakness.classList.add("pokemon-weakness");

  // create abilities paragraph
  const abilities = document.createElement("p");
  abilities.textContent = `Abilities: ${pokemon.abilities.join(", ")}`;
  // add a class
  abilities.classList.add("pokemon-abilities");

  // 10% chance of shiney card
  const isShiny = Math.random() < 0.1;
  if (isShiny) {
    card.classList.add("shiny");
    hp.textContent = `Hp: ${pokemon.hp + 20} (+20 shiny bonus!)`;
  }

  // append h2, img, p, p, p into the card (article)
  card.append(title, image, type, weakness, abilities, hp);

  // append the article to the container
  container.append(card);
}
