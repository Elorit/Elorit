import { useTranslation } from 'react-i18next';
import './toggle.css';

function ToggleLang() {
  const { i18n } = useTranslation();

  // Verifica se o idioma atual começa com 'en' (ex: 'en' ou 'en-US')
  const isEnglish = i18n.resolvedLanguage?.startsWith('pt') || i18n.language?.startsWith('pt');

  const handleToggle = (e) => {
    const nextLang = e.target.checked ? 'pt' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <span className="toggle-wrapper">
      <input
        className="check"
        type="checkbox"
        id="switch"
        checked={isEnglish}
        onChange={handleToggle}
      />
      <label className="lang" htmlFor="switch" aria-label="Alternar idioma"></label>
    </span>
  );
}

export default ToggleLang;