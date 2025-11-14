import { parse } from 'svelte/compiler';

export async function load({ url }) {
    const page = parseInt(url.searchParams.get('page')) || 0;
    const pageSize = parseInt(url.searchParams.get('pageSize')) || 50;
    const offset = page * pageSize;
    const nombre = url.searchParams.get('nombre_parcial') || '';
    const tipo = url.searchParams.get('tipo') || '';
    const min_stat = url.searchParams.get('min_stat') || '';
    let apiUrl = new URL('http://localhost:8000/api/pokemon/')
    apiUrl.searchParams.set('limit', pageSize.toString());
    apiUrl.searchParams.set('offset', offset.toString());
    if (nombre)apiUrl.searchParams.set('nombre_parcial', nombre);
    if (tipo)apiUrl.searchParams.set('tipo', tipo);
    if (min_stat)apiUrl.searchParams.set('min_stat', min_stat);
    const response = await fetch(apiUrl);
    if (!response.ok) {
        return {
            pokemons: []
        };
    }
    const pokemons = await response.json();
    const lastPage = pokemons.length != pageSize;

    return {
        pokemons,
        currentPage: page,
        pageSize,
        lastPage,
        nombre,
        tipo,
        min_stat
    };
}
