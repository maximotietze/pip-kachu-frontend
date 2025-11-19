<script>
    let { data } = $props();
</script>

<h1>Pokemon</h1>

<div class="pokemon-detallado">
    <div class="pokemon-info">
        <div class="pokemon-imagen">
            <img src={data.pokemon.imagen} alt={data.pokemon.nombre} width="250"/>
        </div>

        <div class="pokemon-detalles">
            <div>
                <h2>{data.pokemon.nombre}</h2>
            </div>
            <div>
                <p>Altura: {data.pokemon.altura}</p>
            </div>
            <div>
                <p>Peso: {data.pokemon.peso}</p>
            </div>
        </div>

        <div class="pokemon-tipos">
            <h2>Tipos</h2>
                {#each data.pokemon.tipos as tipo}
                    <div class="tipo">
                        <p>{tipo.nombre}</p>
                        <div class="debilidad">
                            <h3>Debilidades</h3>
                            <div class="debilidades-lista">
                                {#each tipo.debilidad as debilidad}
                                    <p>{debilidad.nombre}</p>
                                {/each}
                            </div>
                        </div>
                    </div>
                {/each}
        </div>

        <div class="pokemon-estadisticas">
            <h2>Estadisticas</h2>
            <div class="stats">
                <p>Ataque: {data.pokemon.estadisticas.ataque}</p>
                <p>Defensa: {data.pokemon.estadisticas.defensa}</p>
                <p>Ataque Especial: {data.pokemon.estadisticas.ataque_especial}</p>
                <p>Defensa Especial: {data.pokemon.estadisticas.defensa_especial}</p>
                <p>PP: {data.pokemon.estadisticas.puntos_de_golpe}</p>
                <p>Velocidad: {data.pokemon.estadisticas.velocidad}</p>
            </div>
        </div>

        <div class="pokemon-evoluciones">
            <h2>Evoluciones</h2>
                <div class="evoluciones">
                    {#each data.pokemon.evoluciones as evolucion}
                        <p><a href="/pokemon/{evolucion.id}">{evolucion.nombre}</a><img src={evolucion.imagen} alt={evolucion.nombre} width="50"/></p>
                    {/each}
                </div>
        </div>

        <div class="pokemon-movimientos">
            <div>
                <h2>Movimientos Huevo</h2>
                <div class="tipo-movimientos">
                    <ul>
                        {#each data.pokemon.movimientos_huevo as huevo}
                            <li><a href="/movimientos/{huevo.id}">{huevo.nombre}</a></li>
                        {/each}
                    </ul>
                </div>
            </div>
             <div>
                <h2>Movimientos Nivel</h2>
                <div class="tipo-movimientos">
                <ul>
                    {#each data.pokemon.movimientos_nivel as nivel}
                        <li><a href="/movimientos/{nivel.id}">{nivel.nombre}</a></li>
                    {/each}
                </ul>
                </div>
            </div>
             <div>
                <h2>Movimientos Maquina</h2>
                <div class="tipo-movimientos">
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
    .pokemon-detalles {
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
        display: grid;
        border: 1px solid black;
    }
    .pokemon-movimientos {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 1.5rem;
        border: 1px solid black;
    }
    .tipo-movimientos {
        max-height: 200px;
        overflow-y: auto;
    }
    .evoluciones {
        max-height: 200px;
        overflow-y: auto;
    }
    .stats {
        display: grid;
        border: 1px solid black;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 1.5rem;
    }
    .tipo {
        display: grid;
        grid-template-columns: 1fr 1fr;
        border: 1px solid black;
    }
    .debilidades-lista {
        max-height: 100px;
        overflow-y: auto;
    }
    h2 {
        text-align: center;
        text-transform: capitalize;
    }
</style>