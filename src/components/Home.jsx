import Getatchew from "../assets/Getatchew_Haile.jpg";

const Home = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center gap-8 rounded-2xl border border-amber-400/25 bg-stone-900/85 p-6 shadow-xl sm:p-10 md:flex-row md:justify-between">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <span className="inline-block rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300">
            ባሕረ ሐሳብ · Sea of Ideas
          </span>
          <h1 className="text-2xl font-bold text-stone-100 sm:text-3xl">
            ጌታቸው ኀይሌ [1957–2021]
          </h1>
          <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
            በኛና በምዕራባውያን መካከል የዘመን ልዩነት መኖሩ የገረመን አቈጣጠሩን የመሠረትንበት የሁለታችንም ባህል
            (ክርስትና) አንድ ሆኖ ሳለ አቈጣጠራችን አንድ አለመሆኑ ነው። እኛ “ዓመተ ምሕረት” ስንል እነሱ
            “ዓመተ እግዚእ (Anno Domini)” ይላሉ። ታዲያ ምስጢሩ እንዲህ አንድ ከሆነ ለምን የተለያየ መንገድ
            አለን? መልሱ ቀላል ነው፤ የዘመን አቈጣጠራችን የተመሠረተው በክርስትና ታሪክ ላይ ብቻ አይደለም።
            የዘመን ቈጠራ ዘዴ የታወቀውና ይሠራበት የነበረው ከዘመነ ክርስትና በፊት ነው። ከምዕራባውያን ጋር
            የተለያየነው የክርስትናን የዘመን አቈጣጠር ተቀብለን ቀድሞ እንሠራበት ከነበረው ከጥንቱ የዘመን
            አቈጣጠር ጋራ ስናያይዝ በተለያየ መንገድ ስለተጠቀምን ነው።
          </p>
        </div>

        <div className="w-full max-w-xs shrink-0 sm:max-w-sm">
          <div className="overflow-hidden rounded-2xl border-2 border-amber-400/50 shadow-lg">
            <img
              src={Getatchew}
              className="aspect-[3/4] w-full object-cover"
              alt="Professor Getatchew Haile"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
