import { computed, onMounted, ref, watch } from "vue";

export const useFetch = <T>(url: string | (() => string)) => {
  const data = ref<T | null>(null);
  const hasError = ref(false);
  const error = ref<Error | null>(null);
  const isLoading = ref(true);

  // cache
  const fetchCache = new Map<string, T>();

  const reactiveUrl = computed(() => {
    if (typeof url === "function") {
      return url();
    }
    return url;
  });

  onMounted(() => {
    fetchData();
  });

  watch(reactiveUrl, () => {
    fetchData();
  });

  async function fetchData() {
    if (fetchCache.has(reactiveUrl.value)) {
      data.value = fetchCache.get(reactiveUrl.value);
      return;
    }

    isLoading.value = true;
    hasError.value = false;
    error.value = null;

    try {
      const response = await fetch(reactiveUrl.value);
      const responseData = await response.json();
      data.value = responseData;

      fetchCache.set(reactiveUrl.value, responseData);
    } catch (err) {
      hasError.value = true;
      error.value = err as Error;
      console.error(error);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    data: data,
    hasError: hasError,
    error: error,
    isLoading: isLoading,
  };
};
