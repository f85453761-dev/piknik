import React from 'react'
import "./Blog.css"
import { useSettings } from '../context/SettingsContext'

function Blog() {
  const { t } = useSettings()

  return (
    <>
      <div className="blog-container">
        <h1 className='lager'>{t('blogTitle')}</h1>
        <p>{t('blogDesc')}</p>

        <div className="blog-child-container">
          {/* 9 ta bir xil maqola kartasi (avvalgi dizayndagidek) */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div className="blog-child1" key={n}>
              <img id='blog-img' src="./blog-chodir.jpg" alt="" />
              <h3>{t('blogPost')}</h3>
              <button>{t('blogDate')}</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Blog
