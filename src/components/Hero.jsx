import { useState, useEffect } from "react";
import { MapPin, Mail, Github, Linkedin, Download, Moon, Sun, PanelsTopLeft, ChevronDown } from "lucide-react";
import { profile } from "../data/profile";
import heroLight from "../assets/hero.jpg";
import heroDark from "../assets/hero-dark.png";

const titles = profile.title;

export default function Hero({ dark, setDark, portfolioStyle, setPortfolioStyle }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const muted = dark ? "text-zinc-400" : "text-zinc-600";
  const text = dark ? "text-zinc-100" : "text-zinc-900";

  useEffect(() => {
    const current = titles[index];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % titles.length);
      }, 200);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  const handleDownloadCv = () => {
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}resume.pdf`;
    link.download = "Diogenes-Tayam-Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section data-reveal className="mx-auto w-full max-w-[980px] px-4 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-7">
      <div className="flex items-start gap-3 sm:gap-5 flex-col sm:flex-row">
        <img
          src={dark ? heroDark : heroLight}
          alt="Diogenes Tayam"
          className={`w-24 h-24 sm:w-28 sm:h-28 object-cover flex-shrink-0 transition-all duration-300 ${dark ? "brightness-90 contrast-125 saturate-75" : "brightness-100 contrast-100 saturate-100"}`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
            <h1 className={`text-2xl sm:text-4xl font-bold leading-tight ${text}`}>{profile.name}</h1>
            <div className="flex gap-2 flex-shrink-0">
              <label className={`h-9 sm:h-11 px-2 sm:px-3 rounded-sm border flex items-center gap-1.5 transition-all text-[10px] sm:text-xs cursor-pointer ${dark ? "border-zinc-700 text-zinc-300 hover:bg-zinc-900" : "border-zinc-300 text-zinc-600 hover:bg-zinc-100"}`}>
                <PanelsTopLeft size={15} /><select className="appearance-none bg-transparent outline-none cursor-pointer" aria-label="Portfolio layout" value={portfolioStyle} onChange={(event) => setPortfolioStyle(event.target.value)}><option value="resume">Resume layout</option><option value="studio">Studio layout</option></select><ChevronDown size={13}/>
              </label>
              <button
                onClick={() => setDark(!dark)}
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-sm border flex items-center justify-center transition-all flex-shrink-0 ${dark ? "border-zinc-700 text-zinc-300 hover:bg-zinc-900" : "border-zinc-300 text-zinc-600 hover:bg-zinc-100"}`}
                aria-label="Toggle theme"
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>
          <div className={`flex items-center gap-1 text-xs sm:text-sm mb-2 ${muted}`}>
            <MapPin size={14} />
            <span>{profile.location}</span>
          </div>
          <div className="mb-3 sm:mb-4">
            <span className={`text-xs sm:text-base font-normal ${dark ? "text-zinc-100" : "text-zinc-900"}`}>
              Fullstack Developer | QA Tester
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4">
        <button
          onClick={handleDownloadCv}
          className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm rounded-sm transition-all font-medium bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none`}
        >
          <Download size={16} /> Download CV
        </button>
        <a href={`mailto:${profile.links.email}`} className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm border rounded-sm transition-all ${dark ? "border-zinc-700 text-zinc-300 hover:bg-zinc-900" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
          <Mail size={16} /> Email
        </a>
        <a href={profile.links.github} target="_blank" rel="noreferrer" className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm border rounded-sm transition-all ${dark ? "border-zinc-700 text-zinc-300 hover:bg-zinc-900" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
          <Github size={16} /> GitHub
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm border rounded-sm transition-all ${dark ? "border-zinc-700 text-zinc-300 hover:bg-zinc-900" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
          <Linkedin size={16} /> LinkedIn
        </a>
      </div>
    </section>
  );
}
