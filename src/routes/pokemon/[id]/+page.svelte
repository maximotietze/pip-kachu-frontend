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
    padding: 1rem;
}

.pokemon-info {
    display: grid;
    grid-template-columns: 1fr 1.5fr 2fr;
    gap: 1.5rem;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 6px 15px rgba(0,0,0,0.1);
    padding: 1.5rem;
    max-width: 1200px;
    width: 100%;
}

.pokemon-imagen {
    text-align: center;
    border-radius: 12px;
    padding: 0.5rem;
    background: #f7f7f7;
}

.pokemon-detalles, .pokemon-tipos, .pokemon-estadisticas, .pokemon-evoluciones, .pokemon-movimientos {
    border-radius: 12px;
    padding: 0.8rem;
    background: #f7f7f7;
    box-shadow: inset 0 0 4px rgba(0,0,0,0.05);
}

.pokemon-detalles p {
    margin: 0.3rem 0;
}

.pokemon-tipos, .pokemon-evoluciones {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
}

.tipo {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #e0f7fa;
    padding: 0.5rem;
    border-radius: 10px;
    width: 100%;
}

.debilidades-lista {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.3rem;
    max-height: 100px;
    overflow-y: auto;
}

.pokemon-estadisticas .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.8rem;
}

.pokemon-estadisticas p {
    background: #ffe0b2;
    padding: 0.4rem;
    border-radius: 8px;
    text-align: center;
    font-weight: 500;
}

.pokemon-movimientos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
}

.tipo-movimientos ul {
    list-style: none;
    padding-left: 0;
    max-height: 200px;
    overflow-y: auto;
}

.tipo-movimientos li {
    margin: 0.2rem 0;
}

.tipo-movimientos a {
    text-decoration: none;
    color: #0077b6;
    transition: color 0.2s;
}

.tipo-movimientos a:hover {
    color: #023e8a;
    text-decoration: underline;
}

.evoluciones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
}

.evoluciones img {
    vertical-align: middle;
    border-radius: 8px;
}

h1, h2, h3 {
    text-align: center;
    text-transform: capitalize;
    margin-bottom: 0.5rem;
    color: #023e8a;
}
</style>