import { parse } from 'svelte/compiler';

export async function load({ url }) {
    const page = parseInt(url.searchParams.get('page')) || 0;
    const pageSize = parseInt(url.searchParams.get('pageSize')) || 50;
    const offset = page * pageSize;
    let apiUrl = new URL('http://localhost:8000/api/movimientos/')
    apiUrl.searchParams.set('limit', pageSize.toString());
    apiUrl.searchParams.set('offset', offset.toString());
    const response = await fetch(apiUrl);
    if (!response.ok) {
        return {
            movimientos: []
        };
    }

    const movimientos = await response.json();
    const lastPage = movimientos.length != pageSize;
    return {
        movimientos,
        currentPage: page,
        pageSize,
        lastPage
    };
}