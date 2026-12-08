
export default function Nav() {
  return (
    <>
<header className="nav" id="nav"><div className="wrap nav-in"><a className="logo" href="#top" aria-label="Hady Sleam, back to top"><span className="sq" aria-hidden="true">H</span><span data-en="HADY." data-ar="هادي.">HADY.</span></a><nav className="nav-links" aria-label="Sections"><a href="#about" data-en="About" data-ar="عنّي">About</a><a href="#work" data-en="Work" data-ar="الشغل">Work</a><a href="#stack" data-en="Stack" data-ar="التقنيات">Stack</a><a href="#services" data-en="Services" data-ar="الخدمات">Services</a><a href="#contact" data-en="Contact" data-ar="التواصل">Contact</a></nav><span className="pill"><i className="dot" aria-hidden="true"></i><span data-en="Available for work" data-ar="متاح للشغل">Available for work</span></span><button className="tbtn" id="motionBtn" type="button" aria-pressed="true" aria-label="Motion effects"><span className="lbl" data-en="Motion" data-ar="الحركة">Motion</span><i className="sw" aria-hidden="true"></i></button><button className="tbtn" id="langBtn" type="button" aria-label="Switch language">عربي</button><a className="btn sm nav-cta" href="#contact" data-en="Start a project" data-ar="ابدأ مشروعك">Start a project</a><button className="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
    </>
  );
}
