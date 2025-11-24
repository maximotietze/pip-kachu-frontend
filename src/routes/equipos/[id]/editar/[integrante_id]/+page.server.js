import { error } from '@sveltejs/kit';

export async function load({ params }) {
    let apiUrl = new URL(`http://localhost:8000/api/equipos/${params.id}`)
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw error(response.status, "Equipo no encontrado");
    }
    const equipo = await response.json();
    
    const integrante = equipo.integrantes.find(i => i.id == params.integrante_id);
    if (!integrante) {
        throw error(404, "Integrante no encontrado");
    }
    
    let pokemonUrl = new URL(`http://localhost:8000/api/pokemon/${integrante.pokemon.id}`)
    const pokemonResponse = await fetch(pokemonUrl);
    if (!pokemonResponse.ok) {
        throw error(pokemonResponse.status, "Pokemon no encontrado");
    }
    const pokemon = await pokemonResponse.json();
    
    const movimientosDisponibles = pokemon.movimientos_huevo.concat(pokemon.movimientos_nivel).concat(pokemon.movimientos_maquina);
    
    return {
        equipo,
        integrante,
        movimientosDisponibles
    };
}

export const actions = {
    editar: async({ params, request })=>{
        const data = await request.formData()
        const apodo = data.get('apodo')
        const movimientos = []
        for (let i = 0; i < 4; i++) {
            const mov = data.get(`movimiento_${i}`)
            if (mov) {
                movimientos.push(parseInt(mov))
            }
        }
        
        let url = new URL(`http://localhost:8000/api/equipos/${params.id}/integrantes/${params.integrante_id}`)
        const response = await fetch(url,{
            method:'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                apodo: apodo,
                movimientos: movimientos
            })
        })
        if (!response.ok){
            throw error(response.status, "Error al editar integrante")
        }
    }
}
