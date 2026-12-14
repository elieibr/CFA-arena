// Politique de confidentialité (RGPD), affichée sur /privacy et reprise dans les mentions légales.

export const CONTACT_EMAIL = 'elie.ibrahim.pro@gmail.com'

export function ContactLink() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
}

export default function PrivacyContent({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <>
      <H>Responsable du traitement</H>
      <p>
        Le responsable du traitement est l&apos;éditeur du site, joignable à l&apos;adresse <ContactLink />.
      </p>

      <H>Données collectées</H>
      <ul>
        <li>Compte : adresse e-mail, nom d&apos;utilisateur (jamais affiché aux autres utilisateurs) et mot de passe, géré par Supabase (CharterPath n&apos;y a pas accès en clair).</li>
        <li>Progression : réponses aux questions, résultats, temps passé par question, matières travaillées et révisions.</li>
        <li>Newsletter : adresse e-mail saisie dans le formulaire d&apos;inscription, si vous vous inscrivez.</li>
        <li>Sécurité : données techniques de connexion (adresse IP, journaux du serveur) traitées par l&apos;hébergeur et le service d&apos;authentification.</li>
      </ul>

      <H>Finalités et bases légales</H>
      <ul>
        <li>Créer et gérer votre compte, fournir le service : exécution du contrat (les présentes conditions d&apos;utilisation).</li>
        <li>Suivre votre progression : exécution du contrat.</li>
        <li>Vous envoyer la newsletter : consentement, que vous pouvez retirer à tout moment.</li>
        <li>
          Produire des statistiques agrégées et anonymes : intérêt légitime à améliorer le service. Aucun résultat individuel
          n&apos;est montré aux autres utilisateurs.
        </li>
        <li>Assurer la sécurité du service et prévenir les abus : intérêt légitime.</li>
      </ul>

      <H>Sous-traitants</H>
      <ul>
        <li>Supabase : base de données et authentification.</li>
        <li>Vercel : hébergement du site.</li>
        <li>Resend : envoi d&apos;e-mails.</li>
      </ul>
      <p>
        Certains de ces prestataires sont établis aux États-Unis, et des données peuvent donc être transférées hors de
        l&apos;Union européenne. Ces transferts sont encadrés par les garanties prévues par le RGPD (clauses contractuelles
        types de la Commission européenne ou certification au Data Privacy Framework UE–États-Unis).
      </p>

      <H>Durée de conservation</H>
      <p>
        Vos données sont conservées tant que votre compte existe. Elles sont supprimées dans les 30 jours suivant une demande
        de suppression. L&apos;adresse inscrite à la newsletter est conservée jusqu&apos;à votre désinscription.
      </p>

      <H>Vos droits</H>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données, ainsi que du droit de retirer
        votre consentement à la newsletter. Pour les exercer, écrivez à <ContactLink />. Vous pouvez aussi adresser une
        réclamation à la CNIL (cnil.fr).
      </p>

      <H>Cookies</H>
      <p>
        Le site n&apos;utilise que des cookies strictement nécessaires à la connexion à votre compte. Aucun cookie publicitaire ni
        outil de mesure d&apos;audience n&apos;est utilisé.
      </p>
    </>
  )
}
