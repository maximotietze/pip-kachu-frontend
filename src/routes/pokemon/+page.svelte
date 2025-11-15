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
            <td><a href="/pokemon/{pokemon.id}">{pokemon.nombre}</a></td>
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