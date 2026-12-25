const rows = [
  ["Plastic pellets", "Disposable spoons", "Plastic buckets", "Fishing supplies", "Mechanical engineering"],
  ["Making quality our priority", "Made in Nigeria", "Raw material to finished product"],
];

export default function Ticker() {
  return (
    <div className="tickers" aria-hidden="true">
      {rows.map((words, row) => (
        <div key={row} className={`ticker ticker-${row}`}>
          <div>
            {[...words, ...words, ...words, ...words].map((word, i) => <span key={i}>{word}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}
