import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

function Historynew() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="rounded-2xl border border-amber-400/25 bg-stone-900/85 p-6 shadow-xl sm:p-10">
        <div className="space-y-4 text-stone-200">
          <h2 className="text-2xl font-bold text-amber-300 sm:text-3xl">
            ባሕረ-ሐሳብ
          </h2>
          <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
            ባሕረ ሐሳብ ማለት ቁጥር ያለው ዘመን ማለት ሲሆን ዓመታትን፣ ወራትን፣ ሳምንታትን፣ ዕለታትን፣
            ደቂቃን እና ድቁቅ ሰዓታትን በየሥፍራቸው (በየመጠናቸው) የሚገልጽ፤ የሚተነትን፤ የሚለካ የቤተ
            ክርስቲያን የቍጥር ትምህርት ነው። በዚህም መሰረት ዓመታት፣ ወራት፣ ሳምንታት፣ ዕለታትና ሰዓታት
            የሚለኩት በሰባቱ መስፈሪያና በሰባቱ አዕዋዳት ነው። ኢትዮጵያውያን የዘመን አቆጣጠራችን የበዓላትና
            የአጽዋማት አከባበራችን የሚመነጨው ከባሕረ ሐሳብ ነው።
          </p>

          <h3 className="pt-2 text-xl font-bold text-stone-100 sm:text-2xl">
            አዕዋዳት
          </h3>
          <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
            አዕዋዳት የሚለው ዖደ ከሚለው ግስ የተገኘ ሲሆን ዞረ ማለት ነው። አዕዋዳት ደግሞ በብዙ እየዞረ
            የሚመጣ ማለት ነው። እነዚህም ሰባት ናቸው።
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
            <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
              <p className="text-sm leading-relaxed text-stone-300">
                <strong className="text-amber-300">1. ዓውደ ዕለት፦</strong> ከሰኞ
                እስከ እሑድ ያሉ ቀናት ሲሆኑ እነዚህ ቀናት በየሳምንቱ ተመላልሰው ወይም እየዞሩ የሚመጡ
                ናቸው። እነዚህ ሳምንታት እየተመላለሱ ወራትን ይፈጥራሉ።
              </p>
            </div>
            <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
              <p className="text-sm leading-relaxed text-stone-300">
                <strong className="text-amber-300">2. ዓውደ ወርኅ፦</strong> አንድ
                ወር የሚባለው በፀሐይ ሙሉ ሰላሳ ቀን ሲሆን በጨረቃ አንድ ጊዜ ሃያ ዘጠኝ ቀን በሌላኛው
                ወር ሰላሳ ቀን ይሆናል። ይህ በሰላሳ ቀን በየወሩ እየተመላለሰ ዓውደ ዓመትን ይሰራል።
              </p>
            </div>
            <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
              <p className="text-sm leading-relaxed text-stone-300">
                <strong className="text-amber-300">4. ዓውደ አበቅቴ (ንዑስ ቀመር)፦</strong>{" "}
                አስራ ዘጠኝ ሲሆን በየአስራ ዘጠኝ ዓመት ዞሮ የሚመጣ ነው። ፀሐይና ጨረቃ በአስራ ዘጠኝ ዓመት
                አንድ ጊዜ በተፈጠሩበት መስኮት ይገናኛሉ፤ ይኽም ዓውደ አበቅቴ ይባላል።
              </p>
            </div>
            <div className="rounded-xl border border-stone-800 bg-stone-950/70 p-4">
              <p className="text-sm leading-relaxed text-stone-300">
                <strong className="text-amber-300">5. ዓውደ ጸሐይ፦</strong> 28 ዓመት
                ሲሆን በየሃያ ስምንት ዓመቱ ተመላልሶ የሚመጣ ነው። በየሃያ ስምንት ዓመቱ ዕለቱ ረቡዕ እና
                ወንጌላዊው ቅዱስ ማቴዎስ ይገናኙበታል።
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/Amharic"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-300 transition"
            >
              ሙሉውን በአማርኛ ያንብቡ
              <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Historynew;
