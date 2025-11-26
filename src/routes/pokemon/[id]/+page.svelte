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
        {#each data.pokemon.evoluciones as evolucion}
            <a href="/pokemon/{evolucion.id}" class="evolucion-card">
                <img src={evolucion.imagen} alt={evolucion.nombre} />
                <span>{evolucion.nombre}</span>
            </a>
        {/each}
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
    :root {
    --bg: #f0f3ff;
    --card: #ffffff;
    --text: #1c1c1c;
    --subtext: #6b6b6b;
    --radius: 16px;
    --shadow: 0 6px 14px rgba(0,0,0,0.08);

    --accent: #4c6fff;
    --accent-soft: #e4e9ff;

    --chip-bg: #4c6fff;
    --chip-text: #ffffff;
}

body {
    font-family: "Inter", sans-serif;
    background: var(--bg);
    color: var(--text);
}



.pokemon-detallado {
    display: flex;
    justify-content: center;
    padding: 2.5rem;
}

.pokemon-info {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1.8rem;
    width: 95%;
}



.card {
    background: var(--card);
    border-radius: var(--radius);
    padding: 1.6rem;
    box-shadow: var(--shadow);
    border: 1px solid #e3e6f3;
}



.pokemon-imagen {
    composes: card;
    text-align: center;
    text-transform: capitalize;
}

.pokemon-imagen h1 {
    margin-bottom: 1.2rem;
    font-size: 1.9rem;
    font-weight: 700;
    color: var(--accent);
}



.pokemon-tipos {
    composes: card;
    text-align: center;
}

.tipos {
    display: flex;
    justify-content: center;
    gap: 0.6rem;
    flex-wrap: wrap;
}

.tipo-value {
    background: var(--chip-bg);
    padding: .45rem 1.1rem;
    border-radius: 20px;
    color: var(--chip-text);
    font-weight: 600;
    font-size: 0.95rem;
    text-transform: capitalize;
}


.pokemon-estadisticas {
    composes: card;
    grid-column: span 3;
}

.stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.3rem;
    margin-top: 1rem;
}

.stats h2 {
    text-align: center;
    font-size: 1rem;
    color: var(--subtext);
    font-weight: 600;
}

.stat-value {
    background: var(--accent-soft);
    padding: .8rem;
    border-radius: var(--radius);
    text-align: center;
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--accent);
}


.pokemon-evoluciones {
    composes: card;
    grid-column: span 2;
}

.evoluciones ul {
    list-style: none;
    padding: 0;
    max-height: 240px;
    overflow-y: auto;
}

.evoluciones li {
    display: flex;
    align-items: center;
    padding: .4rem 0;
    gap: .8rem;
}

.evoluciones img {
    width: 45px;
    background: #f7f8ff;
    border-radius: 10px;
    padding: .3rem;
}



.pokemon-debilidades {
    composes: card;
}

.pokemon-debilidades li {
    background: var(--accent-soft);
    margin-bottom: .4rem;
    padding: .6rem;
    border-radius: var(--radius);
    color: var(--accent);
    font-weight: 700;
    text-align: center;
    text-transform: capitalize;
}
.pokemon-evoluciones {
    composes: card;
    grid-column: span 2;
}

.evoluciones {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;

    justify-content: center; 
    align-items: center;
    margin-left: 35%;
}

.evolucion-card {
    background: #f7f8ff;
    border: 1px solid #dfe3f7;
    border-radius: 14px;
    padding: 0.8rem;
    
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;

    transition: 0.2s ease;
}


.evolucion-card img {
    width: 85px;         
    height: 85px;
    object-fit: contain;
    background: white;
    border-radius: 12px;
    padding: 0.4rem;
    box-shadow: var(--shadow);
}


.evolucion-card span {
    margin-top: 0.5rem;
    font-weight: 700;
    color: var(--accent);
    text-transform: capitalize;
    font-size: 1.1rem;
}

.evolucion-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.12);
    background: white;
}



.pokemons-movimiento {
    composes: card;
    grid-column: span 3;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}



.pokemons-movimiento h1 {
    grid-column: 1 / -1;
}
.caja-info {
    background: #f7f8ff;
    padding: 1rem;
    border-radius: var(--radius);
    border: 1px solid #dfe3f7;
    margin-bottom: 1.3rem;
}

.movimiento-lista ul {
    list-style: none;
    text-align: center;
    padding: 0;
    max-height: 250px;
    overflow-y: auto;
}

.movimiento-lista li {
    padding: .3rem 0;
}

h1, h2 {
    margin-bottom: .6rem;
    text-align: center;
}

</style>