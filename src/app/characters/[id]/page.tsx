'use client'

import api from "@/api/api"
import { Character } from "@/app/types/RyM"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"


const CharactersDetailPage = () => {

    const {id} = useParams()

    const [character, setCharacter] = useState<Character | null>(null)
    const [error, setError] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(true)

    const fetchByID = () => {
        api.get(`character/${id}`)
        .then((e) => setCharacter(e.data))
        .catch(() => setError(true))
        .finally(() => {
            setLoading(false)
            setError(false)
        })
    }
    
    useEffect(() => {
        fetchByID()
    })

    if(loading) {return (<h1>Loading. . .</h1>)}
    if(error) {return (<h1>Error. . .</h1>)}

    return (
        <div className="contenedorDetallePersonaje">
            { character && 
                <div className="personaje">
                    <h1>{character.name}</h1>
                    <p>{character.status}</p>
                    <p>{character.species}</p>
                    <p>{character.origin.name}</p>
                    <p>{character.location.name}</p>
                    <img src={character.image}></img>
                    <button className="botonFav"></button>
                </div>}
        </div>
    )

}

export default CharactersDetailPage