import StateMessage from '../components/ui/StateMessage.jsx';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';

// Honest placeholder for pages that are scheduled for the next build step.
export default function InProgressPage({ title }) {
  useDocumentMeta({ title });
  return (
    <div className="container section">
      <StateMessage
        title={title}
        message="This page is being built in the next step of the project. The rest of the site is ready to explore."
        actionLabel="Back to home"
        actionTo="/"
      />
    </div>
  );
}
