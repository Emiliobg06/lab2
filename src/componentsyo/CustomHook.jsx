import { useCounter } from '../hooksyo/useCounter';
import { Loading } from './loading';
import { useFetch } from '../hooksyo/useFetch';
import { Card } from './Card';

export const CustomHook = () => {
    const { counter, decrement, increment } = useCounter();
    const {data, hasError, isLoading} = useFetch(`https://site.web.api.espn.com/apis/site/v2/sports/soccer/mex.1/summary?region=us&lang=en&contentorigin=espn&event=${counter}`)
    return (
    <>
        <h1>Fecth API de Futbol</h1>
        {isLoading ? <Loading/>
                   : (<Card id={counter} idh={data.header.competitions[0].competitors[0].team.id}
                    ida={data.header.competitions[0].competitors[1].team.id} nameh={data.header.competitions[0].competitors[0].team.displayName}
                    namea={data.header.competitions[0].competitors[1].team.displayName} imagenh={data.header.competitions[0].competitors[0].team.logos[0].href}
                    imagena={data.header.competitions[0].competitors[1].team.logos[0].href} att={data.gameInfo.attendance} place={data.gameInfo.venue.address.city}
                    />)}
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <br/>
            <button className='btn btn-primary' onClick= { ()=>decrement() } >Anterior</button>
            <button className='btn btn-primary' onClick= { ()=>increment() } >Siguiente</button>
    </>
    )
}