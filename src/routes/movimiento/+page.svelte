<script>
    let { data } = $props();
    import Pagination from '$lib/components/Pagination.svelte';
</script>

<h1>Lista de Movimientos</h1>
<div>
    <Pagination currentPage={data.currentPage} pageSize={data.pageSize} lastPage={data.lastPage}/>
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
            <td>{movimiento.nombre}</td>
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