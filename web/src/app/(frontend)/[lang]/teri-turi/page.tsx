// /teri-turi — hub of the SEO landings (lib/landings.ts, docs/SEO_PLAN.md).
import { hubRoute } from '@/lib/landing-route'

const r = hubRoute('teri-turi')
export const generateMetadata = r.generateMetadata
export default r.Page
