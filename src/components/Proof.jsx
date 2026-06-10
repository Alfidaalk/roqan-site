const STATS = [
  { num: '12s', lab: 'Average reply time, day or night' },
  { num: '38%', lab: 'More booked appointments in the first quarter' },
  { num: '2×', lab: 'Patients retained after the first message' },
];

export default function Proof() {
  return (
    <section className="bg-mist" id="proof">
      <div className="wrap">
        <div className="proof-grid">
          {STATS.map((s) => (
            <div className="stat" key={s.num}>
              <div className="num">{s.num}</div>
              <p className="lab">{s.lab}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
