<script>
  import { enhance } from '$app/forms';
  let { data, form } = $props();
</script>

<h1>Información del equipo: {data.equipo.nombre}</h1>

{#if data.equipo.integrantes.length === 0}
  <p class="mensaje neutral">No hay integrantes en el equipo.</p>
{:else}
  <h2>Lista de integrantes</h2>
  <div class="cards-container">
    {#each data.equipo.integrantes as integrante}
      <div class="card">
        <h3>{integrante.apodo}</h3>
        <p>{integrante.pokemon?.nombre}</p>
        <img src={integrante.pokemon?.imagen} alt={integrante.pokemon?.nombre} />

        {#if integrante.movimientos?.length}
          <h4>Movimientos</h4>
          <ul>
            {#each integrante.movimientos as movimiento}
              <li>{movimiento.nombre}</li>
            {/each}
          </ul>
        {:else}
          <p class="mensaje neutral">No tiene movimientos</p>
        {/if}
          <form method="POST" action="?/eliminar_integrante" use:enhance style="margin-top:0.5rem">
            <input type="hidden" name="integrante_id" value={integrante.id} />
            <button type="submit" class="btn btn-danger">Eliminar integrante</button>
          </form>
      </div>
    {/each}
  </div>
{/if}

<h2>Añadir Integrante</h2>
<form method="POST" action="?/crear_integrante" use:enhance class="form-inline">
  <input type="text" name="apodo_integrante" placeholder="Apodo del integrante" required />
  <select name="id_pokemon_integrante">
    {#each data.lista_pokemones as pokemon}
      <option value={pokemon.id}>{pokemon.nombre}</option>
    {/each}
  </select>
  <button type="submit" class="btn btn-primary">Crear</button>
</form>


{#if data.equipo.integrantes.length!=0}
<h2>Agregar Movimiento</h2>
<form method="POST" action="?/agregar_movimiento" use:enhance class="form-inline">
  <select name="integrante_id" required>
    <option value="" disabled selected>Selecciona integrante</option>
    {#each data.equipo.integrantes as integrante}
      <option value={integrante.id}>{integrante.apodo}</option>
    {/each}
  </select>
  <select name="id_movimiento" required>
    <option value="" disabled selected>Selecciona movimiento</option>
    {#each data.lista_movimientos as movimiento}
      <option value={movimiento.id}>{movimiento.nombre}</option>
    {/each}
  </select>
  <button type="submit" class="btn btn-primary">Añadir movimiento</button>
</form>


<h2>Editar integrante</h2>
<form method="POST" action="?/actualizar_integrante" use:enhance class="form-inline">
  <select name="integrante_id" required>
    <option value="" disabled selected>Selecciona integrante</option>
    {#each data.equipo.integrantes as integrante}
      <option value={integrante.id}>{integrante.apodo}</option>
    {/each}
  </select>
  <input type="text" name="apodo" placeholder="Nuevo apodo" required />
    <div class="grupo-movimientos">
    {#each [1,2,3,4] as i}
      <div class="campo-movimiento">
        {#if i === 1}
          <select name="movimientos" required>
            <option value="" disabled selected>Selecciona movimiento (obligatorio)</option>
            {#each data.lista_movimientos as movimiento}
              <option value={movimiento.id}>{movimiento.nombre}</option>
            {/each}
          </select>
        {:else}
          <select name="movimientos">
            <option value="" disabled selected>Selecciona movimiento</option>
            {#each data.lista_movimientos as movimiento}
              <option value={movimiento.id}>{movimiento.nombre}</option>
            {/each}
          </select>
        {/if}
      </div>
    {/each}
  </div>
  <button type="submit" class="btn btn-primary">Actualizar</button>
</form>
{/if}





{#if form?.error}
  {#if data.equipo.integrantes.length === 6}
    <div class="error-box">
      <span class="icon">⚠️</span>
      <p class="msg">Máximo de integrantes alcanzado</p>
    </div>
  {:else}
    <div class="error-box">
      <span class="icon">⚠️</span>
      <p class="msg">{form.error}</p>
    </div>
  {/if}
{/if}


<style>
  h1, h2, h3, h4 {
    text-align: center;
    color: #222;
    margin: 1rem 0;
  }

  .mensaje {
    text-align: center;
    font-weight: 500;
    margin: 0.5rem 0;
    padding: 0.5rem;
    border-radius: 6px;
    width: fit-content;
    margin-left: auto;
    margin-right: auto;
  }
  .mensaje.neutral { background-color: #fff3e0; color: #f4a261; }

.cards-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr); 
    gap: 1rem;
    margin: 1rem auto;
    max-width: 900px; 
}

  .card {
    background: white;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .card p {
    text-transform: capitalize;
  }
  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0,0,0,0.12);
  }

  .card img {
    width: 80px;
    height: 80px;
    margin-bottom: 0.5rem;
  }

  ul {
    padding-left: 1rem;
  }

  .form-inline {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }

  input[type="text"], input[type="number"], select {
    padding: 0.5rem 0.7rem;
    border-radius: 8px;
    border: 1px solid #ccc;
    min-width: 180px;
    font-size: 14px;
  }

  input:focus, select:focus {
    outline: none;
    border-color: #0077b6;
    box-shadow: 0 0 3px #0077b6;
  }

  .btn {
    padding: 0.5rem 1rem;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-weight: 500;
    transition: background 0.2s, transform 0.1s;
  }
  .btn-primary {
    background-color: #0077b6;
    color: white;
  }
  .btn-primary:hover { background-color: #023e8a; }

  .error-box {
    background: #ffe3e3;
    border: 1px solid #ffb3b3;
    color: #b10000;
    padding: 1rem 1.2rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    font-size: 1rem;
    max-width: 400px;
    margin: 1rem auto;
    box-shadow: 0 2px 8px rgba(255,0,0,0.15);
    animation: aparecer 0.2s ease-out;
  }

  .icon { font-size: 1.4rem; }
  .msg { margin: 0; font-weight: 600; }

  @keyframes aparecer {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .grupo-movimientos {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
  }
  .campo-movimiento {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 180px;
  }
</style>
