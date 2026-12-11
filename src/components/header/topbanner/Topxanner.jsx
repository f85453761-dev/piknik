import React from 'react';
import './Topxanner.css';
import { useSettings } from '../../../context/SettingsContext';

function TopBanner() {
  const { t } = useSettings();
  return (
    <div className="topbanner">
      <div className="container-topbanner-content">
        <p>
          {t('bannerText')} <a href="#">{t('bannerLink')}</a>
        </p>
      </div>

      <i className="fa-solid fa-xmark topbanner-close"></i>
    </div>
  );
}

export default TopBanner;
