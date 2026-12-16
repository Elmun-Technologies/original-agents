// /teri-turi/<slug> — SEO landing (lib/landings.ts, docs/SEO_PLAN.md).
import { landingRoute } from '@/lib/landing-route'

const r = landingRoute('teri-turi')
export const generateMetadata = r.generateMetadata
export default r.Page
