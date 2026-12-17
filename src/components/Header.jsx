import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import vecte from "../assets/vecte.png";

const NAV_ITEMS = [
  { key: "home", label: "Home" },
  { key: "history", label: "History" },
  { key: "calendar", label: "Calculator" },
  { key: "historynew", label: "ባሕረ ሐሳብ" },
];

export default function Header({ scrollToSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (section) => {
    if (scrollToSection?.[section]) {
      scrollToSection[section]();
    } else {
      navigate("/");
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-amber-400/20 bg-stone-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3 text-stone-100 hover:text-amber-300 transition">
          <img src={vecte} className="h-9 w-16 object-contain" alt="Ethiopian Calendar logo" />
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            Ethiopian Calendar
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleClick(item.key)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/English"
            className="ml-2 rounded-lg border border-amber-400/40 px-3 py-1.5 text-sm font-medium text-amber-300 hover:bg-amber-400/10 transition"
          >
            English Guide
          </Link>
          <Link
            to="/Amharic"
            className="rounded-lg bg-amber-400 px-3 py-1.5 text-sm font-semibold text-stone-950 hover:bg-amber-300 transition"
          >
            አማርኛ
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-stone-200 hover:bg-stone-800 md:hidden cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <nav className="border-t border-stone-800 bg-stone-950 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleClick(item.key)}
                className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 flex gap-2 border-t border-stone-800 pt-3">
              <Link
                to="/English"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-lg border border-amber-400/40 px-3 py-2 text-center text-sm font-medium text-amber-300 hover:bg-amber-400/10 transition"
              >
                English Guide
              </Link>
              <Link
                to="/Amharic"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-lg bg-amber-400 px-3 py-2 text-center text-sm font-semibold text-stone-950 hover:bg-amber-300 transition"
              >
                አማርኛ
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
