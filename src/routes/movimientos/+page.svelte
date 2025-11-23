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
   div {
    padding: 1rem;
}

/* Título */
h1 {
    text-align: center;
    color: #023e8a;
    margin-bottom: 1rem;
}

/* Filtros */
.filtros {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1.5rem;
}

.filtro {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    background: #f7f7f7;
    padding: 0.8rem;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.filtro label {
    font-weight: 500;
    margin-bottom: 0.3rem;
}

.filtro input[type="text"],
.filtro select {
    padding: 0.4rem 0.6rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    width: 150px;
}

.search-button,
.clear-button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    margin-top: 0.5rem;
    margin-right: 0.5rem;
    transition: background 0.2s;
}

.search-button {
    background-color: #0077b6;
    color: white;
}

.search-button:hover {
    background-color: #023e8a;
}

.clear-button {
    background-color: #e0e0e0;
    color: #333;
}

.clear-button:hover {
    background-color: #bdbdbd;
}

/* Tabla */
table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 6px 15px rgba(0,0,0,0.05);
}

thead {
    background-color: #0077b6;
    color: white;
}

th, td {
    padding: 0.8rem;
    text-align: center;
    font-size: 16px;
    text-transform: capitalize;
}

tbody tr:nth-child(even) {
    background-color: #f7f7f7;
}

tbody tr:hover {
    background-color: #e0f2fe;
}

a {
    color: #023e8a;
    text-decoration: none;
    font-weight: 500;
}

a:hover {
    text-decoration: underline;
}
</style>