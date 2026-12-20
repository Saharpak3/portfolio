const base = process.env.PORTFOLIO_BUILD_TARGET === 'github-pages' ? '/portfolio' : ''

export default {
  output: 'export',
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  basePath: base,
  env: { NEXT_PUBLIC_PORTFOLIO_BASE: base },
  devIndicators: false,
}
