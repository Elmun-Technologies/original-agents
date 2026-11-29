import path from 'node:path'
import fs from 'node:fs'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

// Second try after the media volume is handed to the app user (the first try could not delete the old files).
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
        const media = path.resolve(process.cwd(), 'media')
        const old = path.join(media, String(doc.filename))
        const info = fs.existsSync(old) ? fs.statSync(old) : null
        let writable = true
        try { fs.accessSync(media, fs.constants.W_OK) } catch { writable = false }
        payload.logger.info(`faces_retry: ${doc.filename} exists=${!!info} owner=${info?.uid ?? '-'} uid=${process.getuid?.()} mediaWritable=${writable}`)
        await payload.update({ collection: 'media', id: doc.id, data: {}, filePath, overwriteExistingFiles: true, req })
      } catch (e) {
        payload.logger.warn(`faces_retry: ${doc.filename} not replaced: ${(e as Error).message}`)
      }
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // photos are not restored
}
