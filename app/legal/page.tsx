import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata = { title: 'Mentions légales — CharterPath' }

export default function LegalNoticePage() {
  return (
    <LegalPage title="Mentions légales" updated="12 décembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        Nom du site : CharterPath<br />
        Statut : [À COMPLÉTER]<br />
        Nom ou raison sociale : [À COMPLÉTER]<br />
        SIRET : [À COMPLÉTER]<br />
        Adresse postale : [À COMPLÉTER]<br />
        E-mail de contact : [À COMPLÉTER]<br />
        Directeur de la publication : [À COMPLÉTER]
      </p>

      <h2>Hébergeur</h2>
      <p>
        Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis,{' '}
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>.
      </p>
      <p>
        Les sous-traitants techniques (base de données, envoi d&apos;e-mails, paiements) sont indiqués dans la{' '}
        <Link href="/privacy">politique de confidentialité</Link>.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les contenus du site (questions, explications, cours, articles) sont des créations originales de l&apos;éditeur,
        réalisées à visée pédagogique. Toute reproduction sans autorisation est interdite.
      </p>

      <h2>Mention relative au CFA Institute</h2>
      <p>
        CFA® et Chartered Financial Analyst® sont des marques déposées du CFA Institute. CharterPath n&apos;est ni affilié,
        ni approuvé, ni sponsorisé par le CFA Institute, qui ne garantit pas l&apos;exactitude ni la qualité de son contenu.
        Les questions proposées sur CharterPath sont des créations originales à visée pédagogique : elles ne reproduisent
        aucune question d&apos;examen ni aucun contenu publié par le CFA Institute.
      </p>
    </LegalPage>
  )
}
