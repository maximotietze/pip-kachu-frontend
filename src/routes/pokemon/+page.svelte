<script>
    let { data } = $props();
    let nombreActivado = $state(true);
    let tipoActivado = $state(false);
    let minStatActivado = $state(false);
    let nombre_param = $state('');
    let tipo_param = $state('');
    let min_stat_param = $state('');
    let placeholder_nombre = "Buscar por nombre parcial";
    let placeholder_min_stat = "Buscar por estadistica minima";
    import Pagination from '$lib/components/Pagination.svelte';
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";

    function buscar() {
        const url = new URL($page.url);
        if (nombreActivado) url.searchParams.set('nombre_parcial', nombre_param);
        else url.searchParams.delete('nombre_parcial');
        if (tipoActivado) url.searchParams.set('tipo', tipo_param);
        else url.searchParams.delete('tipo');
        if (minStatActivado) url.searchParams.set('min_stat', min_stat_param);
        else url.searchParams.delete('min_stat');
        goto(url.toString());
    }

    function limpiar() {
        const url = new URL($page.url);
        url.searchParams.delete('nombre_parcial');
        url.searchParams.delete('tipo');
        url.searchParams.delete('min_stat');
        nombreActivado = false;
        tipoActivado = false;
        minStatActivado = false;
        goto(url.toString());
    }

    function handleKeydown(event) {
        if (event.key === "Escape") buscar();
        if (event.key === "Enter") buscar();
    }
</script>

<h1>Lista de Pokémons</h1>

<div class="pagination-container">
    <Pagination currentPage={data.currentPage} pageSize={data.pageSize} lastPage={data.lastPage} />
    <div class="filtros">
        <div class="filtro">
            <label>
                <input type="checkbox" bind:checked={nombreActivado}>
                Nombre
            </label>
            {#if nombreActivado}
                    <input
                    type="text"
                    bind:value={nombre_param}
                    placeholder={placeholder_nombre}
                    autocomplete="off"
                    onkeydown={handleKeydown}
                    />
            {/if}
        </div>
        <div class="filtro">
            <label>
                <input type="checkbox" bind:checked={tipoActivado}>
                Tipo
            </label>
            {#if tipoActivado}
                <select bind:value={tipo_param}>
                    <option value="" disabled selected>Seleccione un tipo</option>
                    {#each data.tipos as tipo}
                        <option value={tipo.id}>{tipo.nombre}</option>
                    {/each}
                </select>
            {/if}
        </div>
        <div class="filtro">
            <label>
                <input type="checkbox" bind:checked={minStatActivado}>
                Estadística Mínima
            </label>
            {#if minStatActivado}
                    <input
                    type="text"
                    bind:value={min_stat_param}
                    placeholder={placeholder_min_stat}
                    autocomplete="off"
                    onkeydown={handleKeydown}
                    />
            {/if}
        </div>
        {#if nombreActivado || tipoActivado || minStatActivado}
            <button class="search-button" onclick={buscar}>Buscar</button>
            <button class="clear-button" onclick={limpiar}>Reset</button>  
        {/if}
    </div>
    <div class="filtro">
        <label>
            <input type="checkbox" bind:checked={minStatActivado}>
            Estadística Mínima
        </label>
        {#if minStatActivado}
            <input
                type="text"
                bind:value={min_stat_param}
                placeholder={placeholder_min_stat}
                autocomplete="off"
                onkeydown={handleKeydown}
            />
        {/if}
    </div>

    {#if nombreActivado || tipoActivado || minStatActivado}
        <button class="btn btn-primary" onclick={buscar}>Buscar</button>
        <button class="btn btn-secondary" onclick={limpiar}>Reset</button>
    {/if}
</div>

<div class="cards-container">
    {#each data.pokemons as pokemon}
        <div class="pokemon-card">
            <img src={pokemon.imagen} alt={pokemon.nombre} class="pokemon-img" />
            <div class="pokemon-info">
                <a href="/pokemon/{pokemon.id}" class="pokemon-name">{pokemon.nombre}</a>
            </div>
        </div>
    {/each}
</div>

<style>
    body {
        font-family: 'Inter', sans-serif;
        background: #f5f7fa;
        color: #333;
        margin: 0;
        padding: 1rem;
    }

    h1 {
        text-align: center;
        margin-bottom: 1rem;
        color: #222;
    }

   .filtros {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1.5rem;
    background: #fefefe;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.filtro {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    min-width: 180px;
    font-size: 14px;
}

.filtro label {
    font-weight: 500;
    color: #333;
    display: flex;
    align-items: center;
    gap: 0.4rem;
}

.filtro input[type="text"], .filtro select {
    padding: 0.5rem 0.6rem;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
    width: 100%;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.filtro input[type="text"]:focus, .filtro select:focus {
    outline: none;
    border-color: #0077b6;
    box-shadow: 0 0 5px rgba(0,119,182,0.3);
}

.filtros button {
    padding: 0.5rem 1rem;
    border-radius: 8px;
    border: none;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
}

.filtros button:hover {
    transform: translateY(-1px);
}

.btn-primary {
    background-color: #0077b6;
    color: white;
}

.btn-primary:hover {
    background-color: #023e8a;
}

.btn-secondary {
    background-color: #adb5bd;
    color: white;
}

.btn-secondary:hover {
    background-color: #868e96;
}

    /* Cards de Pokémon */
    .cards-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 1rem;
        max-width: 1000px;
        margin: 0 auto;
    }

    .pokemon-card {
        background: white;
        border-radius: 12px;
        padding: 1rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        transition: transform 0.2s, box-shadow 0.2s;
    }

    .pokemon-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 6px 16px rgba(0,0,0,0.12);
    }

    .pokemon-img {
        width: 80px;
        height: 80px;
        object-fit: contain;
        margin-bottom: 0.5rem;
    }

    .pokemon-name {
        font-weight: 600;
        color: #0077b6;
        text-decoration: none;
        font-size: 1rem;
        margin-bottom: 0.3rem;
    }

    .pokemon-name:hover {
        text-decoration: underline;
    }

    .pokemon-id {
        font-size: 0.85rem;
        color: #555;
        margin-bottom: 0.3rem;
    }

    .pokemon-tipos span {
        font-size: 0.85rem;
        font-weight: 500;
        color: #222;
    }

    .pagination-container {
        display: flex;
        justify-content: center;
        margin-bottom: 1rem;
    }
</style>