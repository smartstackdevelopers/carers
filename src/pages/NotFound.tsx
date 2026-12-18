import { Button, Section, usePageTitle } from '../components/ui';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <Section className="account">
      <h1 className="h1">Page not found</h1>
      <p className="account__intro">Sorry, we couldn't find that page. It may have moved, or the link may be incomplete.</p>
      <Button to="/">Back to the home page</Button>
    </Section>
  );
}
