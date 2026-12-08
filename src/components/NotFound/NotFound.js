import { FiSearch } from 'react-icons/fi';
import './NotFound.scss';

export default function NotFound({ title, message, headingLevel: Heading = 'h3', children }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><FiSearch size={22} aria-hidden="true" /></span>
      <Heading>{title}</Heading>
      <p>{message}</p>
      {children}
    </div>
  );
}
