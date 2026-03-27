import React, { use } from 'react';
import UnemployedPlayer from '../../unemployed/UnemployedPlayer';

const Player = ({ playerPromise }) => {
    const data = use(playerPromise);

    return (
        <div className='container mx-auto'>
            <p>Players: {data.length}</p>
            <UnemployedPlayer player={data} />
        </div>
    );
};

export default Player;