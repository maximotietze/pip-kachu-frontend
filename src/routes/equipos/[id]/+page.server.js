
import { error } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';

export async function load({ params, url }) {
  // carga de todos los pokemones usando limit y offset para poder mostrarlos todos en un input
    let lista_pokemones = []
    let limit = 50;
    let offset = 0;
     while (true) {
        const resultado = await fetch(
            `http://localhost:8000/api/pokemon/?limit=${limit}&offset=${offset}`);
        // levanta los pokemones con el limit y offset puesto por las variables
        const listado_acortado = await resultado.json();
        // aca no levanta mas pokemones
        if (listado_acortado.length === 0) 
          break;
          // levanto esos pokemones de listado_acortado y los meto a mi lista definitiva
        for (const pokemon of listado_acortado) {
          lista_pokemones.push(pokemon);
          }
        offset += limit;
    }
    // carga de todos los movimientos usando limit y offset para poder mostrarlos todos en un input
    let lista_movimientos = []
    let limit2 = 50;
    let offset2 = 0;
     while (true) {
        const resultado2 = await fetch(
            `http://localhost:8000/api/movimientos/?limit=${limit2}&offset=${offset2}`);
        // levanta los pokemones con el limit y offset puesto por las variables
        const listado_acortado2 = await resultado2.json();
        // aca no levanta mas pokemones
        if (listado_acortado2.length === 0) 
          break;
          // levanto esos pokemones de listado_acortado y los meto a mi lista definitiva
        for (const movimiento of listado_acortado2) {
          lista_movimientos.push(movimiento);
          }
        offset2 += limit2;
    }

    let apiUrl = new URL(`http://localhost:8000/api/equipos/${params.id}`)
    const response = await fetch(apiUrl);
    const equipo = await response.json();
     if (!response.ok) {
        throw error(response.status, "ocurrio un error al cargar la pagina");
    }
    return {equipo,lista_pokemones,lista_movimientos};
}

export const actions = {
  crear_integrante: async ({ params, request }) => {
    const data = await request.formData();
    const response = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_pokemon: data.get('id_pokemon_integrante'), apodo: data.get('apodo_integrante') })
    });
    
    if (!response.ok) {
      if (response.status === 409) {
        return fail(409, { error: `Ya existe un integrante con el nombre ${data.get('apodo_integrante')}` });
      }
    }
    return { success: true };

  },
  agregar_movimiento: async ({ params, request }) => {
    const data = await request.formData();
    const response = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes/${data.get('integrante_id')}/movimientos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_movimiento: Number(data.get('id_movimiento')) })
    });
    
    if (!response.ok) {
      if (response.status === 409) {
        return fail(409, { error: `El pokemon del integrante no tiene el movimiento seleccionado` });
      }
    }
    const result = await response.json();
    return { success: true, movimiento: result };
  },
  eliminar_integrante: async ({ params, request }) => {
    const data = await request.formData();
    const integrante_id = data.get('integrante_id');
    const response = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes/${integrante_id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      return fail(response.status, { error: 'No se pudo eliminar el integrante' });
    }
    return { success: true };
  },
  actualizar_integrante: async ({ request, params }) => {
    const data = await request.formData();
    const integrante_id = data.get('integrante_id');
    const apodo = (data.get('apodo') || '').trim();
    let movimientos = [];
    for (const m of data.getAll('movimientos')) {
      const num = Number(m);
      if (!isNaN(num) && num > 0) {
        movimientos.push(num);
        if (movimientos.length === 4) break;
      }
    }
    if (!integrante_id || !apodo) {
      return fail(400, { error: 'Debes seleccionar integrante y escribir un apodo.' });
    }
    const body = { apodo, movimientos };
    const res = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes/${integrante_id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      let msg = 'Error al actualizar integrante';
      try {
        const err = await res.json();
        msg = err.detail || msg;
      } catch {}
      return fail(res.status, { error: msg });
    }
    return { success: true };
  }
};
