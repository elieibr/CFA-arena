// Questions retirées de la banque en attendant d'être réparées.
// Motif : l'explication n'aboutit pas à la réponse marquée correcte
// (calcul qui donne une autre valeur, « ≈ … avec des hypothèses légèrement différentes »,
// ou énoncé incohérent). Elles restent dans leurs fichiers pour être corrigées ;
// pour les remettre en ligne, retirer leur id de cette liste après vérification du calcul.
export const QUARANTINED_IDS: ReadonlySet<string> = new Set([
  // Corporate issuers
  'cf-adv-2', 'cf-adv-19', 'cf-adv-26', 'cf-adv-36', 'cf-adv-38', 'cf-adv-42', 'cf-adv-49',
  // Derivatives
  'der-adv-18', 'der-adv-24', 'der-adv-39', 'der-adv-44', 'der-adv-49',
  // Economics
  'eco-adv-11', 'eco-adv-37', 'eco-adv-40',
  // Equity investments
  'eq-adv-1', 'eq-adv-12', 'eq-adv-21', 'eq-adv-30', 'eq-adv-36', 'eq-adv-47',
  // Fixed income
  'fi-adv-9', 'fi-adv-10', 'fi-adv-13', 'fi-adv-23', 'fi-adv-37',
  // Financial statement analysis
  'fra-adv-13',
  // Quantitative methods
  'quant-adv-31', 'qm-034',
  // Portfolio management
  'pm-adv-5',
])
