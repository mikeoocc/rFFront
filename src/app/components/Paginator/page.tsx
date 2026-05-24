'use client'

type Props = {
    page: number,
    setPage: React.Dispatch<React.SetStateAction<number>>,
    pages: number | undefined,
    next: string | undefined,
    prev: string | undefined
}

const Paginator = (props: Props) => {

    const { page, setPage, pages, next, prev } = props

    return (
        <div className="contenedorPaginador">
            {prev && <button className="botonPaginador" onClick={() => setPage(page-1)}>{"<"}</button>}
            <h1>{page + " / " + pages}</h1>
            {next && <button className="botonPaginador" onClick={() => setPage(page+1)}>{">"}</button>}
        </div>
    )
}

export default Paginator