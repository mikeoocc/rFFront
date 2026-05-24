export type Character = {
    id: number,
    name: string,
    status: string,
    species: string,
    gender: string,
    origin: {
        name: string
    }
    location: {
        name: string
    }
    image: string
    episode: string[]
}

export type Info = {
    count: number,
    pages: number,
    next: string,
    prev: string
}

export type APIresponse = {
    info: Info,
    results: Character[]
}