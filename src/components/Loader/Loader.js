import { useLanguage } from '../../context/languageContext';
import './Loader.scss';

export default function Loader({ message = 'loadingRecipes' }) {
  const { t } = useLanguage();

  return (
    <div className="loader" role="status">
      <span className="loader-spinner" aria-hidden="true" />
      {t(message)}
    </div>
  );
}
