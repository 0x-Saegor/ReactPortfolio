import All_Top from '../../sections/All_Top'
import Text from '../../sections/About/Text'
import CTF from '../../sections/About/CTF'
import TimelineJob from '../../sections/About/TimelineJob'
import TimelineStudy from '../../sections/About/TimelineStudy'
import SEO from '../../components/SEO'
import { useLang } from '../../utils/i18n'

function About() {
    const { t } = useLang()

    return (
        <div>
            <SEO
                title={{ fr: "À propos", en: "About" }}
                description={{
                    fr: "Parcours d'Arthur Le Gall : électronique numérique, cybersécurité (CTF, Root-Me), alternance chez Alcatel-Lucent Enterprise, BUT Informatique à Vannes.",
                    en: "Arthur Le Gall's background: digital electronics, cybersecurity (CTFs, Root-Me), work-study at Alcatel-Lucent Enterprise, Computer Science degree in Vannes.",
                }}
                path="/about"
            />
            <All_Top page_name={t({ fr: "À propos de moi", en: "About me" })}>
                {t({
                    fr: "Mon parcours vers l'embarqué, la cybersécurité en pratique et mes expériences.",
                    en: "My path towards embedded systems, cybersecurity in practice and my experience.",
                })}
            </All_Top>

            <Text />

            <CTF />

            <TimelineJob />

            <TimelineStudy />
        </div>
    )
}

export default About
