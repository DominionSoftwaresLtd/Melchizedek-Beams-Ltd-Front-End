import { Link } from 'react-router-dom';

/** Full-width gold band. */
const CTABanner = () => (
  <section className="bg-gradient-to-r from-secondary-light via-[#F4BE3A] to-secondary-light">
    <div className="container-custom py-16 md:py-20 text-center">
      <h2 className="text-primary-dark text-3xl md:text-5xl text-balance">Partner with us in transforming lives</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-primary-dark/80">
        Your prayers, time and support help believers and communities grow.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/programmes" className="btn btn-lg !rounded-lg bg-primary-dark text-white hover:bg-primary">Join a Programme</Link>
        <Link to="/contact?subject=Partnership" className="btn btn-lg !rounded-lg border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white">Get Involved</Link>
      </div>
    </div>
  </section>
);

export default CTABanner;
