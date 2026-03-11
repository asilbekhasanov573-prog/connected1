import React from 'react'
import FloatingInput from "./FloatingInput";
import '../css/style4.css';
import { Link } from 'react-router-dom'
export default function royxat() {
  return (
    <div className='div1000'>
        <header className='header1000'>
            <div className='header_div1000'>
            <img id='img1000' src="https://connected.uz/assets/logo3.svg" alt="" />
            <svg id='svg11000' className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="MenuIcon"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg>
            </div>
            <div className='header_div2000'> 
                  <Link id='a1' to={"/etopish"}>Ekspert topish</Link>
                  <Link id='a2' to={"/ekspertbulish"}>Ekspert bo'lish</Link>
            </div>
            <div className='header_div3000'><img id='img2000' src="https://connected.uz/assets/logo3.svg" alt="" /></div>
            <div className='header_div4000'><i id='icon1' class="fa-solid fa-globe"></i></div>
        </header>
        <main className='main1000'>
        <div className="signup-bg">
  <div className="signup-wrapper">
    {/* LEFT */}
    <div className="signup-left">
      <h1>
        Foydalanuvchi sifatida ro‘yxatdan <br /> o‘tish
      </h1>

      <p className="subtitle">
        yoki <Link id='a1000'>Ekspert sifatida ro'xatdan o'tish</Link>
      </p>

      <div style={{ width: "100%" }}>
  <FloatingInput />
    </div>
      <div className="phone-input">
      <div className="country-select">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/8/84/Flag_of_Uzbekistan.svg"
        alt="uz"/>
      <svg
        className="arrow"
        viewBox="0 0 24 24"
        width="16"
        height="16"
      >
        <path
          d="M7 10l5 5 5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
        <input type="text" value={+998}/>
      </div>

      <div className="main_div1000">
        <p className="offer">
          Akkount yaratish orqali quyidagi ommaviy ofertaga rozilik bildiraman.
          <br />
          <a href="#"> Ommaviy oferta</a>
        </p>
      </div>

      <button className="main-btn">Ro‘yxatdan o‘tish</button>

      <p className="login-text">
        Ro‘yxatdan o‘tganmisiz? <a id="a1" href="#">Kirish</a>
      </p>

      <button className="email-btn">
      <svg
  id="svg3"
  className="email-icon"
  viewBox="0 0 24 24"
  aria-hidden="true"
>
  <path
    fill="currentColor"
    d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"
  />
</svg>
        Email orqali ro‘yxatdan o‘tish
      </button>

      <button className="google-btn">
        <img
          src="https://connected.uz/_next/image?url=%2Fassets%2Fgoogle.png&w=1920&q=75"
          alt="google"
        />
        Google orqali davom etish
      </button>
    </div>

{/* RIGHT */}
    <div className="signup-right">
      <img
        src="https://connected.uz/_next/image?url=%2Fassets%2Fsignup.png&w=1920&q=75"
        alt="signup"
      />
    </div>
  </div>
</div>
</main>
        <footer className='footer1000'>
          <div className='footer_div1000'>
            <h3>CONNECTED MChJ</h3>
            <a href="">+998 77 210 00 67</a>
          </div>
          <div className='footer_div2000'>
            <h4>Kompaniya</h4>
            <Link to={"/boglanish"}>Biz bilan bog‘lanish</Link>
            <Link to={"/mahfiylik"}>Maxfiylik siyosati</Link>
            <Link to={"/tolovqaytarish"}>To‘lov qaytarish</Link>
          </div>
          <div className='footer_div3000'>
            <h4>Ijtimoiy tarmoqlarimiz:</h4>
             <div className='footer_div4000'>
             <svg className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="InstagramIcon"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path></svg>
             <svg className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="TelegramIcon"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"></path></svg>
             <svg className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="LinkedInIcon"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path></svg>
             </div>
          </div>
        </footer>
    </div>
  )
}