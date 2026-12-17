import { useState } from "react";
import { calculateBahireHasab } from "../utils/bahireHasab";

const RESULT_GROUPS = [
  {
    title: "የዓመቱ መሠረታዊ መረጃ (Year Summary)",
    items: [
      { key: "wengelawi", label: "ዘመን (Evangelist)" },
      { key: "newYearDay", label: "ዐወደ ዓመት (New Year)" },
      { key: "wenber", label: "ወንበር (Wenber)" },
      { key: "abektie", label: "አበቅቴ (Abektie)" },
      { key: "metqi", label: "መጥቅዕ (Metqi)" },
    ],
  },
  {
    title: "አጽዋማት እና በዓላት (Fasts & Holidays)",
    items: [
      { key: "nenewe", label: "ነነዌ (Nineveh)" },
      { key: "abiyTsom", label: "ዐቢይ ጾም (Great Lent)" },
      { key: "debreZeyt", label: "ደብረ ዘይት (Debre Zeit)" },
      { key: "hosaena", label: "ሆሣዕና (Hosanna)" },
      { key: "siklet", label: "ስቅለት (Good Friday)" },
      { key: "tensae", label: "ትንሣኤ (Easter)" },
      { key: "rekbeKahnat", label: "ርክበ ካህናት (Rekbe Kahnat)" },
      { key: "erget", label: "ዕርገት (Ascension)" },
      { key: "peraklitos", label: "ጰራቅሊጦስ (Pentecost)" },
      { key: "tsomeHawaryat", label: "ጾመ ሐዋርያት (Apostles Fast)" },
      { key: "tsomeDihenet", label: "ጾመ ድኅነት (Salvation Fast)" },
    ],
  },
];

const QUICK_YEARS = [2017, 2018, 2019, 2024, 2025];

function Calendar() {
  const [yearInput, setYearInput] = useState("2017");
  const [result, setResult] = useState(() => calculateBahireHasab(2017));
  const [error, setError] = useState("");

  const runCalculation = (value) => {
    try {
      const computed = calculateBahireHasab(value);
      setResult(computed);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCalculation(yearInput);
  };

  const handleQuickYear = (yr) => {
    setYearInput(String(yr));
    runCalculation(yr);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="rounded-2xl border border-amber-400/25 bg-stone-900/90 p-6 shadow-xl sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-bold text-stone-100 sm:text-3xl">
            Bahire Hasab Calculator
          </h2>
          <p className="mt-2 text-sm text-stone-300 sm:text-base">
            Enter an Ethiopian Calendar (E.C.) year to calculate Evangelist,
            New Year weekday, Abektie, Metqi, and all movable fasts and feasts.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <label htmlFor="ec-year" className="sr-only">
              Ethiopian Calendar Year
            </label>
            <input
              id="ec-year"
              type="number"
              min="1"
              step="1"
              placeholder="Enter Ethiopian Year (e.g. 2017)"
              value={yearInput}
              onChange={(e) => setYearInput(e.target.value)}
              className="w-full rounded-xl border border-amber-400/50 bg-stone-950 px-4 py-3 text-base text-stone-100 placeholder-stone-500 focus:border-amber-300 focus:outline-none sm:max-w-xs"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-amber-400 px-6 py-3 text-base font-semibold text-stone-950 hover:bg-amber-300 transition cursor-pointer sm:w-auto"
            >
              Calculate
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-stone-400">Quick years:</span>
            {QUICK_YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => handleQuickYear(yr)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  result?.year === yr
                    ? "bg-amber-400 text-stone-950"
                    : "bg-stone-800 text-stone-300 hover:bg-stone-700"
                }`}
              >
                {yr} E.C.
              </button>
            ))}
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-500/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200"
            >
              {error}
            </p>
          )}
        </div>

        {result && (
          <div className="mt-8 space-y-6">
            {RESULT_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-300">
                  {group.title} — {result.year} ዓ.ም.
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map(({ key, label }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950/80 px-4 py-3"
                    >
                      <span className="text-sm text-stone-300">{label}</span>
                      <span className="text-base font-bold text-amber-300">
                        {result[key]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calendar;
