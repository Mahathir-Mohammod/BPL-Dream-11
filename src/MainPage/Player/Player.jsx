import React, { use, useState } from 'react';
import UnemployedPlayer from './unemployed/UnemployedPlayer';
import EmployedPlayer from './Employed/EmployedPlayer';

const Player = ({ playerPromise, setCoin, Coin }) => {
    const data = use(playerPromise);
    const [SelectedType, setSelectedType] = useState("Available");
    const [selectedPlayers, setSelectedPlayers] = useState([]);

    const handleSelectPlayer = (player) => {
        const alreadySelected = selectedPlayers.find(p => p.playerName === player.playerName);
        if (!alreadySelected) {
            setSelectedPlayers([...selectedPlayers, player]);
        }
    };

    return (
        <div className='container mx-auto my-[60px]'>
            <div className='flex justify-between gap-4 items-center mb-[20px]'>
                {SelectedType === "Available"
                    ? <h2 className='font-bold text-2xl'>Unemployed-Player</h2>
                    : <h2 className='font-bold text-2xl'>Employed-Player</h2>}

                <div>
                    <button
                        onClick={() => setSelectedType("Available")}
                        className={`btn ${SelectedType === "Available" ? "bg-[#E7FE29]" : ""} rounded-r-none text-gray-300`}>
                        Available
                    </button>
                    <button
                        onClick={() => setSelectedType("Selected")}
                        className={`btn ${SelectedType === "Selected" ? "bg-[#E7FE29]" : ""} rounded-r-none text-gray-400`}>
                        Selected ({selectedPlayers.length})
                    </button>
                </div>
            </div>

            {SelectedType === "Available"
                ? <UnemployedPlayer
                    player={data}
                    selectedPlayers={selectedPlayers}
                    onSelectPlayer={handleSelectPlayer}
                    setCoin={setCoin}
                    Coin={Coin}
                  />
                : <EmployedPlayer selectedPlayers={selectedPlayers} />}
        </div>
    );
};

export default Player;