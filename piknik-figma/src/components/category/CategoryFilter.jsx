import React from 'react'
import './Category.css'
import { useSettings } from '../../context/SettingsContext'

function CategoryFilter() {
  const { t } = useSettings()
  return (
    <>
    
    <div className="container">


            <div className="cattte">

              <h1 className='va'>{t('catTitle')}</h1>

            <div className="cate">

              <div className="chorid-div">

                <img src="/codir.png" alt="" />
                <h2 className='lar' >{t('catTents')}</h2>

            </div>


            <div className="mebel-div">

                <img src="/1.png" alt="" />
                <h2 className='lar' >{t('catFurniture')}</h2>

            </div>

            <div className="oshxona-div">

                <img src="/2.png" alt="" />
                <h2 className='lar' >{t('catKitchen')}</h2>

            </div>

            <div className="mebel2-div">

                <img src="/1.png" alt="" />
                <h2 className='lar' >{t('catFurniture')}</h2>

            </div>


            <div className="sumka-div">

                <img src="/3.png" alt="" />
                <h2 className='lar' >{t('catBags')}</h2>

            </div>

            </div>


            </div>




            

    </div>

    </>
  )
}

export default CategoryFilter