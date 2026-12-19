import { useEffect, useState } from 'react';
import { Button, Section, Split, usePageTitle, WhoAreYou } from '../components/ui';
import { API_URL } from '../api';
import { COMPANY, IMAGES, img } from '../data/site';
import { HOME_VIDEO, videoSource } from '../homeVideo';

const AREAS = [
  {
    title: 'Mental Health',
    image: IMAGES.areas.mentalHealth,
    alt: 'A man sitting alone with his head in his hands',
    facts: ['1 in 4 adults ·', '1 in 10 children affected'],
    text: 'The professionals we place in mental health settings carry more than a job title — they carry people through their hardest moments. We recruit with that weight in mind, and we never compromise on who we send.',
  },
  {
    title: 'Elderly Care',
    image: IMAGES.areas.elderly,
    alt: 'A carer walking with an older woman at home',
    facts: ['Over 418,000 people in residential care in England'],
    text: 'Older adults in residential and home care settings deserve consistency, familiarity, and dignity. We place professionals who understand that small things — a familiar face, a reliable routine — are not small at all.',
  },
  {
    title: 'Autism',
    image: IMAGES.areas.autism,
    alt: 'Three smiling women together',
    facts: ['1 in 42 males ·', '1 in 189 females diagnosed with ASD'],
    text: 'Our commitment to autism support is personal. We recruit professionals with the patience, knowledge, and genuine understanding that this work demands, not just the right qualifications on paper.',
  },
  {
    title: 'Learning Disabilities',
    image: IMAGES.areas.learning,
    alt: 'A support worker doing an activity with a young person',
    facts: ['Over 1.5 million people in the UK live with a learning disability.'],
    text: "Exceptional support in this area requires more than compliance — it requires real commitment to each individual's potential. That is the standard we recruit to, and we do not place anyone who does not meet it.",
  },
  {
    title: 'Physical Disabilities',
    image: IMAGES.areas.physical,
    alt: 'A group of people, one using a wheelchair, enjoying time together',
    facts: ['16 million people — 24% of the UK population'],
    text: 'The professionals we place here understand that independence is not a luxury. It is a right. We find people who are committed to protecting it, every shift, without being asked twice.',
  },
  {
    title: 'Drug & Alcohol / Substance Misuse',
    image: IMAGES.areas.substance,
    alt: 'Pills spilled on a table',
    facts: ['777,000 drug-dependent ~', '600,000 alcohol-dependent adults'],
    text: 'Recovery demands professionals who bring compassion without judgement, and boundaries without coldness. That balance is rare. When we find it, we hold onto it.',
  },
  {
    title: 'Homelessness',
    image: IMAGES.areas.homelessness,
    alt: 'A man sitting on the ground in the street',
    facts: ['1 in every 182 people in England is homeless'],
    text: 'We place frontline professionals who help people move from crisis to stability — not just a bed for the night, but a route forward. The work is difficult. The people we place are equal to it.',
  },
  {
    title: 'Acquired Brain Injury',
    image: IMAGES.areas.brainInjury,
    alt: 'A man with a bandaged head',
    facts: ['400,000 hospital admissions per year'],
    text: 'Rehabilitation is long, incremental work that demands both clinical skill and extraordinary patience. We connect clients with professionals who have the steadiness this specialism requires — and do not stop until we find the right fit.',
  },
];

const ROLES_WE_COVER = [
  'Support Workers / Senior Support Workers',
  'Health Care Assistants',
  'Carers',
  'Nurses',
  'Deputy Managers',
  'Managers',
  'Drivers',
  'Cleaners (care homes and domestic)',
];

/** The background film plays only for people who have not asked for less motion. */
function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export default function Home() {
  usePageTitle('Home');
  const reduced = useReducedMotion();
  // Chosen by the super admin in the dashboard; the default film when nothing is set.
  const video = videoSource(HOME_VIDEO.current, API_URL);

  return (
    <>
      <section className="hero" style={video.kind === 'iframe' && video.poster ? { backgroundImage: `url(${video.poster})` } : undefined}>
        {video.kind === 'file' ? (
          // With less motion asked for, the first frame stands still.
          <div className="hero__video" aria-hidden="true">
            <video key={video.src} src={video.src} autoPlay={!reduced} muted loop playsInline preload={reduced ? 'metadata' : 'auto'} tabIndex={-1} />
          </div>
        ) : (
          !reduced && (
            <div className="hero__video" aria-hidden="true">
              <iframe src={video.src} title="Carers supporting a man at home" tabIndex={-1} allow="autoplay; fullscreen" />
            </div>
          )
        )}
        <div className="hero__content">
          <h1 className="h1">Safe hands. Since 1999</h1>
          <p>Social Care recruitment built on 25 years of frontline experience — and a standard we've never once dropped.</p>
          <Button to="/how-to-apply" light>
            APPLY FOR A JOB TODAY
          </Button>
        </div>
      </section>

      <Split image={IMAGES.homeWho} alt="A smiling carer in a pink uniform in a care home">
        <h2 className="section-title">The right person. Every time.</h2>
        <h4 className="sub">WHO ARE WE</h4>
        <p>
          Smart Care is a Social Care recruitment specialist built on a simple standard: every person we place is the right person. Not close
          enough. Not available at short notice. Right — in skill, experience, and fit for the people they will be supporting.
        </p>
        <p>
          We recruit temporary and permanent staff across the full breadth of Social Care, for clients across England. Every candidate holds a
          minimum of one year of specific UK experience. Every client gets a dedicated contact, available around the clock. No portals. No
          call centres. No guesswork.
        </p>
        <p>
          Since 2020 we have grown by 1,000% without a single paid advertisement. Every client came through a referral. We don't chase
          volume. We chase trust.
        </p>
        <h4 className="sub" style={{ marginTop: 56 }}>
          CARE IS THE PRODUCT
        </h4>
        <p>
          We built Smart Care on one belief: the quality of care depends entirely on the quality of the person delivering it. That means
          recruitment is never just an administrative function. It is a clinical decision.
        </p>
        <p>
          We match professionals to placements based on skill, experience, and genuine suitability — not just availability. We plan
          contingency as standard, not as an afterthought. We are transparent about our margins and accountable for every placement. And
          when things get complicated at midnight, we pick up.
        </p>
        <p>
          Whether you support vulnerable adults or children — in residential settings, supported living, or in the community — you deserve a
          recruitment partner who understands what is actually at stake.
        </p>
      </Split>

      <Section tone="navy">
        <div className="stats">
          <div className="stat">
            <strong>25 Years</strong>
            <span>Frontline Social Care experience</span>
          </div>
          <div className="stat">
            <strong>24-Hour</strong>
            <span>Dedicated UK contact line, answered by a person</span>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <div className="stats">
          <div className="stat">
            <strong>1,000%</strong>
            <span>Growth since 2020 — all through referrals</span>
          </div>
          <div className="stat">
            <strong>1 Year Minimum</strong>
            <span>UK experience required for every candidate</span>
          </div>
        </div>
      </Section>

      <section className="wa">
        <img src={img(IMAGES.whatsapp, 1000)} alt="A phone showing the WhatsApp logo" loading="lazy" />
        <div className="wa__text">
          <h2>Follow us on WhatsApp for live job updates</h2>
          <Button href={COMPANY.whatsappChannel}>Follow our channel</Button>
        </div>
      </section>

      <Section tone="mist">
        <h2 className="section-title">Eight areas. One standard.</h2>
        <div className="areas">
          {AREAS.map((a) => (
            <div className="area" key={a.title}>
              <img src={img(a.image, 730)} alt={a.alt} loading="lazy" />
              <h4 className="sub">{a.title}</h4>
              <p className="area__fact">
                {a.facts.map((f, i) => (
                  <span key={f}>
                    {i > 0 && <br />}
                    {f}
                  </span>
                ))}
              </p>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Split image={IMAGES.homeRoles} alt="A carer helping an older woman with her mobility">
        <h2 className="section-title">The roles we cover</h2>
        <p>
          <strong>
            We place the right people in Social Care roles — temporary and permanent — across the public and private sectors throughout
            England.
          </strong>
        </p>
        <p>
          Finding the right candidate is never just a skills exercise. It is about how a professional connects with your team, your culture,
          and the people in your care. That understanding only comes from experience inside the sector — which is why every member of our
          team has it, and every candidate we put forward has a minimum of one year of specific UK experience.
        </p>
        <p>The roles we recruit for include:</p>
        <ul>
          {ROLES_WE_COVER.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p>
          We work to your deadlines without dropping our standards. That is not a balance we occasionally manage — it is how we operate as a
          matter of course.
        </p>
        <p>
          We have been recruiting across health and Social Care for 25 years. We know the pressures care homes face, the complexity of rota
          management, and what it costs when the wrong person walks through the door. That knowledge shapes every placement we make.
        </p>
      </Split>

      <Section tone="mist" className="center">
        <h2 className="section-title">Cleaning staff, too.</h2>
        <div className="narrow">
          <p>
            The same checks, the same training and the same team behind them. We supply cleaners to care homes, supported living and private
            homes.
          </p>
          <div className="home-cleaning__actions">
            <Button to="/cleaning-services">Cleaning Services</Button>
            <Button to="/jobs?area=Cleaning">Cleaning jobs</Button>
          </div>
        </div>
      </Section>

      <WhoAreYou tone="paper" />
    </>
  );
}
