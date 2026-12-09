import { Fragment } from 'react'
import { profile } from '../data/profile'
import { tornClip } from '../lib/torn'

const bandClip = tornClip(7, { amp: 18 })
const paperClip = tornClip(21, { bottom: false, amp: 16 })

function Track() {
  return (
    <div className="mq-group">
      {profile.marquee.map((w) => (
        <Fragment key={w}>
          <span className="mq-word">{w}</span>
          <span className="mq-glyph">✦✣</span>
        </Fragment>
      ))}
    </div>
  )
}

export default function MarqueeBand() {
  return (
    <div className="band-wrap reveal" data-reveal="tear">
      {/* the tear reveal clips this layer, not .band-wrap itself (the observer
          would see a fully clipped element as off-screen) */}
      <div className="tear-clip">
        <div className="band" style={{ clipPath: bandClip }}>
          <div className="band-crease" />
          <div className="mq" aria-hidden="true">
            <div className="mq-track">
              <Track />
              <Track />
            </div>
          </div>
        </div>
        <div className="paper-tear" style={{ clipPath: paperClip }} aria-hidden="true" />
      </div>
      <p className="sr-only">{profile.marquee.join(' · ')}</p>
    </div>
  )
}
