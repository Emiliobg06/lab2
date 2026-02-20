import React, {useEffect, useState} from 'react';

const fetch = () =>{
    const [users, setUsers] = useState([]);
    
    const getUsuario = async () =>{
        const response =await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
    }

    useEffect(()=>{
        getUsuario();
    },[])

    const htmlUsers = Array.isArray(users) ? users.map(a =>(
        <div key = {a.id}>
            <h4>{a.name}</h4>
        </div>
    )) : null;

    return(
        <div>
            <h4>{htmlUsers}</h4>
        </div>
    )
}

export default fetch;