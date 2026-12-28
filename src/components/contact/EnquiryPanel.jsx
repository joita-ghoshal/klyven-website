import { Info } from 'lucide-react';
import Modal from '../common/Modal.jsx';
import EnquiryForm from '../forms/EnquiryForm.jsx';
import './EnquiryPanel.css';

/**
 * Floating quick-enquiry dialog. Hosts the compact validated form and clearly
 * states that it is a frontend demonstration.
 */
export default function EnquiryPanel({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Quick Enquiry"
      eyebrow="KLYVEN"
      size="md"
      className="enquiry-panel"
    >
      <p className="enquiry-panel__text">
        Share your question, requirement or feedback and choose how you would like to be contacted.
      </p>
      <p className="enquiry-panel__notice">
        <Info aria-hidden="true" />
        <span>
          This quick form is a frontend demonstration — nothing is sent, stored or delivered to
          KLYVEN.
        </span>
      </p>
      <EnquiryForm compact idPrefix="panel" />
    </Modal>
  );
}
