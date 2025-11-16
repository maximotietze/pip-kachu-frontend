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
        if (nombreActivado) {
            url.searchParams.set('nombre_parcial', nombre_param);
            if (!tipoActivado) {
                url.searchParams.delete('tipo');
            }
            if (!minStatActivado) {
                url.searchParams.delete('min_stat');
            }
        }
        if (tipoActivado) {
            url.searchParams.set('tipo', tipo_param);
            if (!nombreActivado) {
                url.searchParams.delete('nombre_parcial');
            }
            if (!minStatActivado) {
                url.searchParams.delete('min_stat');
            }
        }
        if (minStatActivado) {
            url.searchParams.set('min_stat', min_stat_param);
            if (!nombreActivado) {
                url.searchParams.delete('nombre_parcial');
            }
            if (!tipoActivado) {
                url.searchParams.delete('tipo');
            }
        }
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
        if (event.key === "Enter") filter();
    }
</script>

<h1>Lista de Pokemons</h1>
<div>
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
                Estadistica Minima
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
</div>
<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Tipo 1</th>
            <th>Tipo 2</th>
        </tr>
    </thead>
    <tbody>
        {#each data.pokemons as pokemon}
        <tr>
            <td>{pokemon.id}</td>
            <td><a href="/pokemon/{pokemon.id}">{pokemon.nombre}</a><img src={pokemon.imagen} alt={pokemon.nombre} width="70"></td>
            <td>{pokemon.tipos[0].nombre}</td>
            <td>{pokemon.tipos[1]?.nombre || 'No tiene'}</td>
        </tr>
        {/each}
    </tbody>
</table>
<style>
    table {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
    }
    tr {
        text-align: center;
    }
    th, td {
        padding: 1rem;
        border: 1px solid;
        font-size: 20px;
        text-transform: capitalize;
        text-align: center;
    }
    td img {
        vertical-align: middle;
        padding-left: 5px;
    }
    h1 {
        text-align: center;
    }
</style>