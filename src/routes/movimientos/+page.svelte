<script>
    let { data } = $props();
    let nombreActivado = $state(true);
    let tipoActivado = $state(true);
    let nombre_param = $state('');
    let tipo_param = $state('');
    let placeholder_nombre = "Buscar por nombre parcial";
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
        }
        if (tipoActivado) {
            url.searchParams.set('tipo', tipo_param);
            if (!nombreActivado) {
                url.searchParams.delete('nombre_parcial');
            }
        }
        goto(url.toString());
    }
    function limpiar() {
        const url = new URL($page.url);
        url.searchParams.delete('nombre_parcial');
        url.searchParams.delete('tipo');
        nombreActivado = false;
        tipoActivado = false;
        goto(url.toString());
    }

    function handleKeydown(event) {
        if (event.key === "Escape") buscar();
        if (event.key === "Enter") filter();
    }
</script>

<h1>Lista de Movimientos</h1>
<div>
    <Pagination currentPage={data.currentPage} pageSize={data.pageSize} lastPage={data.lastPage}/>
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
        {#if nombreActivado || tipoActivado}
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
            <th>Tipo</th>
            <th>Categoria</th>
        </tr>
    </thead>
    <tbody>
        {#each data.movimientos as movimiento}
        <tr>
            <td>{movimiento.id}</td>
            <td><a href="movimientos/{movimiento.id}">{movimiento.nombre}</a></td>
            <td>{movimiento.tipo.nombre}</td>
            <td>{movimiento.categoria}</td>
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
    }
    h1 {
        text-align: center;
    }
</style>