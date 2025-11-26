<script>
    let { data,form } = $props();
    import { enhance } from '$app/forms';
  
     
</script>

<h1>Equipos</h1>


{#if data.equipos.length === 0}
  <p class="mensaje neutral">No hay equipos disponibles.</p>
{:else}
  <div class="cards-container">
    {#each data.equipos as equipo}
      <div class="card">
        <a href="/equipos/{equipo.id}" class="card-title">{equipo.nombre}</a>
        <form method="POST" action="?/borrar_equipo" class="card-actions">
          <input type="hidden" name="equipo_id" value={equipo.id}>
          <button type="submit" class="btn btn-danger">Eliminar</button>
        </form>
      </div>
    {/each}
  </div>
{/if}

<h2>Crear Equipo</h2>
<form method="POST" action="?/crear_equipo" use:enhance class="form-inline">
  <input type="text" name="nombre_equipo" placeholder="Nombre del equipo" required />
  <button type="submit" class="btn btn-primary" onclick={mostrar}>Crear</button>
</form>


{#if data.equipos.length!=0}
<h2>Actualizar Equipo</h2>
<form method="POST" action="?/actualizar_equipo" class="form-inline" use:enhance>
  <select name="equipo_id">
    {#each data.equipos as equipo}
      <option value={equipo.id}>{equipo.nombre}</option>
    {/each}
  </select>
  <input type="text" name="nombre" placeholder="Nuevo nombre" required />
  <button type="submit" class="btn btn-primary">Actualizar</button>
</form>
{/if}

{#if form?.error}
     <div class="error-box">
        <span class="icon">⚠️</span>
        <p class="msg">{form.error}</p>
    </div>
{/if}


<style>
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
        box-shadow: 0 2px 8px rgba(255, 0, 0, 0.15);
        animation: aparecer 0.2s ease-out;
    }

    .icon {
        font-size: 1.4rem;
    }

    .msg {
        margin: 0;
        font-weight: 600;
    }

    @keyframes aparecer {
        from {
            opacity: 0;
            transform: translateY(-4px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

  body {
    font-family: 'Inter', sans-serif;
    background: #f5f7fa;
    color: #333;
    margin: 0;
    padding: 0 1rem;
  }

  h1, h2 {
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

  .mensaje.error {
    background-color: #ffe5e5;
    color: #e63946;
  }

  .mensaje.success {
    background-color: #e0f7f1;
    color: #2a9d8f;
  }

  .mensaje.neutral {
    background-color: #fff3e0;
    color: #f4a261;
  }

  .cards-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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

  .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0,0,0,0.12);
  }

  .card-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: #0077b6;
    text-decoration: none;
    margin-bottom: 0.8rem;
  }

  .card-title:hover {
    text-decoration: underline;
  }

  .card-actions {
    display: flex;
    gap: 0.5rem;
  }

  .form-inline {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }

  input[type="text"], select {
    padding: 0.5rem 0.7rem;
    border-radius: 8px;
    border: 1px solid #ccc;
    min-width: 180px;
    font-size: 14px;
  }

  input[type="text"]:focus, select:focus {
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

  .btn-danger {
    background-color: #0077b6;
    color: white;
  }

  .btn-danger:hover {
    background-color: #023e8a;
  }
</style>