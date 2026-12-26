import { leerIngrediente } from "./despensa.js";

// TheMealDB está en inglés: se traduce lo que se busca, las categorías y los países.
const POR_CLAVE = {
  papa: "potatoes", huevo: "eggs", cebolla: "onion", ajo: "garlic", tomate: "tomatoes", zanahoria: "carrots", morron: "red pepper",
  zapallo: "butternut squash", verde: "spinach", hongos: "mushrooms", limon: "lemon", fideos: "spaghetti", arroz: "rice", lentejas: "lentils",
  garbanzos: "chickpeas", carne: "beef", pollo: "chicken", pescado: "cod", jamon: "bacon", queso: "parmesan", manteca: "butter", leche: "milk",
  pan: "bread", harina: "flour", azucar: "sugar",
};
const POR_PALABRA = {
  salmon: "salmon", atun: "tuna", camarones: "prawns", langostinos: "prawns", cerdo: "pork", cordero: "lamb", berenjena: "aubergine",
  jengibre: "ginger", chocolate: "chocolate", manzana: "apples", banana: "banana", crema: "double cream", miel: "honey", choclo: "sweetcorn",
  palta: "avocado", coco: "coconut milk", porotos: "kidney beans", brocoli: "broccoli", pepino: "cucumber", naranja: "orange", frutillas: "strawberries",
};
const CATEGORIAS = {
  Beef: "Carne", Breakfast: "Desayuno", Chicken: "Pollo", Dessert: "Postres", Goat: "Cabra", Lamb: "Cordero", Miscellaneous: "Varios",
  Pasta: "Pastas", Pork: "Cerdo", Seafood: "Pescados y mariscos", Side: "Acompañamientos", Starter: "Entradas", Vegan: "Vegana", Vegetarian: "Vegetariana",
};
// TheMealDB nombra el origen con el gentilicio o con el país, según la receta.
const COCINAS = Object.fromEntries(
  Object.entries({
    Alemania: ["German", "Germany"], "Arabia Saudita": ["Saudi Arabian", "Saudi Arabia"], Argelia: ["Algerian", "Algeria"], Argentina: ["Argentinian", "Argentine"],
    Australia: ["Australian"], Austria: ["Austrian"], Bélgica: ["Belgian", "Belgium"], Bolivia: ["Bolivian"], Brasil: ["Brazilian", "Brazil"], Canadá: ["Canadian", "Canada"],
    Chile: ["Chilean"], China: ["Chinese"], Colombia: ["Colombian"], "Corea del Sur": ["South Korean", "South Korea"], Croacia: ["Croatian", "Croatia"], Cuba: ["Cuban"],
    Dinamarca: ["Danish", "Denmark"], Ecuador: ["Ecuadorean"], Egipto: ["Egyptian", "Egypt"], Eslovaquia: ["Slovakian", "Slovakia"], España: ["Spanish", "Spain"],
    "Estados Unidos": ["American", "United States"], Filipinas: ["Filipino", "Philippines"], Finlandia: ["Finnish", "Finland"], Francia: ["French", "France"],
    Grecia: ["Greek", "Greece"], Hungría: ["Hungarian", "Hungary"], India: ["Indian"], Indonesia: ["Indonesian"], Irán: ["Iranian", "Iran"], Irlanda: ["Irish", "Ireland"],
    Israel: ["Israeli"], Italia: ["Italian", "Italy"], Jamaica: ["Jamaican"], Japón: ["Japanese", "Japan"], Kenia: ["Kenyan", "Kenya"], Líbano: ["Lebanese", "Lebanon"],
    Malasia: ["Malaysian", "Malaysia"], Marruecos: ["Moroccan", "Morocco"], México: ["Mexican", "Mexico"], Noruega: ["Norwegian", "Norway"], "Países Bajos": ["Dutch", "Netherlands"],
    Pakistán: ["Pakistani", "Pakistan"], Paraguay: ["Paraguayan"], Perú: ["Peruvian", "Peru"], Polonia: ["Polish", "Poland"], Portugal: ["Portuguese"],
    "Reino Unido": ["British", "United Kingdom", "English", "Scottish", "Welsh"], Rumania: ["Romanian", "Romania"], Rusia: ["Russian", "Russia"], Siria: ["Syrian", "Syria"],
    Sudáfrica: ["South African", "South Africa"], Suecia: ["Swedish", "Sweden"], Suiza: ["Swiss", "Switzerland"], Tailandia: ["Thai", "Thailand"], Túnez: ["Tunisian", "Tunisia"],
    Turquía: ["Turkish", "Turkey", "Türkiye"], Ucrania: ["Ukrainian", "Ukraine"], Uruguay: ["Uruguayan"], Venezuela: ["Venezuelan", "Venezulan"], Vietnam: ["Vietnamese"], "": ["Unknown"],
  }).flatMap(([pais, nombres]) => nombres.map((nombre) => [nombre, pais])),
);

const sinAcentos = (texto) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const ingredienteEnIngles = (texto) => {
  const { clave, nombre } = leerIngrediente(texto);
  const palabra = sinAcentos(String(texto)).split(/[^a-z]+/).find((p) => POR_PALABRA[p]);
  return POR_PALABRA[palabra] ?? POR_CLAVE[clave] ?? nombre;
};

export const nombreCategoria = (categoria) => CATEGORIAS[categoria] ?? categoria ?? "";
export const nombreCocina = (area) => COCINAS[area] ?? area ?? "";

export const extraerMeals = (respuesta) => {
  const meals = respuesta?.data?.meals ?? respuesta?.data;
  if (Array.isArray(meals)) return meals.filter((meal) => meal?.idMeal);
  return meals?.idMeal ? [meals] : [];
};

export const obtenerPasosMealDB = (instrucciones) => {
  const limpios = String(instrucciones ?? "")
    .split(/\r?\n/)
    .map((linea) => linea.replace(/^\s*(?:step\s*\d+\s*[:.-]?|\d+\s*[.)]|[-•▢*])\s*/i, "").trim())
    .filter(Boolean);
  if (limpios.length !== 1) return limpios;

  // Un solo párrafo: un paso por oración. Una oración muy corta sigue con la próxima.
  return limpios[0].split(/(?:\.\s+)/).reduce((pasos, oracion) => {
    const texto = /[.!?]$/.test(oracion) ? oracion : `${oracion}.`;
    const anterior = pasos.at(-1);
    return anterior && anterior.length < 10 ? [...pasos.slice(0, -1), `${anterior} ${texto}`] : [...pasos, texto];
  }, []);
};

const enlaceSeguro = (url) => (/^https?:\/\//i.test(url ?? "") ? url : "");

export const prepararMeal = (meal) => ({
  id: meal.idMeal,
  nombre: meal.strMeal,
  imagenUrl: enlaceSeguro(meal.strMealThumb),
  categoria: nombreCategoria(meal.strCategory),
  cocina: nombreCocina(meal.strArea),
  ingredientes: Array.from({ length: 20 }, (_, i) => [meal[`strMeasure${i + 1}`], meal[`strIngredient${i + 1}`]])
    .filter(([, ingrediente]) => ingrediente?.trim())
    .map((partes) => partes.map((parte) => parte?.trim()).filter(Boolean).join(" ")),
  pasos: obtenerPasosMealDB(meal.strInstructions),
  fuente: enlaceSeguro(meal.strSource),
  video: enlaceSeguro(meal.strYoutube),
});

export const prepararFavorito = (favorito) => ({
  id: favorito.mealDbId,
  nombre: favorito.nombre,
  imagenUrl: enlaceSeguro(favorito.imagenUrl),
  categoria: nombreCategoria(favorito.categoria),
  cocina: nombreCocina(favorito.area),
});
