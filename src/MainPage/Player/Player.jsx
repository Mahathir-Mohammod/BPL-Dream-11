import React, { use, useState } from 'react';
import UnemployedPlayer from './unemployed/UnemployedPlayer';
import EmployedPlayer from './Employed/EmployedPlayer';

const Player = ({ playerPromise }) => {
    const data = use(playerPromise);
    const [SelectedType, setSelectedType] = useState("Available")


    return (
        <div className='container mx-auto my-[60px]'>

            <div className='flex justify-between gap-4 items-center mb-[20px]'>
                {SelectedType === "Available" ? <h2 className=' font-bold text-2xl'>Unemployed-Player</h2> : <h2 className=' font-bold text-2xl'>Employed-Player</h2>}

                <div>
                    <button
                        onClick={() => setSelectedType("Available")}
                        className={`btn ${SelectedType === "Available" ? "bg-[#E7FE29]" : ""} rounded-r-none text-gray-300`}>Available</button>

                    <button
                        onClick={() => setSelectedType("Selected")}
                        className={`btn ${SelectedType === "Selected" ? "bg-[#E7FE29]" : ""} rounded-r-none text-gray-400`}>Selected ()</button>
                </div>
            </div>
            {SelectedType === "Available" ? <UnemployedPlayer player={data} /> : <EmployedPlayer></EmployedPlayer>}
        </div>
    );
};

export default Player;