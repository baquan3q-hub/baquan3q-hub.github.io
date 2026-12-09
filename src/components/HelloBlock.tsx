import { profile } from '../data/profile'
import { tools } from '../data/skills'
import { experience } from '../data/experience'
import SelectionFrame from './SelectionFrame'
import ToolTile from './ToolTile'

export default function HelloBlock() {
  const job = experience[0]
  return (
    <section className="hello" aria-labelledby="hello-title">
      <SelectionFrame src={profile.photo} alt={`Photo of ${profile.name}`} />

      <div className="hello-mid">
        <h2 id="hello-title" className="h-xl">HELLO</h2>
        <p className="hello-hi">{profile.hello[0]}</p>
        {profile.hello.slice(1).map((p) => (
          <p key={p}>{p}</p>
        ))}

        <h3 className="h-md">EDUCATION</h3>
        <p className="strong">{profile.education.degree}</p>
        <p>
          {profile.education.school} | {profile.education.years} · GPA {profile.education.gpa}
        </p>
      </div>

      <div className="hello-right">
        <h3 className="h-md">SKILLS</h3>
        <div className="tiles">
          {tools.slice(0, 9).map((t, i) => (
            <ToolTile key={t.name} tool={t} i={i} />
          ))}
        </div>

        <h3 className="h-md">EXPERIENCE</h3>
        <dl className="xp">
          <dt>{job.period}</dt>
          <dd>
            <b>{job.role}</b>
            <span>{job.company}</span>
          </dd>
          <dt>Student club</dt>
          <dd>
            <b>Division Leader</b>
            <span>Educational Technology Club</span>
          </dd>
        </dl>
      </div>
    </section>
  )
}
