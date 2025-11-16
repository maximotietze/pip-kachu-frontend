import { parse } from 'svelte/compiler';
import { error } from '@sveltejs/kit';

export async function load({ params, url }) {
    let apiUrl = new URL(`http://localhost:8000/api/movimientos/${params.id}`)
    const response = await fetch(apiUrl);
    if (!response.ok) {
        return {
            movimiento: null
        };
    }
    const movimiento = await response.json();
    return {
        movimiento
    };
}