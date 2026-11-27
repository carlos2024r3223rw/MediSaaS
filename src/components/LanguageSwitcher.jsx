import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className={compact ? 'language-switcher language-switcher-compact' : 'language-switcher'}>
      {!compact && <span className="language-label">{t('Idioma')}</span>}
      <div className="language-options" role="group" aria-label={t('Idioma')}>
        <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
        <span aria-hidden="true">/</span>
        <button type="button" lang="es" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
      </div>
    </div>
  );
}
