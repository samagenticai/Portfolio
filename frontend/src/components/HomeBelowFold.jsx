import {
  About,
  Contact,
  FAQ,
  Industries,
  Process,
  Services,
} from './Sections.jsx'

export default function HomeBelowFold({ onRequestQuote }) {
  return (
    <>
      <Services onRequestQuote={onRequestQuote} />
      <Industries onRequestQuote={onRequestQuote} />
      <Process onRequestQuote={onRequestQuote} />
      <About />
      <FAQ />
      <Contact embedded />
    </>
  )
}
