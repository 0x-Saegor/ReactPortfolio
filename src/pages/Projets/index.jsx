import Projects from "../../sections/Projects";
import All_Top from "../../sections/All_Top";
import Presentation from "../../sections/Projets/Presentation";
import SEO from "../../components/SEO";
import { useLang } from "../../utils/i18n";

function Projets() {
  const { t } = useLang();

  return (
    <>
      <SEO
        title={{ fr: "Projets", en: "Projects" }}
        description={{
          fr: "Projets d'Arthur Le Gall : Nand2Tetris, rétro-ingénierie, audits et pentest, infrastructure réseau sécurisée, challenges CTF, applications web et mobiles.",
          en: "Projects by Arthur Le Gall: Nand2Tetris, reverse engineering, security audits and pentesting, secure network infrastructure, CTF challenges, web and mobile apps.",
        }}
        path="/projects"
      />
      <All_Top page_name={t({ fr: "Mes projets", en: "My projects" })}>
        {t({
          fr: "Embarqué, cybersécurité et développement logiciel. Cliquez sur un projet pour voir le détail.",
          en: "Embedded, cybersecurity and software development. Click a project to see the details.",
        })}
      </All_Top>

      <Presentation projectId="nand2tetris" />

      <Presentation projectId="gamehacking" reverse />

      <Presentation projectId="audits" />

      <Projects />
    </>
  );
}

export default Projets;
