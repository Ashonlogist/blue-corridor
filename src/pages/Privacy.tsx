import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';

export default function Privacy() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy and moderation"
        description="What each form collects, where it goes, and what is published."
      />

      <div className="prose-compact max-w-3xl">
        <h2>What the site stores locally</h2>
        <p>
          The only browser storage used by the site is a light or dark theme preference in{' '}
          <code>localStorage</code>. There are no analytics scripts, advertising cookies or tracking
          pixels.
        </p>

        <h2>Voices</h2>
        <p>
          The voices form collects a stakeholder category, region, statement, prompted response, an
          optional group label and consent confirmation. It does not ask for email addresses, phone
          numbers or URLs, and submissions containing those patterns are rejected. Individual
          stories are published anonymously only after moderation.
        </p>

        <h2>Mistake reports</h2>
        <p>
          The mistake-report form collects the source id and claim you are reporting, a correction
          and an optional note. Each sourced claim links here with those fields prefilled. Reports
          go to the maintainer only.
        </p>

        <h2>Contributions</h2>
        <p>
          The contribution form collects a role, optional organisation, a message, and a public name
          only if you ask for credit. It does not collect email addresses or phone numbers.
          Contributions are reviewed before any part of them is published.
        </p>

        <h2>Where submissions go</h2>
        <p>
          Forms are handled by Netlify Forms on the deployed site. They are stored in the site
          owner&apos;s Netlify account, not in the repository and not in a custom database. A hidden
          bot field rejects automated posts.
        </p>

        <h2>Corrections and removal</h2>
        <p>
          Because voices are anonymous, the maintainer cannot locate a specific story after
          publication without the exact wording. If you asked for credit on a contribution and want
          it removed, send a new contribution with the exact wording and the public name used.
        </p>

        <p className="rounded-lg border border-line bg-surface p-3 text-sm">
          See the{' '}
          <Link className="font-medium text-teal underline" to="/sources">
            source ledger
          </Link>{' '}
          for how figures are attributed and the{' '}
          <Link className="font-medium text-teal underline" to="/learn">
            explainers
          </Link>{' '}
          for how claims are framed.
        </p>
      </div>
    </>
  );
}
