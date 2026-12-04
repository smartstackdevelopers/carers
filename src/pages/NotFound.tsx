import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SectionLink } from '../components/Header';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Smart Stack Home Care Careers';
  }, []);
  return (
    <section className="page-hero page-hero--center">
      <div className="site-container">
        <p className="eyebrow eyebrow--light">Error 404</p>
        <h1 className="h1-page">We could not find that page</h1>
        <p className="lead lead--light">The role may have closed or the link may be wrong.</p>
        <div className="btn-row btn-row--center">
          <SectionLink id="roles" className="btn btn--primary">See open roles</SectionLink>
          <Link to="/" className="btn btn--outline">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
