import React, { useState } from 'react'

export default function TopBar() {
  const [clickedIcon, setClickedIcon] = useState(null)

  const handleIconClick = (name) => {
    setClickedIcon(name)
    setTimeout(() => setClickedIcon(null), 600)
  }

  const socialLinks = [
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@Jalaram_St.christopher',
      color: '#FF0000',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@jalaram_st.christopher?_r=1&_t=ZS-91MTiD4qEp2',
      color: '#000000',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.75 2a1 1 0 0 1 1 1v12.25a2.75 2.75 0 1 1-2.75-2.75h.25a1 1 0 1 1 0 2h-.25a.75.75 0 1 0 .75.75V3a1 1 0 0 1 1-1zm4.5 0a1 1 0 0 1 1 1c0 2.485 2.015 4.5 4.5 4.5a1 1 0 1 1 0 2c-2.01 0-3.813-.99-4.875-2.5V17a5.75 5.75 0 1 1-5.75-5.75h.25a1 1 0 1 1 0 2h-.25a3.75 3.75 0 1 0 3.75 3.75V3a1 1 0 0 1 1-1z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/jalaram_st.christopher?igsh=ZmRhenZramx4dTkw&utm_source=qr',
      color: '#E4405F',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.231c2.681 0 3.004.01 4.063.059 1.018.045 1.572.21 1.939.348.486.189.833.414 1.197.778.364.364.589.711.778 1.197.138.367.303.921.348 1.939.049 1.059.059 1.382.059 4.063s-.01 3.004-.059 4.063c-.045 1.018-.21 1.572-.348 1.939-.189.486-.414.833-.778 1.197-.364.364-.711.589-1.197.778-.367.138-.921.303-1.939.348-1.059.049-1.382.059-4.063.059s-3.004-.01-4.063-.059c-1.018-.045-1.572-.21-1.939-.348-.486-.189-.833-.414-1.197-.778-.364-.364-.589-.711-.778-1.197-.138-.367-.303-.921-.348-1.939-.049-1.059-.059-1.382-.059-4.063s.01-3.004.059-4.063c.045-1.018.21-1.572.348-1.939.189-.486.414-.833.778-1.197.364-.364.711-.589 1.197-.778.367-.138.921-.303 1.939-.348 1.059-.049 1.382-.059 4.063-.059zm0-1.23c-2.733 0-3.075.011-4.154.063-1.077.049-1.812.22-2.455.47-.664.257-1.229.602-1.792 1.166-.563.563-.909 1.128-1.166 1.792-.25.643-.421 1.378-.47 2.455C2.011 8.925 2 9.267 2 12s.011 3.075.063 4.154c.049 1.077.22 1.812.47 2.455.257.664.602 1.229 1.166 1.792.563.563 1.128.909 1.792 1.166.643.25 1.378.421 2.455.47 1.079.052 1.421.063 4.154.063s3.075-.011 4.154-.063c1.077-.049 1.812-.22 2.455-.47.664-.257 1.229-.602 1.792-1.166.563-.563.909-1.128 1.166-1.792.25-.643.421-1.378.47-2.455.052-1.079.063-1.421.063-4.154s-.011-3.075-.063-4.154c-.049-1.077-.22-1.812-.47-2.455-.257-.664-.602-1.229-1.166-1.792-.563-.563-1.128-.909-1.792-1.166-.643-.25-1.378-.421-2.455-.47-1.079-.052-1.421-.063-4.154-.063z"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/Jalaram.kenya',
      color: '#1877F2',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.592 1.325-1.326V1.326C24 .592 23.405 0 22.675 0"/>
        </svg>
      )
    },
  ]

  return (
    <div className="bg-white text-gray-700 py-2 text-sm">

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Left Side - Social Media Icons */}
        <div className="flex items-center gap-4">
          <span className="text-xs opacity-90 hidden sm:inline">Follow us:</span>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleIconClick(social.name)}
                className="relative transition-colors duration-300 p-1 hover:scale-110 transform"
                aria-label={`Follow us on ${social.name}`}
                title={`Follow us on ${social.name}`}
                style={{ color: social.color }}
              >
                {social.icon}
                {clickedIcon === social.name && (
                  <span className="absolute inset-0 rounded-lg bg-white opacity-40 animate-ping" />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side - Phone Number */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs opacity-90">
            <span>📧</span>
            <a href="mailto:info@jalaram.co.ke" className="hover:text-jalaramRed transition-colors">
              info@jalaram.co.ke
            </a>
          </div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <span className="animate-bounce">📞</span>
            <a
              href="tel:0726100462"
              className="hover:text-jalaramRed transition-all duration-300 hover:scale-110 transform animate-phone-stretch"
            >
              0726100462
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
