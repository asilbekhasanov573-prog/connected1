import { useRef, } from "react";
import '../css/style8.css'
import { Link } from 'react-router-dom'
export default function Koproq() {

  const scrollRef = useRef(null);
const scrollLeft = () => {
  scrollRef.current.scrollLeft -= 200;
};

const scrollRight = () => {
  scrollRef.current.scrollLeft += 200;
};

  return (
    
    <div>
        <header className="header6000">
        <div className="header_div6011">
               <div className="header_diw6010">
                <svg id="svg6001" className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="MenuIcon"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg>
                <img src="https://connected.uz/assets/logo3.svg" alt="" />
               </div>
               <div className="header_diw6020">
                 <Link id='a1' to={"/etopish"}>Ekspert topish</Link>
                 <Link id='a2' to={"/ekspertbulish"}>Ekspert bo'lish</Link>
               </div>
               <div className="header_div6030">
               <svg id="icon6001" class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium mui-12b66l8" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="LanguageIcon"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56m2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"></path></svg>

                <Link to="/kirish" id='btn1' type="button" class="btn btn-outline-dark">Kirish</Link>
                <Link to="/royxat" id='btn2' type="button" class="btn btn-warning">Ro'yxatdan o'tish</Link>
              </div>
          </div>
          <div className="header_div6040">
          <div className="quote-left">
    <span className="label">Kun iqtibosi:</span>
    <span className="text">
      “Strategiya qalamda yoziladi, chunki hayot uni doim sayqallab o‘zgartiradi. - Aziz”
    </span>
  </div>

  <div className="quote-right">
    <span>👁 18.3K</span>
    <span>🤍 32</span>
    <span className="add">Qo‘shish</span>
  </div>
            </div>
        </header>
        <main className="main6000">
        <div className="search-wrapper">
      <input
        type="text"
        placeholder="Nima qidiryapsiz?"
        className="search-input"
      />
      <button className="search-btn">Izlash</button>
    </div>
           <div className='main_div6020'>
           <div className="slider-container">

<button onClick={scrollLeft} className="arrow-btn">
  {"<"}
</button>

<div className="slider" ref={scrollRef}>

  {/* SENING DIVLARING SHU YERDA BO'LADI */}

  <div className='div6001'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fbusiness.png&w=1920&q=75" alt="" />
                <h5>Biznes</h5>
              </div>
              <div className='div6002'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fstartup.png&w=1920&q=75" alt="" />
                <h5>Startup</h5>
              </div>
              <div className='div6003'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fventure.png&w=1920&q=75" alt="" />
                <h5>Venchur Fond</h5>
              </div>
              <div className='div6004'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fchannel.png&w=1920&q=75" alt="" />
                <h5>Marketing</h5>
              </div>
              <div className='div6005'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fprogramming.png&w=1920&q=75" alt="" />
                <h5>Dasturlash</h5>
              </div>
              <div className='div6006'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fteacher.png&w=1920&q=75" alt="" />
                <h5>Talim</h5>
              </div>
              <div className='div6007'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fmanager.png&w=1920&q=75" alt="" />
                <h5>Savdo</h5>
              </div>
              <div className='div6008'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Flang.png&w=1920&q=75" alt="" />
                <h5>Til urganish</h5>
              </div>
              <div className='div6009'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fstats.png&w=1920&q=75" alt="" />
                <h5>Moliya</h5>
              </div>
              <div className='div7009'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Ffintech.png&w=1920&q=75" alt="" />
                <h5>Fintex</h5>
              </div>
              <div className='div7010'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fdistro.png&w=1920&q=75" alt="" />
                <h5>Logistika</h5>
              </div>
               <div className="div7710">
              <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fpi.png&w=1920&q=75" alt="" />
                <h5>SHahsiy rivojlanish</h5>
               </div>
              <div className='div7012'>
                <img src="https://connected.uz/_next/image?url=%2Fassets%2Ftag%2Fba.png&w=1920&q=75" alt="" />
                <h5>Loyiha &amp; Analitika</h5>
              </div>

  {/* qolganlari ham shu yerda */}

</div>

<button onClick={scrollRight} className="arrow-btn">
  {">"}
</button>

</div>


               <div className='filtr_btn_div'>
              <button className="filter-btn">
              <svg className="MuiSvgIcon-root MuiSvgIcon-fontSizeSmall mui-1k33q06" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="TuneRoundedIcon"><path d="M3 18c0 .55.45 1 1 1h5v-2H4c-.55 0-1 .45-1 1M3 6c0 .55.45 1 1 1h9V5H4c-.55 0-1 .45-1 1m10 14v-1h7c.55 0 1-.45 1-1s-.45-1-1-1h-7v-1c0-.55-.45-1-1-1s-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1M7 10v1H4c-.55 0-1 .45-1 1s.45 1 1 1h3v1c0 .55.45 1 1 1s1-.45 1-1v-4c0-.55-.45-1-1-1s-1 .45-1 1m14 2c0-.55-.45-1-1-1h-9v2h9c.55 0 1-.45 1-1m-5-3c.55 0 1-.45 1-1V7h3c.55 0 1-.45 1-1s-.45-1-1-1h-3V4c0-.55-.45-1-1-1s-1 .45-1 1v4c0 .55.45 1 1 1"></path></svg>
                    <span>Filter</span>
                    <span className="badge">3</span>
                     </button>
                     </div></div>
                     <div className='main_div6030'>
                          {/* birinchi_div_birinchi_div_birinchi_div */}
                          <div className='diw1'>
                              <div className='expert_card1'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F385efd1f-82e5-41b3-9e4f-2c51dbfdc980-tniq.jpg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span>Top Ekspert</span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Laziz Adhamov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Biznes</span>
                                              <span className="tag">Startup</span>
                                            </div>
                                        <p className="desc">
                                          @Linko.uz & Dalatek <br /> hammuassisi | Ex-direktor @ SAP
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>  
                              <div className='expert_card2'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F971f9651-ec90-43cd-96f4-c9cfc317a733-photo_2025-03-11%252022.36.30.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span>Top Ekspert</span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Ozodbek Ulmasov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Startup</span>
                                              <span className="tag">biznes</span>
                                            </div>
                                        <p className="desc">
                                         Co-Founder @ MyTaxi, Express24, <br /> Workly | CTO at MyTaxi.uz
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card3'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F2c23ab54-26f9-49da-87e8-074dc6682a89-otabek.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span>Top Ekspert</span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Otabek Kurbanov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Fintex</span>
                                              <span className="tag">biznes</span>
                                            </div>
                                        <p className="desc">
                                         CEO &amp; Founder @ Alphacon | Ex-CCO Uzum, CLICK | Ex- Strategy...
                                        </p>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card4'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F91d16ee3-b93d-4444-b402-dbc76ba958ac-IMG_0882.JPG&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span>Top Ekspert</span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Sunnatillo Abduhakimov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Biznes</span>
                                              <span className="tag">Logistika &Distributsiya</span>
                                            </div>
                                        <p className="desc">
                                        HuntMe, Lucid Logistics <br /> Academy va Load Mode
                                        </p>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card5'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F7f7ad81a-df1f-4deb-82e5-a46e1f0bb899-photo_2025-11-17_21-41-28.jpg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span>Top Ekspert</span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Ahmad Nazarov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Savdo</span>
                                              <span className="tag">Psihalogiya</span>
                                              <span className="tag">Marketing</span>
                                            </div>
                                        <p className="desc">
                                         Co-Founder @ MyTaxi, Express24, <br /> Workly | CTO at MyTaxi.uz
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati     
                                          </button>
                                      </div>
                                    </div>
                              </div>
                          </div>
                          {/* ikkinchi_div_ikkinchi_div_ikkinchi_div */}
                          <div className='diw2'>
                              <div className='expert_card1'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F5fc6c232-92e5-499b-b158-02cfe3abb47c-photo_2025-12-01_21-40-54.jpg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Sardor Ahmedov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Dasturlash</span>
                                              <span className="tag">biznes</span>
                                              <span className="tag">marketing</span> 
                                            </div>
                                        <p className="desc">
                                          Texnalogiya sohasidagi <br /> tadbirkor, Mobil ilovalar,suniy... 
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>  
                              <div className='expert_card2'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2Fceb4be48-e8be-4604-a74d-cbd3e80dbafd-ju.jpg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Jahongir Ulmasov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Restoran</span>
                                              <span className="tag">Biznes</span>
                                            </div>
                                        <p className="desc">
                                        B&amp;B Coffee asoschisi va rahbari | <br /> Qahvaxona tarmoqlarini 
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card3'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2Fd7e3252e-53ea-40a7-9709-a38234bb77f4-9O6A0607.JPG&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Ravshan  Abduraimov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">biznes</span>
                                              <span className="tag">Restpran</span>
                                            </div>
                                        <p className="desc">
                                        CEO @ EVOS| Fast-food <br /> operatsiyalari, tarmoqlarni
                                        </p>
                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card4'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F819c2e6e-c4a4-4fb3-9e96-25b26336d213-h.jpg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Habibulla Sa'dulloyev</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Marketing</span>
                                              <span className="tag">Biznes</span>
                                            </div>
                                        <p className="desc">
                                        Proactive Marketing agentligi <br /> rahbari | Marketing va 
                                        </p>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card5'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F49018493-31a5-4b69-b066-ee1bc0328f5c-ls.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Ilohom Sobirov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Biznes</span>
                                              <span className="tag">loyiha & Analitika</span>
                                              <span className="tag">media</span>
                                            </div>
                                        <p className="desc">
                                        Sobiq Yandex Ads rahbari | ex <br /> Olcha.uz, Arba.uz, Bringo.uz |...
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                          </div>
                          {/* uchinchi_div_uchinchi_div_uchinchi_div */}
                          <div className='diw3'>
                          <div className='expert_card1'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F4f05fd6c-164f-4266-822a-3d42da8c89cc-shj.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Shohruh Jalilov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Biznes</span>
                                              <span className="tag">Marketing</span>
                                            </div>
                                        <p className="desc">
                                        CEO @ Wendy's Uzbekistan | Management | Business Retail |...
                                        </p>
                                      </div>
                                    </div>
                              </div>  
                              <div className='expert_card2'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F0cacf5f4-beea-4121-9961-ffb695a536b5-photo_2025-03-25%252011.44.25.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Samira Latipova</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                            <span className="tag">biznes</span> 
                                              <span className="tag">Startup</span>
                                              <span className='tag'>Loyiha &amp; Analitika</span>
                                            </div>
                                        <p className="desc">
                                        Founder | Community builder| Product manager | TechWomen...
                                        </p>

                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card3'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2Facc4eed9-383b-482f-8247-8fdbc9bdf8fd-1629738208681.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Fahriddin yusupov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">biznes</span>
                                              <span className="tag">startup</span>
                                              <span className="tag">Venchur Fond</span>
                                            </div>
                                        <p className="desc">
                                        Со-founder &amp; CEO @ Delever.uz |  ex-CEO @ Maxway | 10+ yillik...
                                        </p>
                                        <button className="guarantee">
                                        <svg
                                          id='svg7000'
                                          className="verified-icon"
                                          focusable="false"
                                          aria-hidden="true"
                                          viewBox="0 0 24 24"
                                        >
                                          <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"></path>
                                        </svg>
                                          Pulni qaytarish kafolati
                                        </button>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card4'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2Fc2d78339-796d-4a6e-89ab-b8ef3c8d8c87-IMG_B49F88D632B1-1.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Aleksandr Potapov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">Shahsiy riojlanish</span>
                                              <span className="tag">Immigratsiya</span>
                                            </div>
                                        <p className="desc">
                                        Product Lead @ BirBir | Ex-Sber, VTB | FinTech, Classifieds, E-...
                                        </p>
                                      </div>
                                    </div>
                              </div>
                              <div className='expert_card5'>
                              <div className="expert-card">
                                      <div className="image-wrapper">
                                        <img id='img12' src="https://connected.uz/_next/image?url=https%3A%2F%2Fconnecteduz.s3.eu-north-1.amazonaws.com%2F299b9810-17b1-4d21-9af0-86b165af4010-1667466027746.jpeg&w=1920&q=75" alt="Laziz Adhamov" />
                                        <div className="top-expert">
                                          <svg
                                            className="verified-star"
                                            focusable="false"
                                            aria-hidden="true"
                                            viewBox="0 0 24 24"
                                          >
                                            <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48z" />
                                          </svg>
                                          <span></span>
                                        </div>
                                      </div>

                                      <div className="content">
                                        <h3>Bobur Abdusamadov</h3>
                                            <div className='hira_suz_yonma_yon'>
                                            <p className='hira_suz1'>3&nbsp;012&nbsp;720 "som"</p>
                                            <p className="meta">· 30 daqiqa</p>
                                            </div>
                                            <div className="tags">
                                              <span className="tag">biznes</span>
                                              <span className="tag">Loyiha & Analitika</span>
                                            </div>
                                        <p className="desc">
                                        Enterprise Executive Uzum | ex- <br />Yandex | Sales Professional | E-...
                                        </p>
                                      </div>
                                    </div>
                              </div>
                          </div>
                     </div>
                     
        
           <div className='main_div6060'>
               <div className='orqa_div'>
               <ul className="pagination">
            <li className="page-arrow">
              ‹
            </li>
           </ul>
           <button className="page-btn">
              1
            </button>
            <button className="page-btn outline">
                2
              </button>
              <button className="page-btn outline">
                3
              </button>
              <button className="page-btn outline">
                4
              </button>
              <button className="page-btn outline">
                5
              </button>
              <div className="page-dots">
                …
              </div>
              <button className="arrow-btn">
                ›
              </button>
               </div>
           </div>
        </main>
        <footer className="footer6000">
        <div className='footer_div6010'>
            <h3>CONNECTED MChJ</h3>
            <a href="">+998 77 210 00 67</a>
          </div>
          <div className='footer_div6020'>
            <h4>Kompaniya</h4>
            <Link to={"/boglanish"}>Biz bilan bog‘lanish</Link>
            <Link to={"/mahfiylik"}>Maxfiylik siyosati</Link>
            <Link to={"/tolovqaytarish"}>To‘lov qaytarish</Link>
          </div>
          <div className='footer_div6030'>
            <h4>Ijtimoiy tarmoqlarimiz:</h4>
             <div className='footer_div6040'>
             <svg className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="InstagramIcon"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path></svg>
             <svg className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="TelegramIcon"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"></path></svg>
             <svg className="MuiSvgIcon-roott MuiSvgIcon-fontSizeMedium mui-vubbuv" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="LinkedInIcon"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path></svg>
             </div>
          </div>
        </footer>
    </div>
  )
}
