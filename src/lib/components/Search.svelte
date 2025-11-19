<script>
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";

    let { query, possibleParams, queryParam, placeholder } = $props();

    function filter() {
        const url = new URL($page.url);
        possibleParams.forEach(param => url.searchParams.delete(param));
        url.searchParams.set(queryParam, query);
        goto(url.toString());
    }

    function clearSearch() {
       const url = new URL($page.url);
       possibleParams.forEach(param => url.searchParams.delete(param));
       goto(url.toString());
   }
   function handleKeydown(event) {
       if (event.key === "Escape") clearSearch();
       if (event.key === "Enter") filter();
   }
</script>

<div>
    <input
    type="text"
    bind:value={query}
    {placeholder}
    autocomplete="off"
    onkeydown={handleKeydown}
    />
    <button class="search-button" onclick={filter}>Buscar</button>  
    <button class="clear-button" onclick={clearSearch}>Reset</button>
</div>