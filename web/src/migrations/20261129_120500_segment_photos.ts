import path from 'node:path'
import fs from 'node:fs'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

// «Kimga tanlaysiz?»: softer studio portraits for the age groups, men and mothers-to-be, each a different person.
const SEGS: { slug: string; file: string; pos: string; alt: string }[] = [
  { slug: '18-25', file: 'seg-18-25.jpg', pos: '50% 25%', alt: '18–25 yoshli qiz, studiya portreti' },
  { slug: '25-35', file: 'seg-25-35.jpg', pos: '45% 30%', alt: '25–35 yoshli ayol, quyosh nurida' },
  { slug: '35', file: 'seg-35.jpg', pos: '50% 25%', alt: '35 yoshdan katta ayol, yumshoq portret' },
  { slug: 'erkaklar', file: 'seg-men.jpg', pos: '50% 30%', alt: 'Erkak, studiya portreti' },
  { slug: 'onalar', file: 'seg-mom.jpg', pos: '50% 30%', alt: 'Homilador ayol, oq fonda' },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const dir = path.resolve(process.cwd(), 'public', 'img')
  for (const s of SEGS) {
    const filePath = path.join(dir, s.file)
    if (!fs.existsSync(filePath)) continue
    try {
      const { docs } = await payload.find({ collection: 'segments', where: { slug: { equals: s.slug } }, limit: 1, req })
      if (!docs[0]) continue
      const image = await payload.create({ collection: 'media', data: { alt: s.alt }, filePath, req })
      await payload.update({ collection: 'segments', id: docs[0].id, data: { image: image.id, imagePos: s.pos }, req })
    } catch (e) {
      payload.logger.warn(`segment_photos: ${s.slug} not changed: ${(e as Error).message}`)
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // photos are not restored
}
