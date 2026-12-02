import { VelocityBand } from './Motion'

export default function Ticker({ items }) {
  return (
    <div className="ticker">
      <VelocityBand speed={2.4} className="a">
        {items.map((t) => (<span key={t}>{t}<i /></span>))}
      </VelocityBand>
      <VelocityBand speed={-1.8} className="b">
        {[...items].reverse().map((t) => (<span key={t}>{t}<i /></span>))}
      </VelocityBand>
    </div>
  )
}
