
import { error } from '@sveltejs/kit';

export async function load({ params, url }) {
    let apiUrl = new URL(`http://localhost:8000/api/equipos/${params.id}`)
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw error(response.status, "Equipo no encontrado");
    }
    const equipo = await response.json();
    
    let pokemons = [];
    const buscarPokemon = url.searchParams.get('buscar_pokemon');
    if (buscarPokemon) {
        let pokemonUrl = new URL('http://localhost:8000/api/pokemon/')
        pokemonUrl.searchParams.set('nombre_parcial', buscarPokemon)
        pokemonUrl.searchParams.set('limit', '50')
        pokemonUrl.searchParams.set('offset', '0')
        const pokemonResponse = await fetch(pokemonUrl);
        if (pokemonResponse.ok) {
            pokemons = await pokemonResponse.json();
        }
    }
    
    return {
        equipo,
        pokemons
    };
}

export const actions = {
    agregar_integrante: async({ params, request })=>{
        const data=await request.formData()
        const id_pokemon = parseInt(data.get('id_pokemon'))
        const apodo = data.get('apodo')
        let url=new URL(`http://localhost:8000/api/equipos/${params.id}/integrantes`)
        const response = await fetch(url,{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_pokemon: id_pokemon,
                apodo: apodo
            })
        })
        if (!response.ok){
            throw error(response.status, "Error al agregar integrante")
        }
    },
    
    eliminar_integrante: async({ params, request })=>{
        const data=await request.formData()
        let url=new URL(`http://localhost:8000/api/equipos/${params.id}/integrantes/${data.get('integrante_id')}`)
        const response = await fetch(url,{
            method:'DELETE'
        })
        if (!response.ok){
            throw error(response.status, "Error al eliminar integrante")
        }
    }
}
