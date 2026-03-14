import React from "react";
import '../css/style5.css'
import { Link } from 'react-router-dom'
export default function Boglanish() {
  return (
    <div className="div1000">
      <header className="header1100">
        <div className="header_div1100">
          <div className="header_diw1">
            <svg
              id="svg1100"
              className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv"
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-testid="MenuIcon"
            >
              <path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path>
            </svg>
            <img src="https://connected.uz/assets/logo3.svg" alt="" />
          </div>
          <div className="header_diw2">
                 <Link id='a1' to={"/etopish"}>Ekspert topish</Link>
                 <Link id='a2'>Obunalar</Link>
              <Link id='a2' to={"/ekspertbulish"}>Ekspert bo'lish</Link>
            <img src="https://connected.uz/assets/logo3.svg" alt="" />
          </div>
          <div className="header_div3100">
            <svg
              id="icon1"
              className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-12b66l8"
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-testid="LanguageIcon"
            >
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"></path>
            </svg>

                            <Link to="/kirish" id='btn1' type="button" class="btn btn-outline-dark">Kirish</Link>
                <Link to="/royxat" id='btn2' type="button" class="btn btn-warning">Ro'yxatdan o'tish</Link>
          </div>
        </div>
        <div className="header_div4100">
          <div className="quote-left">
            <span className="label">Kun iqtibosi:</span>
            <span className="text">
              “Strategiya qalamda yoziladi, chunki hayot uni doim sayqallab
              o‘zgartiradi. - Aziz”
            </span>
          </div>

          <div className="quote-right">
            <span>👁 18.3K</span>
            <span>🤍 32</span>
            <span className="add">Qo‘shish</span>
          </div>
        </div>
      </header>

      <main className="main1100">
          <div className="main_div1100">
            <div className="suz_div1">
                  <h1>To‘lovni qaytarish siyosati</h1>
                  <p>CONNECTED-da biz foydalanuvchilarimiz uchun adolatli va shaffof tajribani taqdim etishni maqsad qilganmiz. Quyida foydalanuvchilar uchun xos boʻlgan toʻlovni</p>
                  <p>qaytarish siyosatimiz keltirilgan boʻlib, toʻlovlar qachon qaytarilishi mumkinligi haqida aniq maʼlumot beradi.</p>
            </div>
            <div className="suz_div2">
                  <h2>To‘lovlarni qaytarish huquqi</h2>
                  <p>Foydalanuvchilar quyidagi shartlarda to‘lovlarni qaytarish huquqiga ega:</p>
            </div>
            <div className="suz_div3">
                  <h2>Ekspert tashabbusi bilan bekor qilish:</h2>
                  <p>Mutaxassis istalgan vaqtda uchrashuvni bekor qilsa, foydalanuvchilar uchrashuv uchun to‘langan pulni to‘liq qaytarib oladi.</p>
            </div>
            <div className="suz_div4">
                <h2>Mutaxassis kelmasligi:</h2>
                <p>Agar ekspert oldindan ogohlantirmasdan rejalashtirilgan uchrashuvda qatnashmasa, foydalanuvchilarga to‘lov to‘liq qaytariladi.</p>
            </div>
            <div className="suz_div5">
                <h2>Foydalanuvchi tashabbusi  bilan bekor qilish:</h2>
                <p>Foydalanuvchilar to‘lovni to‘liq qaytarish uchun rejalashtirilgan uchrashuv boshlanish vaqtidan 4 soat yoki undan ko‘proq vaqt oldin bekor qilishlari shart. Agar sessiya</p>
                <p>boshlanishiga 4 soatdan kamroq vaqt qolganda bekor qilinsa, to‘lov qaytarilmaydi.</p>
            </div>
            <div className="suz_div6">
                <h2>To‘lov qaytarish uchun so‘rovnoma:</h2>
                <p>To‘lovni qaytarish uchun Telegram qo‘llab-quvvatlash xizmatiga murojaat qiling: +998 77 210 00 67</p>
            </div>
          </div>
      </main>
      <footer className="footer1100">
        <div className="footer_div1100">
          <h3>CONNECTED MChJ</h3>
          <a href="">+998 77 210 00 67</a>
        </div>
        <div className="footer_div2100">
          <h4>Kompaniya</h4>
            <Link to={"/boglanish"}>Biz bilan bog‘lanish</Link>
            <Link to={"/mahfiylik"}>Maxfiylik siyosati</Link>
            <Link to={"/tolovqaytarish"}>To‘lov qaytarish</Link>
        </div>
        <div className="footer_div3100">
          <h4>Ijtimoiy tarmoqlarimiz:</h4>
          <div className="footer_div4100">
            <svg
              className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv"
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-testid="InstagramIcon"
            >
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path>
            </svg>
            <svg
              className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv"
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-testid="TelegramIcon"
            >
              <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"></path>
            </svg>
            <svg
              className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv"
              focusable="false"
              aria-hidden="true"
              viewBox="0 0 24 24"
              data-testid="LinkedInIcon"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
            </svg>
          </div>
        </div>
      </footer>
    </div>
  );
}
