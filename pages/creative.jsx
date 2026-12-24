import Head from 'next/head'
import CreativePortfolio from '../components/creative/App'

export default function CreativePage() {
  return <>
    <Head>
      <title>Sahar Pak | Portfolio</title>
      <meta name="description" content="Selected projects and professional experience by Sahar Pak." />
      <link rel="icon" type="image/svg+xml" href={(process.env.NEXT_PUBLIC_PORTFOLIO_BASE || '') + '/creative-assets/sp.svg'}/>
    </Head>
    <CreativePortfolio/>
  </>
}
