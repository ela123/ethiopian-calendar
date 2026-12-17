import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import AbbaDemetrius from "../assets/Abba Demetrius I, 12th Pope of Alexandria.jpg";

function History() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="flex flex-col-reverse items-center gap-8 rounded-2xl border border-amber-400/25 bg-stone-900/85 p-6 shadow-xl sm:p-10 md:flex-row md:justify-between">
        <div className="w-full max-w-xs shrink-0 sm:max-w-sm">
          <div className="overflow-hidden rounded-2xl border-2 border-amber-400/50 shadow-lg">
            <img
              src={AbbaDemetrius}
              className="aspect-[3/4] w-full object-cover"
              alt="Abba Demetrius I, 12th Pope of Alexandria"
            />
          </div>
        </div>

        <div className="flex-1 space-y-4 text-center md:text-left">
          <h2 className="text-2xl font-bold text-stone-100 sm:text-3xl">
            Bahire Hasab — ባሕረ ሃሳብ
          </h2>
          <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
            Ethiopia has its own ancient calendar based on the system called{" "}
            <strong className="text-amber-300">Bahire Hasab (ባሕረ ሃሳብ)</strong>,
            which means the Sea of Ideas. Also known as Abushakir, it is a
            chronological system used for calculating the times of festivals and
            the beginning and ending of fasting days throughout the year.
          </p>
          <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
            The Ethiopian Calendar has much in common with the Coptic-Egyptian
            Calendar, though the two differ regarding the observation of Saints&apos;
            days. Pope Demetrios of Alexandria utilized Metonic cycles,
            alongside the calculations of Claudius Ptolemy and the Egyptian
            calendar, to establish the rules for calculating Easter on a
            particular New Year.
          </p>
          <div className="pt-2">
            <Link
              to="/English"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-300 transition"
            >
              Read Full English Guide
              <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
