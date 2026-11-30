import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';

export default function NotFound() {
  return (
    <PageHeader eyebrow="404" title="Page not found" description="This page does not exist.">
      <Link to="/" className="btn-primary mt-4">
        Return home
      </Link>
    </PageHeader>
  );
}
