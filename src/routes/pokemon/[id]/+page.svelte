<script>
    let { data } = $props();
</script>

<h1>Pokemon</h1>

<div class="pokemon-detallado">
    <div class="pokemon-info">
        <div class="pokemon-imagen">
            <h1>{data.pokemon.nombre}</h1>
            <img src={data.pokemon.imagen} alt={data.pokemon.nombre} width="250"/>
        </div>

        <div class="pokemon-tipos">
            <h1>Tipos</h1>
            <div class="tipos">
                {#each data.pokemon.tipos as tipo}
                    <div class="tipo-value">
                        <p>{tipo.nombre}</p>
                    </div>
                {/each}
            </div>
        </div>

        <div class="pokemon-estadisticas">
            <h1>Estadísticas</h1>
            <div class="stats">

                <h2>Ataque</h2>
                <h2>Defensa</h2>
                <h2>Ataque Especial</h2>
                <h2>Defensa Especial</h2>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.ataque}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.defensa}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.ataque_especial}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.defensa_especial}</p>
                </div>
                <h2>Puntos de Golpe</h2>
                <h2>Velocidad</h2>
                <h2>Altura</h2>
                <h2>Peso</h2>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.puntos_de_golpe}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.estadisticas.velocidad}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.altura}</p>
                </div>
                <div class="stat-value">
                    <p>{data.pokemon.peso}</p>
                </div>
            </div>
        </div>

        <div class="pokemon-evoluciones">
            <h1>Evoluciones</h1>
                <div class="evoluciones">
                    <ul>
                    {#each data.pokemon.evoluciones as evolucion}
                        <li><p><a href="/pokemon/{evolucion.id}">{evolucion.nombre}</a><img src={evolucion.imagen} alt={evolucion.nombre} width="50"/></p></li>
                    {/each}
                    </ul>
                </div>
        </div>

        <div class="pokemon-debilidades">
            <h1>Debilidades</h1>
                <div>
                    <ul>
                        {#each data.pokemon.tipos as tipo}
                            {#each tipo.debilidad as debilidad}
                                <li><p>{debilidad.nombre}</p></li>
                            {/each}
                        {/each}
                    </ul>
                    
                </div>
        </div>

        <div class="pokemons-movimiento">
            <h1>Movimientos que aprende por:</h1>
            <div class="caja-info">
                <h2>Huevo</h2>
                <div class="movimiento-lista">
                    <ul>
                        {#each data.pokemon.movimientos_huevo as huevo}
                            <li><a href="/movimientos/{huevo.id}">{huevo.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
            <div class="caja-info">
                <h2>Nivel</h2>
                <div class="movimiento-lista">
                    <ul>
                        {#each data.pokemon.movimientos_nivel as nivel}
                            <li><a href="/movimientos/{nivel.id}">{nivel.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
            <div class="caja-info">
                <h2>Máquina</h2>
                <div class="movimiento-lista">
                    <ul>
                        {#each data.pokemon.movimientos_maquina as maquina}
                            <li><a href="/movimientos/{maquina.id}">{maquina.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .pokemon-detallado {
        display: flex;
        justify-content: center;
    }
    .pokemon-imagen {
        text-align: center;
        border: 1px solid black;
    }
    .pokemon-tipos {
        text-align: center;
        border: 1px solid black;
    }
    .pokemon-evoluciones {
        border: 1px solid black;
    }
    .pokemon-info {
        display: grid;
        grid-template-columns: 0.5fr 0.5fr 1fr;
        border: 1px solid black;
    }
    .pokemon-estadisticas {
        border: 1px solid black;
    }
    .pokemons-movimiento {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 1.5rem;
        border: 1px solid black;
    }
    .pokemons-movimiento h1 {
        grid-column: 1 / -1;
        margin-bottom: 0;
        text-align: center;
        font-size: 2rem;
    }
    .movimiento-lista {
        max-height: 200px;
        overflow-y: auto;
    }
    .evoluciones {
        max-height: 300px;
        overflow-y: auto;
        text-transform: capitalize;
    }
    .evoluciones img {
        vertical-align: middle;
        padding-left: 5px;
    }
    .stats {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 1.5rem;
        align-items: center;
    }
    .stats h2 {
        margin: 0;
        align-items: center;
    }
    .stat-value {
        text-align: center;
        font-size: 20px;
        font-weight: bold;
    }
    .tipo-value {
        text-align: center;
        font-size: 40px;
        font-weight: bold;
    }
    .tipos {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
    }
    h2 {
        text-align: center;
        text-transform: capitalize;
    }
    h1 {
        text-align: center;
        text-transform: capitalize
    }
</style>