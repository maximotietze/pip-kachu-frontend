<script>
    let { data } = $props();
    let queryParam = $state('');
    let param = $state('');
    import Pagination from '$lib/components/Pagination.svelte';
    import Search from '$lib/components/Search.svelte';
</script>

<h1>Lista de Pokemons</h1>
<div>
    <Pagination currentPage={data.currentPage} pageSize={data.pageSize} lastPage={data.lastPage} />
    <select bind:value={queryParam}>
    <option disabled selected>Filtrar por:</option>
    <option value="nombre_parcial" >Nombre</option>
    <option value="tipo" >Tipo (ID)</option>
    <option value="min_stat" >Estadistica minima</option>
    </select>
    <Search query={queryParam === 'nombre_parcial' ? data.nombre : 
           queryParam === 'tipo' ? data.tipo_id : 
           queryParam === 'min_stat' ? data.min_stat : ''} possibleParams={['nombre_parcial', 'tipo', 'min_stat']} queryParam={queryParam} placeholder="Buscar" />
</div>
<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Imagen</th>
            <th>Tipo 1</th>
            <th>Tipo 2</th>
        </tr>
    </thead>
    <tbody>
        {#each data.pokemons as pokemon}
        <tr>
            <td>{pokemon.id}</td>
            <td>{pokemon.nombre}</td>
            <td><img src={pokemon.imagen} alt={pokemon.nombre} width="75" /></td>
            <td>{pokemon.tipos[0].nombre}</td>
            <td>{pokemon.tipos[1]?.nombre || 'No tiene'}</td>
        </tr>
        {/each}
    </tbody>
</table>
<style>
    table {
        width: 100%;
    }
    tr {
        display: flex;
        padding: 5px;
        border: 1px solid;
        text-align: center;
    }
    th, td {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 20px;
        text-transform: capitalize;
    }
</style>