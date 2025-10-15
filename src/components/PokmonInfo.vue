<template>
  <div v-if="pokemon">
    <h2>#{{ pokemon.id }} {{ pokemon.name }}</h2>
    <img :src="pokemon.image" :alt="pokemon.name" />

    <div>
      <button :disabled="pokemonId === 1" @click="pokemonId--">Anterior</button>
      <h3>PokemonId {{ pokemonId }}</h3>
      <button @click="pokemonId++">Siguiente</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useFetch } from "../composable/useFetch";
import type { PokeapiPokemonResponse } from "../interfaces/pokeapi-pokemon.response";

interface Pokemon {
  id: number;
  name: string;
  image: string;
}

const pokemon = ref<Pokemon | null>(null);
const pokemonId = ref(1);

// const response = await fetch(
//   `https://pokeapi.co/api/v2/pokemon/${pokemonId.value}`
// );

// const responseData = await response.json();

const { data, hasError, isLoading } = await useFetch<PokeapiPokemonResponse>(
  () => `https://pokeapi.co/api/v2/pokemon/${pokemonId.value}`
);

watch(data, (newPokemon) => {
  if (!newPokemon) return;

  pokemon.value = {
    id: newPokemon.id,
    name: newPokemon.name,
    image: newPokemon.sprites.front_default,
  };
});

console.log({ data });
</script>

<style scoped></style>
