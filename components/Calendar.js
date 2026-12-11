import { dayStates } from "@/lib/availability";

const MONTHS = [
  "leden", "únor", "březen", "duben", "květen", "červen",
  "červenec", "srpen", "září", "říjen", "listopad", "prosinec",
];
const WEEKDAYS = ["po", "út", "st", "čt", "pá", "so", "ne"];
const LABELS = {
  full: "obsazeno",
  arrive: "příjezd hostů, dopoledne volno",
  depart: "odjezd hostů, odpoledne volno",
};

function todayInPrague() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date());
}

const pad = (n) => String(n).padStart(2, "0");

export default function Calendar({ reservations, months = 12 }) {
  const states = dayStates(reservations);
  const today = todayInPrague();
  const [year, month] = today.split("-").map(Number);

  const list = Array.from({ length: months }, (_, i) => {
    const y = year + Math.floor((month - 1 + i) / 12);
    const m = (month - 1 + i) % 12;
    const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const offset = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
    return { y, m, days, offset };
  });

  return (
    <div className="calendar">
      <ul className="calendar-legend">
        <li><span className="swatch swatch-free" /> volno</li>
        <li><span className="swatch swatch-full" /> obsazeno</li>
        <li><span className="swatch swatch-half" /> příjezd nebo odjezd hostů</li>
      </ul>
      <div className="calendar-grid">
        {list.map(({ y, m, days, offset }) => (
          <table key={`${y}-${m}`} className="month">
            <caption>
              {MONTHS[m]} {y}
            </caption>
            <thead>
              <tr>
                {WEEKDAYS.map((d) => (
                  <th key={d} scope="col">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: Math.ceil((offset + days) / 7) }, (_, w) => (
                <tr key={w}>
                  {Array.from({ length: 7 }, (_, d) => {
                    const day = w * 7 + d - offset + 1;
                    if (day < 1 || day > days) return <td key={d} className="day-empty" />;
                    const iso = `${y}-${pad(m + 1)}-${pad(day)}`;
                    const past = iso < today;
                    const state = past ? "past" : states.get(iso) || "free";
                    return (
                      <td key={d} className={`day day-${state}`} title={LABELS[state]}>
                        {day}
                        {LABELS[state] && <span className="sr-only"> – {LABELS[state]}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </div>
  );
}
