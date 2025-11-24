<script>
     let {data} = $props()
     import { goto } from "$app/navigation";
     import { page } from "$app/stores";
     
    let nombreBusqueda = $state('');
    let pokemonSeleccionado = $state(null);
    let apodoIntegrante = $state('');     function buscarPokemon() {
         const url = new URL($page.url);
         if (nombreBusqueda) {
             url.searchParams.set('buscar_pokemon', nombreBusqueda);
         } else {
             url.searchParams.delete('buscar_pokemon');
         }
         goto(url.toString());
     }
     
     function limpiarBusqueda() {
         nombreBusqueda = '';
         const url = new URL($page.url);
         url.searchParams.delete('buscar_pokemon');
         goto(url.toString());
     }
     
     function seleccionarPokemon(pokemon) {
         pokemonSeleccionado = pokemon;
         limpiarBusqueda();
     }
     
     function cancelarSeleccion() {
         pokemonSeleccionado = null;
         apodoIntegrante = '';
     }
     
     function handleKeydown(event) {
         if (event.key === "Enter") buscarPokemon();
         if (event.key === "Escape") limpiarBusqueda();
     }
     

</script>

<h1>Informacion del equipo {data.equipo.nombre}</h1>

<h2>Agregar Integrante</h2>

{#if pokemonSeleccionado === null}
    <div class="busqueda-section">
        <p><strong>Buscar Pokemon:</strong></p>
        <div>
            <input 
                type="text"
                bind:value={nombreBusqueda}
                placeholder="Escribe el nombre del pokemon"
                autocomplete="off"
                onkeydown={handleKeydown}
            >
            <button onclick={buscarPokemon} class="btn btn-primary">Buscar</button>
            {#if nombreBusqueda || (data.pokemons && data.pokemons.length > 0)}
                <button onclick={limpiarBusqueda} class="btn btn-secondary">Limpiar</button>
            {/if}
        </div>
        
        {#if data.pokemons && data.pokemons.length > 0}
            <h3>Resultados:</h3>
            <div class="resultados-pokemon">
                {#each data.pokemons as pokemon}
                    <div class="pokemon-card">
                        <img src={pokemon.imagen} alt={pokemon.nombre} width="60">
                        <p>{pokemon.nombre}</p>
                        <button onclick={() => seleccionarPokemon(pokemon)} class="btn btn-primary">
                            Seleccionar
                        </button>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
{:else}
    <div class="pokemon-seleccionado">
        <p><strong>Pokemon seleccionado:</strong> {pokemonSeleccionado.nombre}</p>
        <img src={pokemonSeleccionado.imagen} alt={pokemonSeleccionado.nombre} width="70">
        
        <form method="POST" action="?/agregar_integrante" class="form-inline">
            <input type="hidden" name="id_pokemon" value={pokemonSeleccionado.id}>
            <input type="text" name="apodo" bind:value={apodoIntegrante} placeholder="Apodo del pokemon" required>
            <button type="submit" class="btn btn-primary">Agregar</button>
            <button type="button" onclick={cancelarSeleccion} class="btn btn-secondary">Cancelar</button>
        </form>
    </div>
{/if}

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
            <th>Acciones</th>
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
            <td>
                <form method="POST" action="?/eliminar_integrante" style="display: inline;">
                    <input type="hidden" name="integrante_id" value={integrante.id}>
                    <button type="submit" class="btn btn-danger">Eliminar</button>
                </form>
                <a href="/equipos/{data.equipo.id}/editar/{integrante.id}" class="btn btn-primary">Editar</a>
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
    h1, h2 {
        text-align: center;
    }
    
    .btn {
        padding: 0.5rem 1rem;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        font-weight: 500;
        transition: background 0.2s, transform 0.1s;
    }
    
    .btn:hover {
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
        background-color: #6c757d;
        color: white;
    }
    
    .btn-secondary:hover {
        background-color: #5a6268;
    }
    
    .btn-danger {
        background-color: #e63946;
        color: white;
    }
    
    .btn-danger:hover {
        background-color: #d62828;
    }
    
    a.btn {
        text-decoration: none;
        display: inline-block;
    }
    
    .busqueda-section {
        max-width: 800px;
        margin: 2rem auto;
        padding: 1rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .resultados-pokemon {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .pokemon-card {
        background: #f8f9fa;
        padding: 1rem;
        border-radius: 8px;
        text-align: center;
        transition: transform 0.2s;
    }
    
    .pokemon-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    
    .pokemon-card p {
        margin: 0.5rem 0;
        font-weight: 600;
        text-transform: capitalize;
    }
    
    .pokemon-seleccionado {
        max-width: 600px;
        margin: 2rem auto;
        padding: 1.5rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        text-align: center;
    }
    
    .form-inline {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-top: 1rem;
    }
    
    input[type="text"] {
        padding: 0.5rem 0.7rem;
        border-radius: 8px;
        border: 1px solid #ccc;
        min-width: 180px;
        font-size: 14px;
    }
    
    input[type="text"]:focus {
        outline: none;
        border-color: #0077b6;
        box-shadow: 0 0 3px #0077b6;
    }
    

</style>