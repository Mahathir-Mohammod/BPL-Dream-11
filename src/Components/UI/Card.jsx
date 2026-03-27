// import React from 'react';

// const Card = ({ player }) => {
//     return (
//         <div>
//             <div className='grid grid-cols-3 gap-4'>
//                 {player.map((player) => (
//                     <div key={player.playerName} className="card bg-base-100 shadow-sm">
//                         <figure>
//                             <img
//                                 src={player.playerimg}
//                                 alt={player.playerName}
//                             />
//                         </figure>
//                         <div className="card-body">
//                             <h2 className="card-title">
//                                 <FaRegUser /> {player.playerName}
//                             </h2>

//                             <div className='flex justify-between gap-2 items-center'>
//                                 <div className='flex items-center gap-2'>
//                                     <FaFlag />
//                                     <p>{player.playerCountry}</p>
//                                 </div>
//                                 <button className='btn btn-sm'>{player.playerType}</button>
//                             </div>

//                             <div className='divider'></div>
//                             <h2 className='font-bold'>Rating: ⭐ {player.rating}</h2>
//                             <div className='flex justify-between gap-4 font-bold'>
//                                 <p>{player.battingStyle}</p>
//                                 <p className='text-right'>{player.bowlingStyle}</p>
//                             </div>
//                             <div className="card-actions justify-between items-center">
//                                 <p className='font-semibold'>💰 ${player.price.toLocaleString()}</p>
//                                 <button className="btn btn-primary">Choose Player</button>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Card;