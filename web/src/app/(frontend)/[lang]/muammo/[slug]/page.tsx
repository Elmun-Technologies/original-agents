// /muammo/<slug> — SEO landing (lib/landings.ts, docs/SEO_PLAN.md).
import { landingRoute } from '@/lib/landing-route'

const r = landingRoute('muammo')
export const generateMetadata = r.generateMetadata
export default r.Page
