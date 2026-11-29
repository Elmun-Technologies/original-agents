import path from 'node:path'
import fs from 'node:fs'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

// The live media library stores these photos as «name-1.jpg» (the seed ran twice), so the two
// earlier photo migrations found nothing there. Match «name.jpg» and «name-N.jpg» and swap the file.
const FILES = ['hero-dewy', 'face-serum', 'face-touch', 'face-glow']

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const dir = path.resolve(process.cwd(), 'public', 'img')
  for (const base of FILES) {
    const filePath = path.join(dir, `${base}.jpg`)
    if (!fs.existsSync(filePath)) continue
    const { docs } = await payload.find({ collection: 'media', where: { filename: { like: base } }, limit: 20, req })
    const re = new RegExp(`^${base}(-\\d+)?\\.jpg$`)
    for (const doc of docs) {
      if (!re.test(String(doc.filename ?? ''))) continue
      try {
        await payload.update({ collection: 'media', id: doc.id, data: {}, filePath, overwriteExistingFiles: true, req })
      } catch (e) {
        payload.logger.warn(`faces_suffix: ${doc.filename} not replaced: ${(e as Error).message}`)
      }
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // photos are not restored
}
