import { Link } from "react-router-dom";
import SkillIcons from "../../../components/SkillIcon";
import SectionTitle from "../../../components/SectionTitle";
import Reveal from "../../../components/Reveal";
import { useLang } from "../../../utils/i18n";

// Uniquement ce qu'un projet justifie (Nand2Tetris, Gamehacking Journey)
const embedded = [
  { fr: "Logique combinatoire", en: "Combinational logic" },
  { fr: "Logique séquentielle (bascules, registres)", en: "Sequential logic (flip-flops, registers)" },
  { fr: "HDL (Nand2Tetris)", en: "HDL (Nand2Tetris)" },
  { fr: "Assembleur", en: "Assembly" },
];

const cyber = [
  { fr: "Audit et test d'intrusion", en: "Security audits and pentesting" },
  { fr: "Sécurité web", en: "Web security" },
  { fr: "Sécurité applicative", en: "Application security" },
  { fr: "Rétro-ingénierie", en: "Reverse engineering" },
  "OSINT",
  { fr: "Durcissement Linux", en: "Linux hardening" },
];

function About() {
  const { lang, t } = useLang();
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionTitle
            title={t({ fr: "Embarqué, sécurité et développement", en: "Embedded, security and software" })}
          >
            {lang === "fr"
              ? "Je fais de la cybersécurité depuis le lycée en participant à des CTF et en réalisant un BUT parcours déploiement d'applications communicantes et sécurisées. La rétro-ingénierie m'a permis d'apprendre à lire du code assembleur et m'a donné envie de comprendre ce qui se passe sous le logiciel. Je construis maintenant un ordinateur à partir de portes Nand (via Nand2Tetris). Côté code, j'ai commencé par des applications web et des outils en Python, puis du Go et du Vue en alternance."
              : "I've been doing cybersecurity since high school by taking part in CTFs and studying for a degree focused on secure networked applications. Reverse engineering taught me to read assembly code and made me want to understand what happens below the software. I'm now building a computer from Nand gates (through Nand2Tetris). On the code side, I started with web apps and Python tools, then Go and Vue during my work-study."}
          </SectionTitle>
          <Reveal>
            <p className="mb-3 text-sm font-semibold text-ink">{t({ fr: "Côté électronique / embarqué", en: "Electronics / embedded" })}</p>
            <ul className="mb-6 flex flex-wrap gap-2">
              {embedded.map((item) => (
                <li
                  key={t(item)}
                  className="rounded-md border border-line bg-surface px-3 py-1 text-sm text-ink"
                >
                  {t(item)}
                </li>
              ))}
            </ul>
            <p className="mb-3 text-sm font-semibold text-ink">{t({ fr: "Côté cyber", en: "Cybersecurity" })}</p>
            <ul className="flex flex-wrap gap-2">
              {cyber.map((item) => (
                <li
                  key={t(item)}
                  className="rounded-md border border-line bg-surface px-3 py-1 text-sm text-ink"
                >
                  {t(item)}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mt-8 inline-block font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {t({ fr: "Mon parcours", en: "My background" })}
            </Link>
          </Reveal>
        </div>
        <Reveal className="border-t-2 border-ink pt-5">
          <h3 className="mb-6 text-lg font-bold text-ink">{t({ fr: "Les outils que j'utilise", en: "Tools I use" })}</h3>
          <SkillIcons />
        </Reveal>
      </div>
    </section>
  );
}

export default About;
