import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function ListaRoutes() {

    //estado para la lista de marcas
    const [Routes, setRoutes] = useState([])


    //useEffect para 
    //llamar la lista de marcas
    useEffect(() => {
        //llamar a la api de marcas 
        async function fetchData() {
        let resultados = await axios.get("http://localhost:3000/routes")
        setRoutes(resultados.data)
    }
    fetchData()
    console.log(Routes);
    }, [])



  return (
    <>
    
    <h1>ListaRoutes</h1>

    <table>
        <thead>
            <tr>
            <th>Id</th>
            <th>Nombre</th>
            </tr>
        </thead>
        <tbody>
            {Routes.map((route) => (
                <tr key={route.id_routes}>
                    <td>{route.id_routes}</td>
                    <td>{route.plates}</td>
        
                </tr>
            ))}
        </tbody>
    </table>
    
    
    </>

    
    
  )
}
