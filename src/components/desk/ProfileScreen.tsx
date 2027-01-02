import { Fragment } from 'react'

import { DESK_SIZE, PROFILE_SCREEN } from '@/data/desk.constants'
import { PROFILE, PROFILE_JSON } from '@/data/profile.constants'
import { hotspotStyles } from '@/lib/scene'

const SCREEN = hotspotStyles({ box: PROFILE_SCREEN, scene: DESK_SIZE })

function JsonString({ value }: { value: string }) {
  return <span className="terminal-string">"{value}"</span>
}

function JsonValue({ value }: { value: string | string[] }) {
  if (typeof value === 'string') return <JsonString value={value} />
  return (
    <>
      [
      {value.map((entry, index) => (
        <Fragment key={entry}>
          {index > 0 && ', '}
          <JsonString value={entry} />
        </Fragment>
      ))}
      ]
    </>
  )
}

export function ProfileScreen() {
  return (
    <div className="placed monitor monitor-profile" style={SCREEN.area}>
      <pre>
        <span className="terminal-prompt">$ cat ilken.json</span>
        {'\n{\n'}
        {Object.entries(PROFILE_JSON).map(([key, value], index) => (
          <Fragment key={key}>
            {index > 0 && ',\n'}
            {'  '}
            <span className="text-sky">"{key}"</span>
            {': '}
            <JsonValue value={value} />
          </Fragment>
        ))}
        {'\n}\n'}
        <span className="terminal-prompt">$</span> <span className="terminal-cursor" />
      </pre>
      <img src={PROFILE.photoUrl} width="460" height="460" alt={PROFILE.photoAlt} />
    </div>
  )
}
