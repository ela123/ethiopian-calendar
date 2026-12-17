import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 py-8 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <h2 className="text-lg font-semibold text-stone-100">
            የኢትዮጵያ ቀን መቁጠሪያ
          </h2>
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        <div className="flex items-center gap-4 text-xl text-stone-400">
          <a
            href="https://github.com/ela123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-lg p-2 hover:bg-stone-800 hover:text-amber-300 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/elias-worku-3982b521a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-lg p-2 hover:bg-stone-800 hover:text-amber-300 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
