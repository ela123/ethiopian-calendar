export const ETHIOPIAN_MONTHS = [
  "መስከረም",
  "ጥቅምት",
  "ኅዳር",
  "ታኅሣስ",
  "ጥር",
  "የካቲት",
  "መጋቢት",
  "ሚያዚያ",
  "ግንቦት",
  "ሰኔ",
  "ሀምሌ",
  "ነሐሴ",
  "ጷጉሜን",
];

const AMETE_FIDA = 5500;

const EVANGELISTS = [
  "ዮሐንስ ዘመን",
  "ማቴዎስ ዘመን",
  "ማርቆስ ዘመን",
  "ሉቃስ ዘመን",
];

const WEEKDAYS = [
  "ሰኞ",
  "ማክሰኞ",
  "ረቡዕ",
  "ሐሙስ",
  "ዓርብ",
  "ቅዳሜ",
  "እሁድ",
];

const TEWSAK_BY_ZEMEN = [8, 7, 6, 5, 4, 3, 2];

const FEAST_OFFSETS = [
  { key: "abiyTsom", label: "ዐቢይ ጾም", offset: 14 },
  { key: "debreZeyt", label: "ደብረ ዘይት", offset: 41 },
  { key: "hosaena", label: "ሆሣዕና", offset: 62 },
  { key: "siklet", label: "ስቅለት", offset: 67 },
  { key: "tensae", label: "ትንሣኤ", offset: 69 },
  { key: "rekbeKahnat", label: "ርክበ ካህናት", offset: 93 },
  { key: "erget", label: "ዕርገት", offset: 108 },
  { key: "peraklitos", label: "ጰራቅሊጦስ", offset: 118 },
  { key: "tsomeHawaryat", label: "ጾመ ሐዋርያት (የሰኔ ጾም)", offset: 119 },
  { key: "tsomeDihenet", label: "ጾመ ድኅነት", offset: 121 },
];

/**
 * Add days within the 30-day Ethiopian months (Meskerem..Nehase).
 * Used for movable feasts starting from Nineveh (Tirr or Yekatit).
 */
export function addEthiopianDays(monthIndex, day, offset) {
  const total = day + offset;
  const monthShift = Math.floor((total - 1) / 30);
  const newDay = ((total - 1) % 30) + 1;
  const newMonthIndex = (monthIndex + monthShift) % 12;
  return `${ETHIOPIAN_MONTHS[newMonthIndex]} ${newDay}`;
}

/**
 * Calculate all Bahire Hasab values and movable feasts for an Ethiopian year.
 */
export function calculateBahireHasab(yearInput) {
  const year = Number(yearInput);
  if (!Number.isInteger(year) || year <= 0) {
    throw new Error("Please enter a valid positive Ethiopian year (e.g. 2017).");
  }

  const ameteAlem = year + AMETE_FIDA;
  const meteneRabiet = Math.floor(ameteAlem / 4);

  const wengelawi = EVANGELISTS[ameteAlem % 4];
  const tinteQemerIndex = (ameteAlem + meteneRabiet) % 7;
  const newYearDay = WEEKDAYS[tinteQemerIndex];

  const medeb = ameteAlem % 19;
  const wenber = medeb === 0 ? 18 : medeb - 1;

  const abektie = (wenber * 11) % 30;
  const metqiRaw = (wenber * 19) % 30;
  const metqi = metqiRaw === 0 ? 30 : metqiRaw;

  const arfewer = metqi > 14 ? 1 : 2;
  const yon = tinteQemerIndex - 1;
  const elet = metqi + yon + arfewer * 2;
  const tewsak = TEWSAK_BY_ZEMEN[elet % 7];

  const hamerSum = metqi + tewsak;
  let neneweMonthIndex;
  let neneweDay;

  if (metqi > 14 && hamerSum <= 30) {
    neneweMonthIndex = 4; // ጥር
    neneweDay = hamerSum;
  } else {
    neneweMonthIndex = 5; // የካቲት
    neneweDay = hamerSum > 30 ? hamerSum - 30 : hamerSum;
  }

  const nenewe = `${ETHIOPIAN_MONTHS[neneweMonthIndex]} ${neneweDay}`;

  const feasts = {};
  for (const feast of FEAST_OFFSETS) {
    feasts[feast.key] = addEthiopianDays(neneweMonthIndex, neneweDay, feast.offset);
  }

  return {
    year,
    ameteAlem,
    wengelawi,
    newYearDay,
    wenber,
    abektie,
    metqi,
    nenewe,
    ...feasts,
  };
}
