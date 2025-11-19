
import { error } from '@sveltejs/kit';

export async function load({ params, url }) {
    let apiUrl = new URL(`http://localhost:8000/api/equipos/${params.id}`)
    const response = await fetch(apiUrl);
    const equipo = await response.json();
     if (!response.ok) {
        throw error(response.status, "Equipo no encontrado");
    }
    return {
        equipo
    };
}