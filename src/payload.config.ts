import fs from 'fs'
import path from 'path'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { r2Storage } from '@payloadcms/storage-r2'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import type { GetPlatformProxyOptions } from 'wrangler'

import { Awards } from './collections/Awards'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
import { Contact } from './globals/Contact'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { Journal } from './globals/Journal'
import { Navigation } from './globals/Navigation'
import { Practice } from './globals/Practice'
import { ProjectsPage } from './globals/ProjectsPage'
import { RobotsSettings } from './globals/RobotsSettings'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const siteName = process.env.SITE_NAME?.trim() || 'PRODID'

const realpath = (value: string) => {
  try {
    return fs.existsSync(value) ? fs.realpathSync(value) : undefined
  } catch {
    return undefined
  }
}

const isCLI = process.argv.some((value) => {
  const resolved = realpath(value)
  if (!resolved) return false
  return (
    resolved.endsWith(path.join('payload', 'bin.js')) ||
    resolved.endsWith(path.join('next', 'dist', 'bin', 'next'))
  )
})
const isProduction = process.env.NODE_ENV === 'production'
const useRemoteBindings = process.env.PAYLOAD_CLOUDFLARE_REMOTE === 'true'

const serializeLogValue = (value: unknown): unknown => {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    }
  }
  if (Array.isArray(value)) {
    return value.map(serializeLogValue)
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, nested]) => [
        key,
        serializeLogValue(nested),
      ]),
    )
  }
  return value
}

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      const serialized = serializeLogValue(objOrMsg) as Record<string, unknown>
      fn(
        JSON.stringify({
          level,
          ...serialized,
          msg: msg ?? (serialized.msg as string | undefined),
        }),
      )
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
  // PayloadLogger is not exported. The Cloudflare template uses the same cast.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any

const cloudflare =
  isCLI || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ` — ${siteName}`,
      description: `${siteName} content admin`,
      icons: [{ url: '/favicon.svg' }],
    },
    components: {
      beforeDashboard: ['/components/admin/BeforeDashboard#BeforeDashboard'],
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
    },
  },
  collections: [Projects, TeamMembers, Awards, Media, Users],
  globals: [
    SiteSettings,
    Header,
    Navigation,
    Footer,
    Contact,
    Practice,
    ProjectsPage,
    Journal,
    RobotsSettings,
  ],
  editor: lexicalEditor(),
  // Workers reject PBKDF2 above 100000 iterations. Payload 3.93+ defaults to 600000.
  auth: {
    passwordHashIterations: 100000,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({
    binding: cloudflare.env.D1,
    migrationDir: path.resolve(dirname, 'migrations'),
    push: false,
  }),
  logger: isProduction ? cloudflareLogger : undefined,
  plugins: [
    r2Storage({
      bucket: cloudflare.env.R2,
      collections: { media: true },
    }),
  ],
})

// Adapted from the Payload 3.90.2 Cloudflare D1 template.
function getCloudflareContextFromWrangler(): Promise<{ env: CloudflareEnv }> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        environment: process.env.CLOUDFLARE_ENV,
        remoteBindings: useRemoteBindings,
      } satisfies GetPlatformProxyOptions),
  )
}
