import React, { useState } from 'react';
import { FaFlag, FaRegUser } from 'react-icons/fa';

const UnemployedPlayer = ({ player, selectedPlayers, onSelectPlayer, setCoin, Coin }) => {
    const [showToast, setShowToast] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleChoosePlayer = (p) => {
        if (Coin < p.price) {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
            return;
        }
        onSelectPlayer(p);
        setCoin(prev => prev - p.price);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div>
            {showToast && (
                <div className="toast toast-top toast-end z-50">
                    <div className="alert alert-error">
                        <span>Not enough coins to select this player!</span>
                    </div>
                </div>
            )}

            {showSuccess && (
                <div className="toast toast-top toast-end z-50">
                    <div className="alert alert-success">
                        <span>Player selected successfully!</span>
                    </div>
                </div>
            )}

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                {player.map((p) => {
                    const isSelected = selectedPlayers.find(s => s.playerName === p.playerName);
                    return (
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
                                    <button
                                        className={`btn ${isSelected ? 'btn-disabled' : 'btn-primary'}`}
                                        onClick={() => handleChoosePlayer(p)}
                                        disabled={!!isSelected}
                                    >
                                        {isSelected ? 'Selected' : 'Choose Player'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UnemployedPlayer;