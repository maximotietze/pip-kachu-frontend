import { parse } from 'svelte/compiler';

export async function load({ url }) {
    const page = parseInt(url.searchParams.get('page')) || 0;
    const pageSize = parseInt(url.searchParams.get('pageSize')) || 50;
    const offset = page * pageSize;
    const nombre = url.searchParams.get('nombre_parcial') || '';
    const tipo = url.searchParams.get('tipo') || '';
    const min_stat = url.searchParams.get('min_stat') || '';
    let apiUrl = new URL('http://127.0.0.1:8000/api/pokemon/')
    let apiUrl_2 = new URL('http://127.0.0.1:8000/api/tipos/')
    apiUrl.searchParams.set('limit', pageSize.toString());
    apiUrl.searchParams.set('offset', offset.toString());
    if (nombre)apiUrl.searchParams.set('nombre_parcial', nombre);
    if (tipo)apiUrl.searchParams.set('tipo', tipo);
    if (min_stat)apiUrl.searchParams.set('min_stat', min_stat);
    const response = await fetch(apiUrl);
    const response_2 =  await fetch(apiUrl_2);
    if (!response.ok && !response_2.ok) {
        return {
            pokemons: []
        };
    }
    const pokemons = await response.json();
    const tipos = await response_2.json();
    const lastPage = pokemons.length != pageSize;

    return {
        pokemons,
        tipos,
        currentPage: page,
        pageSize,
        lastPage,
        nombre,
        tipo,
        min_stat
    };
}
