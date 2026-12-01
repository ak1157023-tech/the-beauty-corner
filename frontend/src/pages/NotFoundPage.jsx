import StateMessage from '../components/ui/StateMessage.jsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';

export default function NotFoundPage() {
  useDocumentMeta({ title: 'Page not found' });
  return (
    <div className="container section">
      <StateMessage
        title="Page not found"
        message="The page you are looking for does not exist or has moved."
        actionLabel="Back to home"
        actionTo="/"
      />
    </div>
  );
}
