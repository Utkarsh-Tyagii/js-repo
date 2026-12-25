const marvel_heroes = ["thor", "ironman", "spiderman"]
const dc_heroes = ["flash", "superman", "batman"]
marvel_heroes.push(dc_heroes)
// console.log(marvel_heroes);
// console.log(marvel_heroes[3][1]);

// const allheroes = marvel_heroes.concat(dc_heroes)
// console.log(allheroes);

const all_new_heros = [...marvel_heroes,...dc_heroes]
console.log(all_new_heros);

