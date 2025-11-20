<script>
     let {data} = $props()
</script>

<h1>Informacion del equipo {data.equipo.nombre}</h1>


<h2>Lista de integrantes del equipo</h2>
{#if data.equipo.integrantes.length == 0}
    <p>No hay integrantes en el equipo.</p>
{:else}

<table>
    <thead>
        <tr>
            <th>Apodo</th>
            <th>Pokemon</th>
            <th>Movimientos</th>
        </tr>
    </thead>
    <tbody>
        {#each data.equipo.integrantes as integrante}
        <tr>
            <td>{integrante.apodo}</td>
            <td>
                <a href="/pokemon/{integrante.pokemon.id}">{integrante.pokemon.nombre}</a>
                <img src={integrante.pokemon.imagen} alt="">
            </td>
            <td>
                {#each integrante.movimientos as movimiento}
                    <div><a href="/movimientos/{movimiento.id}">{movimiento.nombre}</a></div>
                {/each}
            </td>
        </tr>
        {/each}
    </tbody>
</table>
{/if}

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