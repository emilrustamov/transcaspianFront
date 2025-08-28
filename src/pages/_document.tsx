import Sidebar from '@/components/Layout/Sidebar'
import { Html, Head, Main, NextScript } from 'next/document'
import Script from 'next/script'

export default function Document() {
  return (
    <Html lang="en">
      <Head />

      {/* Добавляем Google Tag Manager */}
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-4CF35VLT9T" />
      <Script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-4CF35VLT9T');
            `,
        }}
      />

      {/* Добавляем Yandex.Metrika counter */}
      <Script
        id="yandex-metrika"
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=103654193', 'ym');

            ym(103654193, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true});
          `,
        }}
      />

      <noscript>
        <div>
          <img src="https://mc.yandex.ru/watch/103654193" style={{position:'absolute', left:'-9999px'}} alt="Yandex Metrika" />
        </div>
      </noscript>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "TC Tours",
            "url": "https://transcaspiantours.com",
            "logo": "https://transcaspiantours.com/_next/static/media/Logo.851a0455.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+99365819336",
              "contactType": "Customer Service",
              "availableLanguage": ["English", "Russian"]
            },
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Office 1; Floor 1; International Business Centre, 1 Yunus Emre (1951) str; Parahat-2/1",
              "addressLocality": "Ashgabat",
              "addressRegion": "Ahal",
              "postalCode": "744000",
              "addressCountry": "TM"
            }
          })
        }}
      />

      <meta property="og:title" content="TC Tours - Discover Turkmenistan with Expert Guides" />
      <meta property="og:description" content="Explore the beauty of Turkmenistan with our guided tours. Discover ancient cities, beautiful landscapes, and rich culture." />
      <meta property="og:image" content="https://transcaspiantours.com/_next/static/media/Logo.851a0455.png" />
      <meta property="og:url" content="https://transcaspiantours.com" />
      <meta property="og:type" content="website" />

      <link rel="canonical" href="https://transcaspiantours.com" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="TC Tours - Discover Turkmenistan with Expert Guides" />
      <meta name="twitter:description" content="Explore the beauty of Turkmenistan with our guided tours. Discover ancient cities, beautiful landscapes, and rich culture." />
      <meta name="twitter:image" content="https://transcaspiantours.com/_next/static/media/Logo.851a0455.png" />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}