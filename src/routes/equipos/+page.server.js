import { error } from '@sveltejs/kit';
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
    crear_equipo:async({cookies,request})=>{
        const data=await request.formData()
        let url=new URL(`http://localhost:8000/api/equipos/`)
        const response = await fetch(url,{
            method:'POST'
        })
        if (!response.ok){
            error(`Response status:${response.status}`)
        }
    }
}