'use client'

import { useEffect, useState } from "react"
import { APIresponse, Character } from "../types/RyM"
import api from "@/api/api"
import CharacterComponent from "../components/CharacterComponent/page"
import Paginator from "../components/Paginator/page"
import { Favorite } from "../types/Favorites"

const CharacterPage = () => {

    const [results, setResults] = useState<APIresponse | null>(null)
    const [page, setPage] = useState<number>(1)
    
    const [error, setError] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(true)

    const [name, setName] = useState<string>("")

    const [favoritos, setFavoritos] = useState<Favorite[]>([])

    const apiFetchCharacter = () => {

        if(name != "" || name != undefined){
            api.get(`/character?name=${name}&page=${page}`)
            .then((e) => setResults(e.data))
            .catch(() => setError(true))
            .finally(() => {
                setLoading(false)
                setError(false)
            })
        } else {
            api.get(`/character?page=${page}`)
            .then((e) => setResults(e.data))
            .catch(() => setError(true))
            .finally(() => {
                setLoading(false)
                setError(false)
            })
        }

    }

    useEffect(() => {
        apiFetchCharacter()
    }, [page])

    if(loading) {return (<h1>Loading. . .</h1>)}
    if(error) {return (<h1>Error. . .</h1>)}
    
    return (
        <div className="contenedorCharactersPage">
            <div className="barraDeBusqueda">
                <input placeholder="Buscar personaje por nombre" onChange={(e) => setName(e.target.value)}></input>
                <button onClick={() => {apiFetchCharacter(); setPage(1)}}>Buscar</button>
            </div>
            <div className="contenedorPersonajes">
                {results && results.results.map((e) => (<CharacterComponent key={e.id} id={e.id} name={e.name} status={e.status}
                species={e.species} originName={e.origin.name} image={e.image} 
                favoritos={favoritos} setFavoritos={setFavoritos}/>))}
            </div>
            <Paginator page={page} setPage={setPage} pages={results?.info.pages} next={results?.info.next} prev={results?.info.prev}/>
        </div>
    )

}

export default CharacterPage