<script setup lang="ts">
</script>

<template>
    <main class="playground">
        <h1>Other page</h1>
        <p>Navigating here should record a SPA pageview in Umami.</p>
        <NuxtLink to="/">
            Back
        </NuxtLink>
    </main>
</template>

<style scoped>
.playground {
    font-family: ui-sans-serif, system-ui, sans-serif;
    max-width: 48rem;
    margin: 2rem auto;
    padding: 0 1rem;
}
</style>
