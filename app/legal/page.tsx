import LegalPage from '@/components/LegalPage'
import PrivacyContent, { ContactLink } from '@/components/legal/PrivacyContent'

export const metadata = { title: 'Mentions légales — CharterPath' }

export default function LegalNoticePage() {
  return (
    <LegalPage title="Mentions légales" updated="14 décembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        CharterPath est édité par une personne physique agissant à titre non professionnel, qui a choisi de préserver son
        anonymat conformément à l&apos;article 6-III-2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
        l&apos;économie numérique (LCEN). Ses éléments d&apos;identification ont été communiqués à l&apos;hébergeur.
      </p>
      <p>
        Contact : <ContactLink />
      </p>

      <h2>Hébergeur</h2>
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis,{' '}
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>.
      </p>

      <h2>Politique de confidentialité (RGPD)</h2>
      <PrivacyContent headingLevel={3} />

      <h2>Propriété intellectuelle</h2>
      <p>
        Les contenus du site (questions, explications, fiches, articles) sont des créations originales. Toute reproduction sans
        autorisation est interdite.
      </p>

      <h2>Mention relative au CFA Institute</h2>
      <p>
        CFA® et Chartered Financial Analyst® sont des marques déposées du CFA Institute. CharterPath est un produit indépendant,
        ni affilié, ni approuvé, ni sponsorisé par le CFA Institute. Les questions sont des créations originales à visée
        pédagogique.
      </p>
    </LegalPage>
  )
}
