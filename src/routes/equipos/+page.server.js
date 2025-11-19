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