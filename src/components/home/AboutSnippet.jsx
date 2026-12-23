import { Link } from 'react-router-dom';
import { VISION } from '../../data/ministryIdentity';
import Reveal from '../common/Reveal';

const AboutSnippet = () => (
  <>
    <section className="bg-cream pt-20 pb-14 md:pt-28 md:pb-20">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="section-title text-balance">Restoring believers in <span className="text-secondary">every sphere</span> of life</h2>
          <p className="section-lead mx-auto mt-6">
            Discipleship is our core mandate. Taking our name from Melchizedek, both king and priest, we
            ground believers in God&rsquo;s Word and raise them to make disciples who serve at home, at work
            and in the community.
          </p>
          <blockquote className="mx-auto mt-8 max-w-2xl font-display text-xl italic leading-snug text-primary md:text-2xl">
            &ldquo;{VISION}&rdquo;
          </blockquote>
          <Link to="/about" className="btn btn-primary !rounded-lg mt-9">Read More About Us</Link>
        </Reveal>
      </div>
    </section>

    <section className="bg-cream pb-20 md:pb-28">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-4xl">
          <img
            src="/images/discipleship-process.webp"
            alt="The discipleship process: from spiritual infancy to making disciple makers"
            className="h-auto w-full rounded-xl"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-2xl text-center" delay={100}>
          <h2 className="section-title">The discipleship process</h2>
          <p className="mx-auto mt-5 leading-relaxed text-gray-600">
            From new birth to making disciple makers — every believer is walked through each stage.
          </p>
          <Link to="/programmes#discipleship" className="btn btn-outline !rounded-lg mt-8">Learn More</Link>
        </Reveal>
      </div>
    </section>
  </>
);

export default AboutSnippet;
