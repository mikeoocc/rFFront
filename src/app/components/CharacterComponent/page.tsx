'use client'

import { Favorite } from "@/app/types/Favorites"
import { useRouter } from "next/navigation"
import { SetStateAction } from "react"

type Props = {
    id: number,
    name: string,
    status: string,
    species: string,
    originName: string,
    image: string,
    favoritos: Favorite[],
    setFavoritos: React.Dispatch<SetStateAction<Favorite[]>>
}

const CharacterComponent = (props: Props) => {

    const { id, name, status, species, originName, image, favoritos, setFavoritos } = props

    const router = useRouter()

    const isFav = () => {
        if(favoritos) {
            return favoritos.find((e) => e.id === id)
        }
    }

    return (
        <div className="etiquetaPersonaje">
            <img src={image} onClick={() => router.push(`characters/${id}`)}></img>
            <div className="infoBasicaPersonaje">
                <h1>{name}</h1>
                <p>{status}</p>
                <p>{species}</p>
                <p>{originName}</p>
            </div>
            <button className="botonFav" onClick={() => {
                if(isFav()){
                    setFavoritos(favoritos?.filter((e) => e.id !== id))
                }
                else {
                    setFavoritos([...favoritos, {id, name, image}])
                }
            }}>{isFav() ? "Quitar de fav" : "Añadir a fav"}</button>
        </div>
    )
}

export default CharacterComponent