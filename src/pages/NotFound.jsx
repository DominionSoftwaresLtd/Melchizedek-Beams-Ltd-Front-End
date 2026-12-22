import { Link } from 'react-router-dom';
import { LogoMark } from '../components/common/Logo';

const NotFound = () => (
  <section className="relative overflow-hidden bg-cream">
    <div className="container-custom flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <LogoMark tone="dark" className="mb-10 h-28 w-28" alt="The Melchizedeck Beams seal" />
      <p className="eyebrow justify-center mb-4">Error 404</p>
      <h1 className="text-balance">Page not found</h1>
      <p className="section-lead mt-5 max-w-lg">
        The page you&rsquo;re looking for may have moved or no longer exists.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
        <Link to="/programmes" className="btn btn-outline btn-lg">Explore Programmes</Link>
      </div>
    </div>
  </section>
);

export default NotFound;
