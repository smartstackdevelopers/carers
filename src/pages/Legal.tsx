import { Link } from 'react-router-dom';
import { Section, Split, usePageTitle } from '../components/ui';
import { COMPANY, IMAGES } from '../data/site';

export function PrivacyPolicy() {
  usePageTitle('Privacy Policy');
  return (
    <Section>
      <article className="legal">
        <h1>PRIVACY POLICY</h1>
        <h2>Smart Care Privacy Policy</h2>
        <p>
          This privacy policy sets out how Smart Care uses and protects any information that you give Smart Care when you use this website. Smart
          Care may change this policy from time to time by updating this page. You should check this page from time to time to ensure that
          you are happy with any changes.
        </p>

        <h2>Who is the controller of the data that you provide to us?</h2>
        <p>
          Smart Care Limited is registered as a data controller in the United Kingdom for the purposes of the Data Protection Act 2018. We
          ensure that the data you supply to us is processed fairly and lawfully, and with skill and care and used only for the purposes set
          out in this policy.
        </p>

        <h2>What we collect</h2>
        <p>We may collect the following information</p>
        <ul>
          <li>Name and job title</li>
          <li>Contact information including email address</li>
          <li>Demographic information such as post code, preferences and interests</li>
          <li>Other information relevant to customer surveys and/or offers</li>
        </ul>

        <h2>Why we collect the information</h2>
        <p>
          We need to know your personal data in order to provide you with employment intermediary services. We will not collect any personal
          data from you we do not need in order to provide and oversee this service to you.
        </p>

        <h2>What we do with the information we gather</h2>
        <p>We use this information for the following reasons:</p>
        <ul>
          <li>To understand your needs and provide you with a better recruitment service.</li>
          <li>To send your information to clients in order to apply for jobs or to assess your eligibility for jobs.</li>
          <li>We may use the information to improve our products and services.</li>
        </ul>
        <p>
          If consented, we may periodically send promotional emails about new products, events, special offers or other information which we
          think you may find interesting using the email address which you have provided. We would like to use your information to contact
          you for market research purposes. We may contact you by email, phone, fax or mail if you have consented to it. We may use the
          information to customize the website according to your interests.
        </p>

        <h2>Upon registering your details with us</h2>
        <p>
          When you send us your CV, register as a jobseeker, or submit a job application you agree to allow us to suggest related roles to
          you via your preferred method of communication: be it email or telephone.
        </p>

        <h2>Security</h2>
        <p>
          We are committed to ensuring that your information is secure. In order to prevent unauthorised access or disclosure, we have put in
          place suitable physical, electronic and managerial procedures to safeguard and secure the information we collect online.
        </p>

        <h2>How we use cookies</h2>
        <p>
          A cookie is a small file which asks permission to be placed on your computer's hard drive. Once you agree, the file is added and the
          cookie helps analyse web traffic or lets you know when you visit a particular site. Cookies allow web applications to respond to you
          as an individual. The web application can tailor its operations to your needs, likes and dislikes by gathering and remembering
          information about your preferences. We use traffic log cookies to identify which pages are being used. This helps us analyse data
          about web page traffic and improve our website in order to tailor it to customer needs. We only use this information for
          statistical analysis purposes and then the data is removed from the system.
        </p>
        <p>
          Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you find useful and which you do
          not. A cookie in no way gives us access to your computer or any information about you, other than the data you choose to share with
          us.
        </p>
        <p>
          You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser
          setting to decline cookies if you prefer. This may prevent you from taking full advantage of the website.
        </p>

        <h2>Links to other websites</h2>
        <p>
          Our website may contain links to other websites of interest. However, once you have used these links to leave our site, you should
          note that we do not have any control over that other website. Therefore, we cannot be responsible for the protection and privacy of
          any information which you provide whilst visiting such sites and such sites are not governed by this privacy statement. You should
          exercise caution and look at the privacy statement applicable to the website in question.
        </p>

        <h2>What are your rights?</h2>
        <p>
          We will not sell, distribute or lease your personal information to third parties unless we have your permission or are required by
          law to do so. We may use your personal information to send you promotional information about third parties which we think you may
          find interesting if you tell us that you wish this to happen.
        </p>
        <p>
          You may request details of personal information which we hold about you under the Data Protection Act 2018. If you would like a copy
          of the information held on you please write to:
        </p>
        <p>Smart Care LTD, 132-134 College Road, Harrow, HA1 1BQ</p>
        <p>
          If at any point you believe the information we process on you is incorrect you may request to see this information and even have it
          corrected or deleted. If you wish to raise a complaint on how we have handled your personal data, you can contact our Data
          Protection Officer who will investigate the matter.
        </p>
        <p>
          If you are not satisfied with our response or believe we are processing your personal data not in accordance with the law you can
          complain to the Information Commissioner's Office (ICO).
        </p>
        <p>
          Our Data Protection point of contact is Lee Stalling and can be contacted on <a href="tel:+447523995106">07523 995106</a>.
        </p>
      </article>
    </Section>
  );
}

const SLAVERY_SYSTEMS = [
  'Identify and assess potential risk areas in our workforce',
  'Mitigate the risk of slavery and human trafficking occurring in our workforce',
  'Work with our supply chains to identify and assess potential risk areas',
  'Mitigate the risk of slavery and human trafficking occurring in our supply chains',
  'Protect whistle blowers',
];

const POLICIES: [string, string][] = [
  [
    'Recruitment and selection policy',
    'We conduct checks on all prospective employees to verify that they are eligible to work in the UK. Certain roles require a Disclosure and Barring Service (DBS) check where employees may be working with vulnerable people.',
  ],
  [
    'Supplier Code of Conduct',
    'We operate this policy to ensure our suppliers operate in full compliance with the laws, rules and regulations of the countries in which they operate, and to seek similar commitments across their own supply chain.',
  ],
  [
    'Whistleblowing Policy',
    'We operate this policy so that employees are able to raise concerns about how staff are being treated or practices within our business or our supply chains without fear of reprisal.',
  ],
  [
    'Staff Code of Conduct',
    'We are committed to the fair treatment of all staff. Our staff code of conduct reflects our core values and expected behaviours. The code of conduct makes it clear that we have a zero-tolerance approach to modern slavery.',
  ],
  [
    'Procurement Policy',
    'We want to make sure that potential suppliers are committed to ensuring that slavery and human trafficking is not taking place within their own supply chains. Our procurement policy and supporting procedures set out controls and checks undertaken to help verify this.',
  ],
  [
    'Safeguarding Policy',
    'This policy highlights the potential risks of modern slavery and human trafficking, including how to identify signs of exploitation and how to report concerns.',
  ],
];

export function ModernSlavery() {
  usePageTitle('Modern Slavery Statement');
  return (
    <Split image={IMAGES.modernSlavery} alt="">
      <article className="legal">
        <h1 style={{ textAlign: 'left' }}>MODERN SLAVERY STATEMENT</h1>
        <p>
          Modern slavery is a crime and a violation of fundamental human rights. It takes various forms such as slavery, servitude, forced and
          compulsory labour and human trafficking, all of which have in common the deprivation of a person's liberty by another in order to
          exploit them for personal or commercial gain.
        </p>
        <p>
          <strong>Smart Care Limited</strong> operates as an Employment Business and we are fully aware of the risks involved in the supply of
          Temporary Labour.
        </p>
        <p>
          We are committed to acting ethically and with integrity in all our business relationships and to implementing and enforcing
          effective systems and controls to ensure slavery and human trafficking is not taking place anywhere in our workforce. We also expect
          the same commitment in our supply chains.
        </p>
        <p>
          As a result of this commitment we constantly review our workplace policies and procedures to assess their effectiveness in
          identifying and tackling any modern slavery issues. We operate a robust recruitment policy, including conducting eligibility to work
          in the UK checks for all employees to safeguard against human trafficking or individuals being forced to work against their will.
        </p>
        <p>
          We regularly conduct training for our staff so that they understand the signs of modern slavery and what to do if they suspect that
          it is taking place within our organisation or supply chain.
        </p>
        <p>As part of our initiative to identify and mitigate risks we have in place systems to:</p>
        <ul>
          {SLAVERY_SYSTEMS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          We have zero tolerance to slavery and human trafficking. To ensure a high level of understanding of the risks of modern slavery and
          human trafficking in our supply chains and our business, the training we provide to our staff is ongoing. We also require our
          business partners to provide training to their staff and suppliers as well as their providers to mitigate potential risks.
        </p>

        <h2>Policies</h2>
        <p>We operate a number of internal policies to ensure that we are conducting business in an ethical and transparent manner.</p>
        <p>These are the following:</p>
        <ul>
          {POLICIES.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>: {text}
            </li>
          ))}
        </ul>

        <h2>Due Diligence</h2>
        <p>We have in place systems to:</p>
        <ul>
          <li>Identify and assess potential risk areas in our supply chains;</li>
          <li>Audit existing and prospective suppliers;</li>
          <li>Mitigate the risk of slavery and human trafficking occurring in our supply chains; and</li>
          <li>Protect whistle blowers.</li>
        </ul>
        <p>
          This statement was approved by the Directors of <strong>Smart Care</strong> on 01/04/2024 and is made pursuant to the Modern Slavery
          Act 2015. This is reviewed annually.
        </p>
      </article>
    </Split>
  );
}

/** The sample site has no terms yet; this page holds the place until Smart Care supplies them. */
export function Terms() {
  usePageTitle('Terms and Conditions');
  return (
    <Section>
      <article className="legal center">
        <h1>TERMS AND CONDITIONS</h1>
        <p>
          For a copy of our terms and conditions, please email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or call{' '}
          <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
        </p>
        <p>
          See also our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/modern-slavery-statement">Modern Slavery Statement</Link>.
        </p>
      </article>
    </Section>
  );
}
