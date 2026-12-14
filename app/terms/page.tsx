import Link from 'next/link'
import LegalPage from '@/components/LegalPage'
import { ContactLink } from '@/components/legal/PrivacyContent'

export const metadata = { title: 'Conditions d\'utilisation — CharterPath' }

export default function TermsPage() {
  return (
    <LegalPage title="Conditions générales d'utilisation" updated="14 décembre 2026">
      <h2>1. Objet</h2>
      <p>
        CharterPath propose des outils de préparation à l&apos;examen CFA Level I : questions, mocks chronométrés, examens blancs,
        révision espacée, fiches de cours et statistiques. Les informations sur l&apos;éditeur figurent dans les{' '}
        <Link href="/legal">mentions légales</Link>.
      </p>

      <h2>2. Compte</h2>
      <p>
        L&apos;accès au site nécessite un compte, créé avec une adresse e-mail valide et un nom d&apos;utilisateur. Vous êtes
        responsable de la confidentialité de votre mot de passe. Votre nom d&apos;utilisateur et vos résultats ne sont jamais
        affichés aux autres utilisateurs ; seules des statistiques agrégées et anonymes sont calculées. Le traitement de vos
        données est décrit dans la <Link href="/privacy">politique de confidentialité</Link>.
      </p>

      <h2>3. Gratuité</h2>
      <p>
        Le service est actuellement entièrement gratuit. Si une offre payante est un jour proposée, ces conditions seront mises à
        jour et les utilisateurs en seront informés à l&apos;avance.
      </p>

      <h2>4. Absence de garantie de résultat</h2>
      <p>
        Le contenu est fourni à titre pédagogique, peut comporter des erreurs et ne garantit pas la réussite à l&apos;examen.
        CharterPath est indépendant du CFA Institute.
      </p>

      <h2>5. Usage acceptable</h2>
      <p>
        Il est interdit d&apos;extraire massivement le contenu, de revendre l&apos;accès, de partager votre compte ou de perturber le service.
        Un compte peut être suspendu en cas d&apos;abus.
      </p>

      <h2>6. Responsabilité</h2>
      <p>
        Le service est fourni gratuitement et « en l&apos;état », sans garantie de disponibilité continue.
      </p>

      <h2>7. Droit applicable</h2>
      <p>Les présentes conditions sont soumises au droit français.</p>

      <h2>8. Contact</h2>
      <p><ContactLink /></p>
    </LegalPage>
  )
}
