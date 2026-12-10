import { profile } from '../data/profile'
import { tools } from '../data/skills'
import { experience } from '../data/experience'
import SelectionFrame from './SelectionFrame'
import ToolTile from './ToolTile'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

export default function HelloBlock() {
  const { t } = useLang()
  const job = experience[0]
  const hello = t(profile.hello)
  const ed = profile.education
  return (
    <section className="hello" aria-labelledby="hello-title">
      <SelectionFrame src={profile.photo} alt={`${t(ui.hello.photoOf)} ${profile.name}`} hint={t(ui.hello.portraitHint)} />

      <div className="hello-mid">
        <h2 id="hello-title" className="h-xl">HELLO</h2>
        <p className="hello-hi">{hello[0]}</p>
        {hello.slice(1).map((p) => (
          <p key={p}>{p}</p>
        ))}

        <h3 className="h-md">{t(ui.hello.education)}</h3>
        <p className="strong">{t(ed.degree)}</p>
        <p>
          {t(ed.school)} | {t(ed.years)} · GPA {ed.gpa}
        </p>
      </div>

      <div className="hello-right">
        <h3 className="h-md">{t(ui.hello.skills)}</h3>
        <div className="tiles">
          {tools.slice(0, 9).map((t, i) => (
            <ToolTile key={t.name} tool={t} i={i} />
          ))}
        </div>

        <h3 className="h-md">{t(ui.hello.experience)}</h3>
        <dl className="xp">
          <dt>{t(job.period)}</dt>
          <dd>
            <b>{t(job.role)}</b>
            <span>{job.company}</span>
          </dd>
          <dt>{t(ui.hello.club)}</dt>
          <dd>
            <b>{t(ui.hello.clubRole)}</b>
            <span>{t(ui.hello.clubName)}</span>
          </dd>
        </dl>
      </div>
    </section>
  )
}
