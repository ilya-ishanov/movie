import { useState, useEffect } from "react"
import { useParams } from 'react-router-dom'
import ActorPageUI from "./UI/ActorPageUI"

const ActorPage = () => {
    const [actorData, setActorData] = useState([])
    const [actorInfo, setActorInfo] = useState([])
    const { id } = useParams()
    const key = import.meta.env.VITE_TMDB_API_KEY

    const getActorsInfo = async () => {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/person/${id}?api_key=${key}&language=ru-RU`)
            const dataActorsInfo = await response.json()
            setActorInfo(dataActorsInfo)
        }
        catch (error) {
            console.error(error)
        }
    }

    const getData = async () => {
        // setLoading(true)
        try {
            const response = await fetch(`https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${key}&language=ru-RU`)
            const data = await response.json()
            setActorData(data.cast)
            // setError(null)
        }
        catch (error) {
            console.error(error)
        }
        // finally {
        //     setLoading(false)
        // }
    }

    useEffect(() => {
        getData()
    }, [id])

    useEffect(() => {
        getActorsInfo()
    }, [id])

    return (
        <>
            <ActorPageUI actorInfo={actorInfo} actorData={actorData} />
        </>
    )
}

export default ActorPage

// const [loading, setLoading] = useState(true)
// const [error, setError] = useState(null)

//     useEffect(() => {
//     getActorsInfo()
// }, [])

// if (loading) return <div>Загрузка...</div>
//     if (error) return <div>{error}</div>
//     if (actorData.length === 0) return <div>Нет данных</div>