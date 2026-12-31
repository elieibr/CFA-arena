export interface FaqItem {
  q: string
  a: string
}

// Source unique de la FAQ de la landing : affichage et données structurées (JSON-LD) restent identiques.
export function getLandingFaq(freeAccess: boolean): FaqItem[] {
  return [
    {
      q: "C'est quoi le CFA Level 1 ?",
      a: "Le CFA Level 1 est le premier des trois niveaux de l'examen CFA. Il couvre 10 matières : éthique et standards professionnels, quantitative methods, economics, financial statement analysis, corporate finance, equities, fixed income, derivatives and risk management, alternative investments et portfolio construction.",
    },
    {
      q: 'Le contenu suit-il le programme 2027 ?',
      a: "Oui. Les matières, leurs noms et leurs pondérations suivent le programme 2027 du CFA Institute, valable pour les sessions à partir de février 2027. Le contenu qui n'y figure plus (GIPS par exemple) a été retiré.",
    },
    {
      q: 'Y a-t-il des examens blancs complets ?',
      a: "Oui. Trois examens blancs de 180 questions en conditions réelles (4 h 30) : deux examens fixes et un examen tiré au hasard dans toute la banque, tous répartis selon les poids officiels.",
    },
    {
      q: 'CharterPath remplace-t-il Schweser ?',
      a: "CharterPath est un complément idéal à Schweser ou Kaplan. Nos questions et nos mocks chronométrés vous permettent de vérifier vos connaissances matière par matière, et vos statistiques montrent précisément où retravailler.",
    },
    {
      q: 'Les questions sont-elles officielles ?',
      a: "Non, ce ne sont pas des questions du CFA Institute. Elles sont rédigées dans le style de l'examen (vignettes narratives, chiffres précis, 3 choix de réponse) et suivent la pondération officielle de chaque matière.",
    },
    {
      q: 'Mes résultats sont-ils visibles par les autres ?',
      a: "Non. Vos résultats restent privés et aucun profil n'est public. Le percentile par matière vous situe de façon anonyme, à partir de 30 questions répondues et seulement si au moins 30 autres utilisateurs ont atteint ce seuil.",
    },
    freeAccess
      ? {
          q: 'Est-ce vraiment gratuit ?',
          a: "Oui. Pendant la phase de test, tout CharterPath est accessible gratuitement et sans carte bancaire. Si une offre payante est lancée plus tard, vous en serez prévenu à l'avance.",
        }
      : {
          q: 'Puis-je annuler mon abonnement ?',
          a: "Oui, l'abonnement Pro est sans engagement et résiliable à tout moment. Le plan Free reste gratuit pour toujours, dans la limite de 100 questions.",
        },
  ]
}
