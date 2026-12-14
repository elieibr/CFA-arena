import LegalPage from '@/components/LegalPage'
import PrivacyContent from '@/components/legal/PrivacyContent'

export const metadata = { title: 'Politique de confidentialité — CharterPath' }

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="14 décembre 2026">
      <PrivacyContent />
    </LegalPage>
  )
}
