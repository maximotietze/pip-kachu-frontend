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
      const response = await fetch('http://localhost:8000/api/equipos/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre:data.get('nombre_equipo') })
      });

      if (!response.ok) {
        if (response.status === 409) {
            return fail(409, { error: `El equipo "${data.get('nombre_equipo')}" ya existe`});
        }
      }
      return { success: true };

    }, 
    actualizar_equipo:async({cookies,request})=>{
        const data=await request.formData()
      const response = await fetch(`http://localhost:8000/api/equipos/${data.get('equipo_id')}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre:data.get('nombre')})
      });

      if (!response.ok) {
        if (response.status === 409) {
          return fail(409, { error: `ya existe un equipo con el nombre "${data.get('nombre')}"` });
        }
      }

      return { success: true };

    } 
  }
