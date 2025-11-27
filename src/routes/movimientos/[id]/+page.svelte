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
    max-width: 1400px;
    margin: 2rem auto;
    padding: 2rem;
    font-family: 'Segoe UI', Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background: #f0f4f8;
    border-radius: 12px;
}


.grilla {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 2rem;
}


.card {
    background: #ffffff;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}


.movimiento-descripcion {
    grid-column: 1 / 2;
}

.movimiento-descripcion h1 {
    font-size: 1.8rem;
    color: #1d3557;
    margin-bottom: 0.5rem;
    text-align: center;
}

.movimiento-descripcion h2 {
    font-size: 1.2rem;
    color: #457b9d;
    margin-bottom: 0.5rem;
}

.efecto-descripcion {
    background: #f1faee;
    padding: 1rem;
    border-radius: 10px;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
}


.movimiento-info {
    grid-column: 2 / 3;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.info-grilla, .stats-grid {
    display: grid;
    gap: 0.5rem;
    text-align: center;
}

.info-grilla {
    grid-template-columns: 1fr 1fr;
    text-transform: capitalize;
}

.stats-grid {
    grid-template-columns: repeat(3, 1fr);
}

.info-grilla h3, .stats-grid h2 {
    font-size: 1rem;
    color: #1d3557;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.stat-value {
    font-weight: 700;
    font-size: 1.5rem;
    color: #e63946;
}


.movimiento-pokemons {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
}

.movimiento-pokemons h2 {
    grid-column: 1 / -1;
    font-size: 1.5rem;
    color: #1d3557;
    margin-bottom: 1rem;
    text-align: center;
}

.caja-info {
    background: #fefae0;
    border-radius: 12px;
    padding: 1rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    text-align: center;
}

.caja-info h2 {
    font-size: 1.2rem;
    color: #457b9d;
    text-align: center;
    margin-bottom: 0.5rem;
}


.pokemon-lista {
    max-height: 150px;
    text-transform: capitalize;
    overflow-y: auto;
    padding-left: 0;
}

.pokemon-lista ul {
    list-style: none;
    margin: 0;
    padding: 0;
}

.pokemon-lista li {
    margin: 0.3rem 0;
}

.pokemon-lista a {
    color: #1d3557;
    text-decoration: none;
    font-weight: 500;
}

.pokemon-lista a:hover {
    color: #e63946;
    text-decoration: underline;
}


.tipo-badge {
    display: inline-block;
    padding: 0.3rem 0.6rem;
    margin: 0.2rem;
    border-radius: 8px;
    font-size: 0.85rem;
    color: #fff;
    font-weight: 600;
    text-transform: capitalize;
}


.tipo-fuego { background-color: #f08030; }
.tipo-agua { background-color: #6890f0; }
.tipo-planta { background-color: #78c850; }
.tipo-electrico { background-color: #f8d030; color: #000; }
.tipo-hielo { background-color: #98d8d8; color: #000; }
.tipo-lucha { background-color: #c03028; }
.tipo-normal { background-color: #a8a878; color: #000; }


.pokemon-lista, .stats-grid {
    scrollbar-width: thin;
    scrollbar-color: #ccc transparent;
}

.pokemon-lista::-webkit-scrollbar,
.stats-grid::-webkit-scrollbar {
    width: 6px;
}

.pokemon-lista::-webkit-scrollbar-thumb,
.stats-grid::-webkit-scrollbar-thumb {
    background-color: #ccc;
    border-radius: 3px;
}

</style>