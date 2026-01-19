import { useRef, useState, useEffect } from "react"
import ActorsUI from "../ActorsForOneMovie/UI/ActorsUI"

const PopularActors = () => {
    const [actors, setActors] = useState([])
    const containerRef = useRef(null)
    const key = import.meta.env.VITE_TMDB_API_KEY

    const getActors = async () => {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/person/popular?api_key=${key}&language=ru-RU`)
            const data = await response.json()
            setActors(data.results)
        }
        catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getActors()
    }, [])

    const scrollRight = () => {
        containerRef.current.scrollBy({
            left: +300,
            behavior: 'smooth'
        })
    }

    const scrollLeft = () => {
        containerRef.current.scrollBy({
            left: -300,
            behavior: 'smooth'
        })
    }

    if (actors.length === 0) return null;

    return (
        <>
            <ActorsUI title={'Популярные актеры'} actors={actors} scrollRight={scrollRight} scrollLeft={scrollLeft} containerRef={containerRef} />
        </>
    )
}

export default PopularActors