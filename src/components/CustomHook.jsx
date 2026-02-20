import { useCounter } from '../hooks/useCounter';
import { Loading } from './loading';
import { useFetch } from '../hooks/useFetch';
import { Card } from './Card';

export const CustomHook = () => {
    const { counter, decrement, increment } = useCounter(1);
    const {data, hasError, isLoading} = useFetch(`https://pokeapi.co/api/v2/pokemon/${counter}`)
    return (
    <>
        <h1>Fecth API de Pokemon</h1>
        <h2>Nombre: </h2>
        <hr/>
        <h2>{data?.name}</h2>
        {isLoading ? <Loading/>
                   : (<Card id={counter} name={data.name} sprites={ [
            data.sprites.front_default,
            data.sprites.shiny,
            data.sprites.front_default,
            data.sprites.front_shiny,
            ] } />)}
            <button className='btn btn-primary' onClick= { ()=>decrement() } >Anterior</button>
            <button className='btn btn-primary' onClick= { ()=>increment() } >Siguiente</button>
    </>
    )
}