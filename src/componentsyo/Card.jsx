import React from 'react';

export const Card = ({id,idh,ida, nameh,namea, imagenh,imagena, att,place}) => {

    return (
        <section style = {{height:200}}>
            <h2 className="text-capitalize">#{idh} - { nameh }  vs #{ida} - { namea }</h2>
            <h1>API Futbol datos</h1>
                <div>
                    <table>
                        <tr>
                        <td><img src={imagenh} key={imagenh} alt={nameh} height='20%' width = '20%'/></td>
                        <h3>VS</h3>
                        <td><img src={imagena} key={imagena} alt={namea} height='20%' width = '20%'/></td>
                        </tr>
                   </table>

                     <h3>Asistencia: {att}</h3>
                        <h3>Lugar: {place}</h3>
                </div>
        </section>
    )
} 