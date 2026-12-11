import crest from '../assets/crest.webp'
import { club, lineup, matchResults, nextMatch } from '../data.js'
import { formatDate } from '../utils.js'

function ResultCard({ result, label }) {
  const won = result.us > result.them
  const drew = result.us === result.them

  return (
    <article className="match-card">
      <p className="match-label">{label} · {formatDate(result.date)}</p>
      <p className="match-score">
        <span>{result.us}</span>
        <small>–</small>
        <span>{result.them}</span>
      </p>
      <p className="match-meta">
        vs {result.opponent}
        <b className={`badge ${won ? 'win' : drew ? 'draw' : 'loss'}`}>
          {won ? 'Win' : drew ? 'Draw' : 'Loss'}
        </b>
      </p>
      {result.headline && <p className="match-headline">{result.headline}</p>}
      {result.scorers?.length > 0 && (
        <p className="match-scorers">⚽ {result.scorers.join(' · ')}</p>
      )}
    </article>
  )
}

export default function Matchday() {
  return (
    <section id="matchday" className="section matchday">
      <div className="wrap">
        <p className="kicker">02 · Matchday</p>
        <h2 className="heading">The Saturday XI</h2>
        <div className="matchday-grid">
          <div className="pitch" role="img" aria-label={`Starting line-up in a ${lineup.formation}`}>
            <div className="pitch-lines">
              <span className="pitch-half" />
              <span className="pitch-circle" />
              <span className="pitch-box top" />
              <span className="pitch-box bottom" />
            </div>
            {lineup.players.map((p) => (
              <div key={p.number} className="player" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <span className="player-shirt">{p.number}</span>
                <span className="player-name">{p.name}</span>
              </div>
            ))}
            <span className="pitch-formation">{lineup.formation}</span>
          </div>

          <div className="match-cards">
            <article className="match-card match-next">
              <p className="match-label">Next match{nextMatch?.type && ` · ${nextMatch.type}`}</p>
              {nextMatch ? (
                <>
                  <p className="match-vs">
                    {club.name} <span>vs</span> {nextMatch.opponent}
                  </p>
                  <p className="match-meta">
                    {formatDate(nextMatch.date, { weekday: 'long', month: 'long', year: 'numeric' })} · {nextMatch.time} · {nextMatch.venue}
                  </p>
                  {nextMatch.description && <p className="match-headline">{nextMatch.description}</p>}
                  {nextMatch.poster && (
                    <img
                      className="match-poster"
                      src={nextMatch.poster}
                      alt={`Match poster for ${club.name} vs ${nextMatch.opponent}`}
                      width="1254"
                      height="1254"
                      loading="lazy"
                    />
                  )}
                </>
              ) : (
                <>
                  <p className="match-vs">To be announced</p>
                  <p className="match-meta">Fixture coming soon · {club.kickoff}</p>
                </>
              )}
            </article>
            {matchResults.map((result, index) => (
              <ResultCard
                key={`${result.date}-${result.opponent}`}
                result={result}
                label={index === 0 ? 'Last result' : 'Previous result'}
              />
            ))}
            <article className="match-card match-when">
              <img className="match-when-crest" src={crest} alt="" loading="lazy" />
              <p className="match-label">We play</p>
              <p className="match-big">{club.kickoff}</p>
              <p className="match-meta">{club.ground}, {club.city}</p>
              <a href="#join" className="button button-red">Join this Saturday</a>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
