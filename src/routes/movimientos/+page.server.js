import { parse } from 'svelte/compiler';

export async function load({ url }) {
    const page = parseInt(url.searchParams.get('page')) || 0;
    const pageSize = parseInt(url.searchParams.get('pageSize')) || 50;
    const offset = page * pageSize;
    const nombre = url.searchParams.get('nombre_parcial') || '';
    const tipo = url.searchParams.get('tipo') || '';
    let apiUrl = new URL('http://localhost:8000/api/movimientos/')
    let apiUrl_2 = new URL('http://localhost:8000/api/tipos/')
    apiUrl.searchParams.set('limit', pageSize.toString());
    apiUrl.searchParams.set('offset', offset.toString());
    if (nombre)apiUrl.searchParams.set('nombre_parcial', nombre);
    if (tipo)apiUrl.searchParams.set('tipo', tipo);
    const response = await fetch(apiUrl);
    const response_2 = await fetch(apiUrl_2);
    if (!response.ok && !response_2.ok) {
        return {
            movimientos: []
        };
    }

    const movimientos = await response.json();
    const tipos = await response_2.json();
    const lastPage = movimientos.length != pageSize;
    return {
        movimientos,
        tipos,
        currentPage: page,
        pageSize,
        lastPage
    };
}