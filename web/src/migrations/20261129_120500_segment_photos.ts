import path from 'node:path'
import fs from 'node:fs'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

// «Kimga tanlaysiz?»: Adobe Stock studio portraits (licensed) for every group, each a different person.
// Also swaps the shared site avatars kept in the media library (face-touch, face-glow).
const SEGS: { slug: string; file: string; pos: string; alt: string }[] = [
  { slug: '18-25', file: 'seg-18-25.jpg', pos: '50% 25%', alt: '18–25 yoshli qiz, studiya portreti' },
  { slug: '25-35', file: 'seg-25-35.jpg', pos: '50% 25%', alt: '25–35 yoshli ayol, studiya portreti' },
  { slug: '35', file: 'seg-35.jpg', pos: '50% 25%', alt: '35 yoshdan katta ayol, studiya portreti' },
  { slug: 'erkaklar', file: 'seg-men.jpg', pos: '50% 30%', alt: 'Erkak, studiya portreti' },
  { slug: 'onalar', file: 'seg-mom.jpg', pos: '50% 20%', alt: 'Homilador ayol, oq fonda' },
]

const SWAP = ['face-touch', 'face-glow']

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const dir = path.resolve(process.cwd(), 'public', 'img')
  for (const base of SWAP) {
    const filePath = path.join(dir, `${base}.jpg`)
    if (!fs.existsSync(filePath)) continue
    const re = new RegExp(`^${base}(-\\d+)?\\.jpg$`)
    const { docs } = await payload.find({ collection: 'media', where: { filename: { like: base } }, limit: 20, req })
    for (const doc of docs) {
      if (!re.test(String(doc.filename ?? ''))) continue
      try {
        await payload.update({ collection: 'media', id: doc.id, data: {}, filePath, overwriteExistingFiles: true, req })
      } catch (e) {
        payload.logger.warn(`segment_photos: ${doc.filename} not replaced: ${(e as Error).message}`)
      }
    }
  }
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
