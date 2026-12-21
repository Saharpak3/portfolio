const basePath = process.env.AIR_PARSIAN_BASE_PATH || ''
export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  outputFileTracingRoot: process.cwd(),
  env: { NEXT_PUBLIC_AIR_BASE: basePath },
  devIndicators: false,
  experimental: { cpus: 2 },
}
