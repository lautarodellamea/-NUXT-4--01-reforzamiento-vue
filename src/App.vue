<template>
  <div>
    <h1>Mi carrito de compras</h1>
    <ShoppingCart
      v-for="product in products"
      :name="product.name"
      :quantity="product.quantity"
      @decrement="() => handleDecreaseQuantity(product.id)"
      @increment="() => handleIncreaseQuantity(product.id)"
    />

    <Suspense>
      <PokmonInfo />
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import PokmonInfo from "./components/PokmonInfo.vue";
import ShoppingCart from "./components/ShoppingCart.vue";
import { useProducts } from "./composable/useProducts";

const { products, handleDecreaseQuantity, handleIncreaseQuantity } =
  useProducts();
</script>
