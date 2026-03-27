import React from 'react';
import { FaFlag, FaRegUser } from 'react-icons/fa';

const EmployedPlayer = ({ selectedPlayers }) => {
    if (selectedPlayers.length === 0) {
        return <p className='text-center text-gray-400 mt-10 text-xl'>No players selected yet.</p>;
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            {selectedPlayers.map((p) => (
                <div key={p.playerName} className="card bg-base-100 shadow-sm">
                    <figure>
                        <img src={p.playerimg} alt={p.playerName} />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            <FaRegUser /> {p.playerName}
                        </h2>
                        <div className='flex justify-between gap-2 items-center'>
                            <div className='flex items-center gap-2'>
                                <FaFlag />
                                <p>{p.playerCountry}</p>
                            </div>
                            <button className='btn btn-sm'>{p.playerType}</button>
                        </div>
                        <div className='divider'></div>
                        <h2 className='font-bold'>Rating: ⭐ {p.rating}</h2>
                        <div className='flex justify-between gap-4 font-bold'>
                            <p>{p.battingStyle}</p>
                            <p className='text-right'>{p.bowlingStyle}</p>
                        </div>
                        <div className="card-actions justify-between items-center">
                            <p className='font-semibold'>💰 ${p.price.toLocaleString()}</p>
                            <span className="badge badge-primary badge-lg">Selected</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EmployedPlayer;