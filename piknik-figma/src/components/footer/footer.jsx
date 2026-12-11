import React from 'react';
import './Footer.css'
import { useSettings } from '../../context/SettingsContext';

function Footer() {
  const { t } = useSettings();
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col-logo">
            <img  src="/logoo.png" alt="Piknic Logo" className="footer-logo" />
            <div className="footer-socials">
              <a href="#" className="social-icon"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="social-icon"><i className="fa-brands fa-github"></i></a>
            </div>
          </div>

     
          <div className="footer-col">
            <h3>{t('fCompany')}</h3>
            <ul>
              <li><a href="#">{t('fAbout')}</a></li>
              <li><a href="#">{t('fFeatures')}</a></li>
              <li><a href="#">{t('fProcess')}</a></li>
              <li><a href="#">{t('fCareer')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t('fHelp')}</h3>
            <ul>
              <li><a href="#">{t('fSupport')}</a></li>
              <li><a href="#">{t('fDelivery')}</a></li>
              <li><a href="#">{t('fTerms')}</a></li>
              <li><a href="#">{t('fPrivacy')}</a></li>
            </ul>
          </div>

      
          <div className="footer-col">
            <h3>{t('fQuestions')}</h3>
            <ul>
              <li><a href="#">{t('fAccount')}</a></li>
              <li><a href="#">{t('fManageDelivery')}</a></li>
              <li><a href="#">{t('fOrders')}</a></li>
              <li><a href="#">{t('fPayments')}</a></li>
            </ul>
          </div>

      
          <div className="footer-col">
            <h3>{t('fResources')}</h3>
            <ul>
              <li><a href="#">{t('fEbooks')}</a></li>
              <li><a href="#">{t('fGuides')}</a></li>
              <li><a href="#">{t('fHowTo')}</a></li>
              <li><a href="#">{t('fYoutube')}</a></li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

      
        
      </div>


      <div className="footer-bottom">
          <p>{t('fRights')}</p>
          <div className="footer-cards">
            <img src="/visa.png" alt="" />
            <img src="/master.png" alt="" />
            <img src="/pay.png" alt="" />
            <img src="/app.png" alt="" />
            <img src="/an.png" alt="" />
          </div>
        </div>
    </footer>
  );
}

export default Footer;