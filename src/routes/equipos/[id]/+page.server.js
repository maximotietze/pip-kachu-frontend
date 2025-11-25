
import { error } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';

export async function load({ params, url }) {
    let apiUrl = new URL(`http://localhost:8000/api/equipos/${params.id}`)
    let apiUrl2= new URL(`http://localhost:8000/api/pokemon/`)
    const response = await fetch(apiUrl);
    const response2= await fetch(apiUrl2)
    const equipo = await response.json();
    const lista_pokemones= await response2.json()
     if (!response.ok || !response2.ok) {
        throw error(response.status, "ocurrio un error al cargar la pagina");
    }
    return {equipo,lista_pokemones};
}

export const actions={
    crear_integrante: async ({ params,request }) => {
    const data = await request.formData();
      const response = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_pokemon:data.get('pokemon_id'),apodo:data.get('apodo_integrante') })
      });

      if (!response.ok) {
        if (response.status === 409) {
            return fail(409, { error: `Ya existe un integrante con el nombre ${data.get('apodo_integrante')}`});
        }
      }
      return { success: true };

    },
    agregar_movimiento: async ({ params,request }) => {
    const data = await request.formData();
      const response = await fetch(`http://localhost:8000/api/equipos/${params.id}/integrantes/${data.get('integrante_id')}/movimientos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_movimiento:Number(data.get('id_movimiento'))})
      });

      if (!response.ok) {
        if (response.status === 409) {
            return fail(409, { error: `Movimiento invalido`});
        }
      }
      const result = await response.json();
      return { success: true,movimiento:result};

    }
  }