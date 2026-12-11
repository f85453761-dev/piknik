import React from 'react'
import './mahsulotlar.css'
import { useSettings } from '../context/SettingsContext'

function Mahsulotlar() {
  const { t } = useSettings()
  return (
    <>
    
      <div className="container">


           

            <div className="cate">

              <div className="chorid-div">

                <img id='lr' src="/codir.png" alt="" />
                <h2 className='lr' >{t('catTents')}</h2>

              </div>


              <div className="chorid-div">

                <img id='lr' src="/1.png" alt="" />
                <h2 className='lr' >{t('catFurniture')}</h2>

              </div>

              <div className="chorid-div">

                <img id='lr' src="/2.png" alt="" />
                <h2 className='lr' >{t('catKitchen')}</h2>

             </div>

             <div className="chorid-div">

                <img id='lr' src="/1.png" alt="" />
                <h2 className='lr' >{t('catFurniture')}</h2>

              </div>

              <div className="chorid-div">

                <img id='lr' src="/2.png" alt="" />
                <h2 className='lr' >{t('catKitchen')}</h2>

              </div>


              <div className="chorid-div">

                <img id='lr' src="/3.png" alt="" />
                <h2 className='lr' >{t('catBags')}</h2>

              </div>

            </div>



            <div className="head-mahsulotlar">

              <div className="bacround-left">

                <div className="bacround-div">
                  <div className="bacround">

                     <img src="Chodirr.png" alt="" />

                   </div>

                 <div className="bacround">

                  <img src="Chodirr.png" alt="" />

                 </div>

                  <div className="bacround">

                  <img src="Chodirr.png" alt="" />

                  </div>

                  <div className="bacround">

                  <img src="Chodirr.png" alt="" />

                  </div>
                </div>

                <div className="bacround-right">

                  <img src="Chodirr.png" alt="" />

                </div>



              </div>


              <div className="bacround-righ">

                  <div className="sayohat">

                    <h1 id=''>{t('prodTitle')}</h1>
                    
                    <div className="reytn">
                      <i id="star" className="fa-solid fa-star"></i>
                      <i id="star" className="fa-solid fa-star"></i>
                      <i id="star" className="fa-solid fa-star"></i>
                      <i id="star" className="fa-solid fa-star"></i>
                      <i id="star-half" className="fa-solid fa-star-half"></i>
                      <h3>4.5/5</h3>
                    </div>

                    <h2>$260</h2>

                    <p id='ushbu'><span id='yuqori'>{t('prodF1')}</span> {t('prodD1')}</p>

                    <p id='ushbu' > <span id='yuqori'>{t('prodF2')}</span> {t('prodD2')}</p>

                    <p id='ushbu' > <span id='yuqori'>{t('prodF3')}</span> {t('prodD3')}</p>

                    <div className="input-button">

                      <button id='fake-input' >--   <span>1</span>    +  </button>
                      <button id='to' >{t('addToCart')}</button>

                    </div>

                  </div>

              </div>

              

            </div>

            <div className="bottom-mahsulotlar">

                <h1>{t('prodVideo')}</h1>

               <img src="/mahsulot.jpg" alt="Mahsulot" />

              </div>
            

    </div>
    
    </>
  )
}

export default Mahsulotlar