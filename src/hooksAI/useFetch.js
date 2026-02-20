import { useEffect, useState } from "react";

export const useFetch = ( url ) => {
    const [state, setState] = useState({
        data: null,
        isLoading: true,
        hasError: null,
    })
    const getFetch = async () => {
        setState({ ...state, isLoading: true, });
        try {
            const resp = await fetch(url);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            setState({
                data,
                isLoading: false,
                hasError: null,
            });
        } catch (err) {
            setState({
                data: null,
                isLoading: false,
                hasError: err.message || 'fetch error',
            });
        }
    }
    useEffect(() => {
        getFetch();
    }, [url])
    return {
        data: state.data,
        isLoading: state.isLoading,
        hasError: state.hasError,
    };
}