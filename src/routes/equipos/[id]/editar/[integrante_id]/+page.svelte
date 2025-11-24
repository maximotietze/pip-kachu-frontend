<script>
    import { enhance } from '$app/forms';
    import { goto } from '$app/navigation';
    
    let {data} = $props()
    
    let apodo = $state(data.integrante.apodo);
    let movimientosSeleccionados = $state(data.integrante.movimientos.map(m => m.id));
    
    function agregarQuitarMovimiento(movimientoId) {
        const index = movimientosSeleccionados.indexOf(movimientoId);
        if (index > -1) {
            movimientosSeleccionados = movimientosSeleccionados.filter(id => id !== movimientoId);
        } else {
            if (movimientosSeleccionados.length < 4) {
                movimientosSeleccionados = movimientosSeleccionados.concat([movimientoId]);
            }
        }
    }
</script>

<h1>Editar Integrante: {data.integrante.apodo}</h1>
<h2>Equipo: {data.equipo.nombre}</h2>
<h3>Pokemon: {data.integrante.pokemon.nombre}</h3>

<form method="POST" action="?/editar" use:enhance={() => {
    return async ({ result }) => {
        if (result.type === 'success') {
            goto(`/equipos/${data.equipo.id}`);
        }
    };
}}>
    <div class="form-section">
        <label for="apodo">Apodo:</label>
        <input type="text" id="apodo" name="apodo" bind:value={apodo} required>
    </div>
    
    <div class="form-section">
        <h3>Movimientos seleccionados: {movimientosSeleccionados.length}/4</h3>
        
        <div class="movimientos-lista">
            {#each data.movimientosDisponibles as movimiento}
                <label class="movimiento-item {movimientosSeleccionados.includes(movimiento.id) ? 'seleccionado' : ''}">
                    <input 
                        type="checkbox" 
                        name="movimiento_{movimientosSeleccionados.indexOf(movimiento.id)}"
                        value={movimiento.id}
                        checked={movimientosSeleccionados.includes(movimiento.id)}
                        onchange={() => agregarQuitarMovimiento(movimiento.id)}
                        disabled={!movimientosSeleccionados.includes(movimiento.id) && movimientosSeleccionados.length >= 4}
                    >
                    {movimiento.nombre}
                </label>
            {/each}
        </div>
    </div>
    
    <div class="botones">
        <button type="submit" class="btn btn-primary">Guardar</button>
        <a href="/equipos/{data.equipo.id}" class="btn btn-secondary">Cancelar</a>
    </div>
</form>

<style>
    h1, h2, h3 {
        text-align: center;
        text-transform: capitalize;
    }
    
    form {
        max-width: 800px;
        margin: 2rem auto;
        padding: 2rem;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .form-section {
        margin-bottom: 2rem;
    }
    
    label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
    }
    
    input[type="text"] {
        width: 100%;
        padding: 0.5rem;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 16px;
    }
    
    input[type="text"]:focus {
        outline: none;
        border-color: #0077b6;
        box-shadow: 0 0 3px #0077b6;
    }
    
    .movimientos-lista {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        max-height: 400px;
        overflow-y: auto;
        padding: 1rem;
        border: 1px solid #ddd;
        border-radius: 8px;
    }
    
    .movimiento-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem;
        border-radius: 4px;
        cursor: pointer;
        text-transform: capitalize;
    }
    
    .movimiento-item:hover {
        background: #f8f9fa;
    }
    
    .movimiento-item.seleccionado {
        background: #e7f3ff;
        font-weight: 600;
    }
    
    .movimiento-item input[type="checkbox"] {
        cursor: pointer;
    }
    
    .botones {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .btn {
        padding: 0.5rem 1.5rem;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        font-weight: 500;
        text-decoration: none;
        display: inline-block;
        text-align: center;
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
</style>
