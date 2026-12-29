const { useState, useEffect } = React;
const {
  SUITS,
  createDeck,
  dealCards,
  getLegalCards,
  getProvisionalHathWinner,
  chooseBotCard
} = window.GameEngine;

function CardView({ card, onClick, disabled, isWinning, small }) {
  if (!card) return null;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative bg-white rounded-lg shadow-md border-2 flex flex-col justify-between p-1.5 transition-all
        ${small ? 'w-12 h-16 text-xs' : 'w-14 h-20 sm:w-16 sm:h-24 text-sm'}
        ${isWinning ? 'border-amber-400 ring-2 ring-amber-300 scale-105' : 'border-slate-300'}
        ${card.isMindi ? 'bg-amber-50' : ''}
        ${disabled ? 'opacity-45 cursor-not-allowed' : 'hover:-translate-y-2 cursor-pointer active:scale-95'}
      `}
    >
      <div className={`font-bold leading-none ${card.color}`}>
        {card.label}{card.symbol}
      </div>
      <div className={`text-lg sm:text-xl self-center ${card.color}`}>
        {card.symbol}
      </div>
      {card.isMindi && (
        <span className="absolute bottom-0.5 right-1 text-[9px] font-extrabold text-amber-700">
          10
        </span>
      )}
    </button>
  );
}

function App() {
  const [screen, setScreen] = useState('MENU');
  const [playerCount, setPlayerCount] = useState(4);
