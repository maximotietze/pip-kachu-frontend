<script>
      let { data } = $props();

</script>

{#if data.equipos.length === 0}
    <p>No hay equipos disponibles.</p>
{:else}
    <h1>Listado de equipos</h1>
   <table>
    <thead>
        <tr>
            <th>Nombre</th>
            <th>Acciones</th>
        </tr>
    </thead>
    <tbody>
        {#each data.equipos as equipo}
        <tr>
            <td><a href="/equipos/{equipo.id}">{equipo.nombre}</a></td>
            <td>
                <form method="POST" action="?/borrar_equipo">
                    <input type="hidden" name="equipo_id" value={equipo.id}>
                    <button>
                        Eliminar Equipo
                    </button>
                </form>
            </td>
        </tr>
        {/each}
    </tbody>
</table>
{/if}

 <form method="POST" action="?/crear_equipo">
                    <input type="text" name="nombre_equipo">
                    <button>
                        crear Equipo
                    </button>
</form>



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