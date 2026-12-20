const base = process.env.NODE_ENV === 'production' ? '/portfolio' : ''

export default {
  output: 'export',
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  basePath: base,
  env: { NEXT_PUBLIC_PORTFOLIO_BASE: base },
  devIndicators: false,
}
