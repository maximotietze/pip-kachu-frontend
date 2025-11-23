<script>
  import favicon from '$lib/assets/favicon.svg';
  import Header from './Header.svelte';
  import Footer from './Footer.svelte';
  import '/src/app.css';
  
  let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app">
    <Header />

    <main>
        {@render children()}
    </main>
  
    <Footer />
</div>

<style>
    main {
        flex: 1;
    }
</style>

