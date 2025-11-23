<script>
    let { data } = $props();
</script>

<div class="movimiento-detallado">
    <div class="grilla">
        <div class="movimiento-descripcion">
            <h1>{data.movimiento.nombre}</h1>   
            <h2>Descripción</h2>
            <div class="efecto-descripcion">
                <p>{data.movimiento.efecto}</p>
            </div>
        </div>
        <div class="movimiento-info">
            <div class="info-grilla">
                <h3>Tipo</h3>
                <h3>Categoría</h3>
                <div class="stat-value">
                    <p>{data.movimiento.tipo.nombre}</p>
                </div>
                <div class="stat-value">
                    <p>{data.movimiento.categoria}</p>
                </div>
            </div>
            <div class="stats-grid">
                <h2>Potencia</h2>
                <h2>Precisión</h2>
                <h2>PP</h2>
                <div class="stat-value">
                    <p>{data.movimiento.potencia}</p>
                </div>
                <div class="stat-value">
                    <p>{data.movimiento.precision}</p>
                </div>
                <div class="stat-value">
                    <p>{data.movimiento.usos}</p>
                </div>
            </div>
        </div>
        <div class="movimiento-pokemons">
            <h2>Pokemons que lo aprenden por</h2>
            <div class="caja-info">
                <h2>Huevo</h2>
                <div class="pokemon-lista">
                    <ul>
                        {#each data.movimiento.pokemon_por_huevo as huevo}
                            <li><a href="/pokemon/{huevo.id}">{huevo.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
            <div class="caja-info">
                <h2>Nivel</h2>
                <div class="pokemon-lista">
                    <ul>
                        {#each data.movimiento.pokemon_por_nivel as nivel}
                            <li><a href="/pokemon/{nivel.id}">{nivel.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
            <div class="caja-info">
                <h2>Máquina</h2>
                <div class="pokemon-lista">
                    <ul>
                        {#each data.movimiento.pokemon_por_maquina as maquina}
                            <li><a href="/pokemon/{maquina.id}">{maquina.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
        </div>
    </div>
</div>
<style>
    .movimiento-detallado {
        width: 1400px; 
        justify-content: center;
        align-items: center;
        padding-top: 10rem;
        margin: 0 auto;
    }
    .grilla {
        display: grid;
        grid-template-columns: 0.5fr 1fr 1fr;
        border: 2px solid black;
    }
    .movimiento-info {
        display: grid;
        grid-template-columns: 1fr;
        border: 1px solid black;
        padding: 1rem;
    }
    .movimiento-descripcion {
        border: 1px solid black;
        padding: 1rem;
    }
    .movimiento-pokemons {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        border: 1px solid black;
    }
    .movimiento-pokemons h2 {
        text-align: center;
        font-size: 2.5rem;
        grid-column: 1 / -1;
    }
    .pokemon-lista {
        text-transform: capitalize;
        max-height: 300px;
        flex: 1;
        overflow-y: auto;
    }
    .caja-info {
        border: 1px solid black;
    }
    .caja-info h2 {
        border-bottom: 1px solid black;
        align-items: center;
        margin-top: 0.7rem;
        margin-bottom: 0;
        padding-bottom: 20px;
    }
    .stats-grid {
        display: grid;
        border: 1px solid black;
        grid-template-columns: 1fr 1fr 1fr;
        text-align: center;
        margin-top: 10px;
    }
    .stat-value {
        font-weight: bold;
        font-size: 3.5rem;
        text-transform: capitalize;
    }
    .efecto-descripcion {
        border: 1px solid black;
        padding: 10px;
        margin-top: 10px;
    }
    .info-grilla {
        display: grid;
        grid-template-columns: 1fr 1fr;
        border: 1px solid black;    
        text-align: center;
        font-size: 1.2rem;
    }
    .info-grilla h3 {
        margin-bottom: 0.5rem;
    }
</style>