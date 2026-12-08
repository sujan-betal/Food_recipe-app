import { Link } from 'react-router-dom';
import NotFound from '../../components/NotFound/NotFound';
import { useLanguage } from '../../context/languageContext';

export default function ErrorPage() {
  const { t } = useLanguage();

  return (
    <main className="page-shell container" id="main-content" tabIndex={-1}>
      <NotFound title={t('pageNotFound')} message={t('goHomeToFindRecipe')} headingLevel="h1">
        <Link to="/">{t('backHome')}</Link>
      </NotFound>
    </main>
  );
}
