import { error } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';

export async function load({url}){
    let apiUrl= new URL(('http://localhost:8000/api/equipos/'))
    const response = await fetch(apiUrl)
    if (!response.ok){
        return {
            equipos: []
        };
    }
    const equipos = await response.json()
     return {equipos};
}

export const actions={
    borrar_equipo:async({cookies,request})=>{
        const data=await request.formData()
        let url=new URL(`http://localhost:8000/api/equipos/${data.get('equipo_id')}`)
        const response = await fetch(url,{
            method:'DELETE'
        })
        if (!response.ok){
            error(`Response status:${response.status}`)
        }
    },
    crear_equipo: async ({ request }) => {
    const data = await request.formData();
    try {
      const response = await fetch('http://localhost:8000/api/equipos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre:data.get('nombre_equipo') })
      });

      if (!response.ok) {
        if (response.status === 409) {
            return fail(409, { error: 'Ya existe un equipo con ese nombre' });
        }
        return fail(response.status, { error: 'Error al crear equipo' });
      }

      return { success: true };

    } catch (e) {
      return fail(500, { error: e.message });
    }
  },
    actualizar_equipo:async({cookies,request})=>{
        const data=await request.formData()
        try {
      const response = await fetch(`http://localhost:8000/api/equipos/${data.get('equipo_id')}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre:data.get('nombre')})
      });

      if (!response.ok) {
        if (response.status === 409) {
          return fail(409, { error: 'Ya existe un equipo con ese nombre' });
        }
        if (response.status === 404) {
          return fail(404, { error: 'Equipo no encontrado' });
        }
        return fail(response.status, { error: 'Ocurrió un error inesperado.' });
      }

      return { success: true };

    } catch (e) {
      return fail(500, { error: e.message });
    }
    }
}