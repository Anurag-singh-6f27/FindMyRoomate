import './landing.css'
import LandingNav from './LandingNav'
import Hero from './Hero'
import Problem from './Problem'
import HowItWorks from './HowItWorks'
import Compatibility from './Compatibility'
import Rooms from './Rooms'
import Features from './Features'
import FinalCta from './FinalCta'

// flatmates / rooms are the same sample data the rest of the app uses (passed in from App.jsx).
export default function LandingPage({ flatmates, rooms }) {
  return (
    <div className="lp">
      <a className="lp-skip" href="#main">Skip to content</a>
      <LandingNav />
      <main id="main">
        <Hero flatmates={flatmates} rooms={rooms} />
        <Problem />
        <HowItWorks flatmates={flatmates} />
        <Compatibility flatmates={flatmates} />
        <Rooms rooms={rooms} />
        <Features flatmates={flatmates} />
      </main>
      <FinalCta />
    </div>
  )
}
