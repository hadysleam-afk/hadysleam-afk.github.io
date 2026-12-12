const B = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Content: Hady Sleam portfolio (EN/AR via data-en / data-ar attributes, swapped by <Behavior />)
export default function Work() {
  return (
    <>
<section id="work" style={{ paddingTop: 40 }}>
  <div className="wrap">
    <div className="label rv" data-en="Selected Work" data-ar="أعمال مختارة">Selected Work</div>
    <h2 className="rv" data-en="The builds." data-ar="المشاريع.">The builds.</h2>
    <p className="sec-sub rv" data-en="Selected projects. Public code links to GitHub. Anything that is a demo, or uses demo data, says so." data-ar="مشاريع مختارة. اللي كوده منشور عليه لينك GitHub. وأي حاجة ديمو أو بتستخدم بيانات تجريبية مكتوب عليها كده بوضوح.">Selected projects. Public code links to GitHub. Anything that is a demo, or uses demo data, says so.</p>

    <article className="proj rv">
      <div className="proj-media slider" id="slider">
        <div className="bar" dir="ltr"><span /><span /><span /><em id="slideCap">SolarMind &middot; analytics</em></div>
        <div className="slides">
          <img className="on" src={`${B}/images/solarmind-analytics.jpg`} alt="SolarMind analytics dashboard" data-cap="SolarMind · analytics" width="1120" height="668" />
          <img src={`${B}/images/solarmind-physics.jpg`} alt="SolarMind physics lab" data-cap="SolarMind · physics lab" width="1150" height="655" loading="lazy" />
          <img src={`${B}/images/solarmind-studio.jpg`} alt="SolarMind studio view" data-cap="SolarMind · AI inspection" width="1096" height="674" loading="lazy" />
        </div>
        <div className="dots" id="dots"><button aria-label="1" className="on" /><button aria-label="2" /><button aria-label="3" /></div>
      </div>
      <div className="proj-body">
        <span className="tag" data-en="Full-stack demo · Flagship" data-ar="فل ستاك ديمو · المشروع الرئيسي">Full-stack demo &middot; Flagship</span>
        <h3>SolarMind</h3>
        <p data-en="Solar-panel monitoring and inspection platform: AI surface-defect classification, panel-condition charts, inspection summaries, service health and full API documentation, backed by a real database." data-ar="منصة لمتابعة وفحص الألواح الشمسية: تصنيف عيوب السطح بالذكاء الاصطناعي، رسوم بيانية لحالة الألواح، ملخصات فحص، صحة الخدمات وتوثيق API كامل، مبنية على قاعدة بيانات حقيقية.">Solar-panel monitoring and inspection platform: AI surface-defect classification, panel-condition charts, inspection summaries, service health and full API documentation, backed by a real database.</p>
        <div className="note" data-en="DEMO DATA: telemetry is simulated. The AI vision pipeline is real PyTorch (ResNet-50 / EfficientNet); when model weights are absent it runs in a clearly labeled mock mode." data-ar="بيانات تجريبية: القراءات محاكاة. خط الذكاء الاصطناعي حقيقي بـPyTorch (ResNet-50 / EfficientNet)، ولما أوزان الموديل مش موجودة بيشتغل في وضع تجريبي معلّن.">DEMO DATA: telemetry is simulated. The AI vision pipeline is real PyTorch (ResNet-50 / EfficientNet); when model weights are absent it runs in a clearly labeled mock mode.</div>
        <div className="stack"><span>Full-stack</span><span>Database</span><span>REST API</span><span>Dashboard</span></div>
        <a className="proj-link" href="https://github.com/hadysleam-afk/SolarMind" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
      </div>
    </article>

    <div className="flow-wrap rv"><div className="label" data-en="What SolarMind includes" data-ar="إيه اللي في SolarMind">What SolarMind includes</div><ol className="flow"><li className="rv" style={{ "--k": "0" } as React.CSSProperties}><b data-en="Data" data-ar="بيانات">Data</b><h4 data-en="Simulated telemetry" data-ar="تليمتري محاكى">Simulated telemetry</h4><p data-en="Demo data. The panel readings are simulated, and the page says so." data-ar="بيانات ديمو. قراءات الألواح محاكاة، والصفحة بتقول كده.">Demo data. The panel readings are simulated, and the page says so.</p></li><li className="rv" style={{ "--k": "1" } as React.CSSProperties}><b data-en="Backend" data-ar="باك إند">Backend</b><h4 data-en="Database and API" data-ar="قاعدة بيانات وAPI">Database and API</h4><p data-en="A real database behind a documented REST API." data-ar="قاعدة بيانات حقيقية ورا REST API متوثّق.">A real database behind a documented REST API.</p></li><li className="rv" style={{ "--k": "2" } as React.CSSProperties}><b data-en="AI" data-ar="ذكاء اصطناعي">AI</b><h4 data-en="Defect classification" data-ar="تصنيف العيوب">Defect classification</h4><p data-en="Surface-defect classification in PyTorch (ResNet-50 / EfficientNet). Without model weights it runs in a labeled mock mode." data-ar="تصنيف عيوب السطح بـPyTorch (ResNet-50 / EfficientNet). من غير أوزان الموديل بيشتغل في وضع mock متعلّم.">Surface-defect classification in PyTorch (ResNet-50 / EfficientNet). Without model weights it runs in a labeled mock mode.</p></li><li className="rv" style={{ "--k": "3" } as React.CSSProperties}><b data-en="Interface" data-ar="واجهة">Interface</b><h4 data-en="Dashboard" data-ar="داشبورد">Dashboard</h4><p data-en="Panel-condition charts, inspection summaries and service health on top." data-ar="رسوم حالة الألواح وملخصات الفحص وحالة الخدمات.">Panel-condition charts, inspection summaries and service health on top.</p></li></ol></div>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>bubbles &middot; live demo</em></div><img src={`${B}/images/bubbles.jpg`} alt="Bubbles carpet laundry management dashboard" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Full-stack · Live demo" data-ar="فل ستاك · ديمو شغال">Full-stack &middot; Live demo</span>
        <h3 data-en="Bubbles — carpet laundry management" data-ar="بابلز — إدارة مغسلة سجاد">Bubbles &mdash; carpet laundry management</h3>
        <p data-en="A carpet, rug and curtain laundry system built for a real shop: order intake with area-based pricing and delivery fees, a seven-stage pipeline from inspection to ready, A5 receipts, partial payments and receivables with overdue tracking, expenses, inventory, daily takings reports, and separate owner and reception roles. Records are append-only, so a correction is a logged entry and never a deletion." data-ar="نظام إدارة مغسلة سجاد وموكيت وستائر لمغسلة حقيقية: استقبال الطلب بحساب المساحة ورسوم التوصيل، مراحل التنفيذ من الفحص لحد الجاهز، إيصال A5، دفعات جزئية ومستحقات مع تتبع التأخير، مصروفات ومخزون وتقرير تحصيل يومي، وصلاحيات منفصلة للمالك والاستقبال. مفيش حذف خالص: أي تصحيح بيتسجل بحركة.">A carpet, rug and curtain laundry system built for a real shop: order intake with area-based pricing and delivery fees, a seven-stage pipeline from inspection to ready, A5 receipts, partial payments and receivables with overdue tracking, expenses, inventory, daily takings reports, and separate owner and reception roles. Records are append-only, so a correction is a logged entry and never a deletion.</p>
        <div className="note" data-en="DEMO DATA: the public demo runs on sample orders and customers, and is reset to that sample data. The shop's source code stays private until the owner decides." data-ar="بيانات تجريبية: الديمو العام شغال على طلبات وعملاء تجريبيين، وبيترجع لنفس البيانات التجريبية. كود النظام نفسه مش منشور لحد ما صاحب المغسلة يقرر.">DEMO DATA: the public demo runs on sample orders and customers, and is reset to that sample data. The shop&apos;s source code stays private until the owner decides.</div>
        <div className="stack"><span>React</span><span>TypeScript</span><span>Hono</span><span>Cloudflare Workers</span><span>D1</span><span>RTL</span></div>
        <a className="proj-link" href="https://bubbles-demo.hadysleam.workers.dev" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>hady-store-bot &middot; demo</em></div><img src={`${B}/images/whatsapp-bot.jpg`} alt="WhatsApp store assistant demo chat" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Backend · Demo" data-ar="باك إند · ديمو">Backend &middot; Demo</span>
        <h3 data-en="WhatsApp Store Assistant" data-ar="مساعد متجر على واتساب">WhatsApp Store Assistant</h3>
        <p data-en="Arabic WhatsApp bot for online stores: it answers greetings, lists products and prices, builds an order, takes the delivery address, confirms with an order number and tracks order status." data-ar="بوت واتساب بالعربي لمتاجر الإنترنت: بيرد على التحية، يعرض المنتجات والأسعار، يبني الطلب ويأخذ العنوان ويأكده برقم طلب ويتتبع حالته.">Arabic WhatsApp bot for online stores: it answers greetings, lists products and prices, builds an order, takes the delivery address, confirms with an order number and tracks order status.</p>
        <div className="note" data-en="DEMO: the chat runs on a simulated WhatsApp channel with sample products. The Meta WhatsApp Cloud API adapter is written but not connected to a live account." data-ar="ديمو: المحادثة بتشتغل على قناة واتساب محاكاة ببيانات منتجات تجريبية. كود الربط مع Meta WhatsApp Cloud API مكتوب لكنه مش موصول بحساب حقيقي.">DEMO: the chat runs on a simulated WhatsApp channel with sample products. The Meta WhatsApp Cloud API adapter is written but not connected to a live account.</div>
        <div className="stack"><span>Node.js</span><span>Express</span><span>WhatsApp Cloud API</span></div>
        <a className="proj-link" href="https://github.com/hadysleam-afk/hady-store-bot" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
        <a className="proj-link" href="https://youtu.be/S5Z7acdQM4k" target="_blank" rel="noopener" data-en="Watch the demo video →" data-ar="شوف فيديو الديمو ←">Watch the demo video &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "833/528" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>community-platform &middot; local demo</em></div><img src={`${B}/images/reddit-home.jpg`} alt="Reddit-style community app" width="833" height="528" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Full-stack web app" data-ar="تطبيق ويب فل ستاك">Full-stack web app</span>
        <h3 data-en="Community Platform" data-ar="منصة مجتمعات">Community Platform</h3>
        <p data-en="A Reddit-style community application with authentication, communities, text and image posts, comments, likes and user profiles, built on Laravel with policy-based authorization." data-ar="تطبيق مجتمعات بأسلوب Reddit فيه تسجيل دخول ومجتمعات وبوستات نصية وبالصور وتعليقات ولايكات وبروفايلات، مبني بـLaravel مع صلاحيات مبنية على policies.">A Reddit-style community application with authentication, communities, text and image posts, comments, likes and user profiles, built on Laravel with policy-based authorization.</p>
        <div className="note" data-en="PUBLIC REPO: the code is on GitHub. The app itself is a local demo, not deployed." data-ar="ريبو عام: الكود متاح على GitHub. التطبيق نفسه ديمو محلي مش منشور.">PUBLIC REPO: the code is on GitHub. The app itself is a local demo, not deployed.</div>
        <div className="stack"><span>PHP</span><span>Laravel</span><span>Blade</span><span>SQL</span></div>
        <a className="proj-link" href="https://github.com/hadysleam-afk/mini-reddit" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
      </div>
    </article>

    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>pharmacare &middot; live demo</em></div><img src={`${B}/images/pharmacare.jpg`} alt="PharmaCare pharmacy dashboard" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Full-stack · Live demo" data-ar="فل ستاك · ديمو شغال">Full-stack &middot; Live demo</span>
        <h3 data-en="PharmaCare — pharmacy inventory & POS" data-ar="PharmaCare — إدارة صيدلية ونقطة بيع">PharmaCare &mdash; pharmacy inventory &amp; POS</h3>
        <p data-en="Pharmacy management: stock by batch with expiry dates, FEFO selling, point of sale with barcode entry, returns, customers, suppliers, purchase invoices, sales reports with CSV export, and admin/seller roles with hashed passwords. Node.js + SQLite with zero npm dependencies and 16 automated tests." data-ar="نظام إدارة صيدلية: مخزون بتشغيلات وصلاحية، بيع بالأقدم صلاحية أولًا، نقطة بيع بالباركود، مرتجعات، عملاء وموردون وفواتير مشتريات، تقارير مبيعات وتصدير Excel، وصلاحيات مدير وبائع. Node.js + SQLite بدون مكتبات خارجية و16 اختبار آلي.">Pharmacy management: stock by batch with expiry dates, FEFO selling, point of sale with barcode entry, returns, customers, suppliers, purchase invoices, sales reports with CSV export, and admin/seller roles with hashed passwords. Node.js + SQLite with zero npm dependencies and 16 automated tests.</p>
        <div className="note" data-en="DEMO DATA: the live demo runs on made-up medicines, prices and sales, with a public demo login. Nothing in it is a real pharmacy's record." data-ar="بيانات تجريبية: الديمو شغال على أدوية وأسعار ومبيعات وهمية، وبدخول تجريبي عام. مفيش أي بيانات صيدلية حقيقية.">DEMO DATA: the live demo runs on made-up medicines, prices and sales, with a public demo login. Nothing in it is a real pharmacy&apos;s record.</div>
        <div className="stack"><span>Node.js</span><span>SQLite</span><span>REST API</span><span>RTL</span></div>
        <a className="proj-link" href="https://pharmacare-bl0s.onrender.com" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
        <a className="proj-link" href="https://github.com/hadysleam-afk/pharmacare" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>qawem &middot; live demo</em></div><img src={`${B}/images/qawem.jpg`} alt="Qawem Arabic weekly planner" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="PWA · Live demo" data-ar="PWA · ديمو شغال">PWA &middot; Live demo</span>
        <h3 data-en="Qawem — Arabic weekly planner" data-ar="قاوم — مخطط أسبوعي عربي">Qawem &mdash; Arabic weekly planner</h3>
        <p data-en="Installable Arabic-first weekly planner: accounts and sessions, each user's week saved on the server, offline use after the first visit, day templates and habit suggestions, and light and dark mode. Node.js and vanilla JavaScript, no frontend framework." data-ar="مخطط أسبوعي عربي بيتثبّت على الموبايل: حساب ودخول، خطة كل مستخدم محفوظة على السيرفر، شغل أوفلاين بعد أول زيارة، قوالب يوم واقتراحات ثوابت، ووضع ليلي ونهاري. Node.js وJavaScript من غير أي framework.">Installable Arabic-first weekly planner: accounts and sessions, each user&apos;s week saved on the server, offline use after the first visit, day templates and habit suggestions, and light and dark mode. Node.js and vanilla JavaScript, no frontend framework.</p>
        <div className="note" data-en="DEMO: the live copy starts empty. Create an account and your own week is saved to it; no real user data is shown." data-ar="ديمو: النسخة المنشورة بتبدأ فاضية. اعمل حساب وخطتك بتتحفظ عليه، ومفيش بيانات مستخدمين حقيقية معروضة.">DEMO: the live copy starts empty. Create an account and your own week is saved to it; no real user data is shown.</div>
        <div className="stack"><span>Node.js</span><span>PostgreSQL</span><span>PWA</span><span>RTL</span></div>
        <a className="proj-link" href="https://qawem-main.pages.dev" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
        <a className="proj-link" href="https://github.com/hadysleam-afk/qawem" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
        <a className="proj-link" href="https://youtu.be/En9FkoGs53M" target="_blank" rel="noopener" data-en="Watch the launch video →" data-ar="شوف فيديو الإطلاق ←">Watch the launch video &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>qawem-bgad &middot; live demo</em></div><img src={`${B}/images/qawem-bgad.jpg`} alt="Qawem Bgad Quran memorization tracker" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Web app · Live demo" data-ar="تطبيق ويب · ديمو شغال">Web app &middot; Live demo</span>
        <h3 data-en="Qawem Bgad — Quran memorization tracker" data-ar="قاوم بجد — مصحف الحفظ والتقييم">Qawem Bgad &mdash; Quran memorization tracker</h3>
        <p data-en="A Quran memorization tracker: all 114 surahs shown as their Madani mushaf page images (604 pages). Every page gets a 1-10 mastery rating — a 10 locks the page as fully memorized, and any page under 8 can carry a review note. The dashboard tracks the memorized share of the whole Quran with its ajzaa equivalent and resumes where you stopped. React front end, plain Node.js server (node:sqlite, no npm dependencies) serving and caching the images." data-ar="مصحف للحفظ: كل السور الـ114 بصور صفحاتها من مصحف المدينة (604 صفحة). كل صفحة ليها تقييم إتقان من 1 لـ10 — العشرة بتقفل الصفحة كمتقنة تمامًا، وأي صفحة أقل من 8 ممكن يتضاف ليها ملاحظة مراجعة. الصفحة الرئيسية بتحسب نسبة ما اتحفظ من القرآن كله بما يعادلها بالأجزاء، وبتكمّل من حيث ما وقفت. واجهة React وسيرفر Node.js خالص (node:sqlite، من غير مكتبات خارجية) بيقدّم الصور ويخزنها مؤقتًا.">A Quran memorization tracker: all 114 surahs shown as their Madani mushaf page images (604 pages). Every page gets a 1-10 mastery rating &mdash; a 10 locks the page as fully memorized, and any page under 8 can carry a review note. The dashboard tracks the memorized share of the whole Quran with its ajzaa equivalent and resumes where you stopped. React front end, plain Node.js server (node:sqlite, no npm dependencies) serving and caching the images.</p>
        <div className="note" data-en="PRIVATE BY DESIGN: ratings are stored on the visitor's own device. The server never reads or writes anyone's progress; moving between devices is done with a JSON backup the user exports themselves." data-ar="خصوصية بالتصميم: التقييمات بتتحفظ على جهاز الزائر نفسه. السيرفر مبيقراش ولا بيكتب تقدم حد؛ والنقل بين الأجهزة بيتم بنسخة JSON المستخدم بيصدّرها بنفسه.">PRIVATE BY DESIGN: ratings are stored on the visitor&apos;s own device. The server never reads or writes anyone&apos;s progress; moving between devices is done with a JSON backup the user exports themselves.</div>
        <div className="stack"><span>React</span><span>Node.js</span><span>SQLite</span><span>RTL</span></div>
        <a className="proj-link" href="https://qawem-bgad.pages.dev" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
        <a className="proj-link" href="https://github.com/hadysleam-afk/mutqan" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>meena &middot; live demo</em></div><img src={`${B}/images/meena.jpg`} alt="Meena port and container management, customs compliance check" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Full-stack · Live demo" data-ar="فل ستاك · ديمو شغال">Full-stack &middot; Live demo</span>
        <h3 data-en="Meena — port and container management" data-ar="مِينا — إدارة الموانئ والسفن والحاويات">Meena &mdash; port and container management</h3>
        <p data-en="Port, vessel, container and cargo management for Egypt, with a first-pass check for prohibited and restricted imports (for example drones and birds of prey) that puts flagged containers on customs hold. Customs officer decisions are kept in an append-only log, shipping agents only see their own containers, and PostgreSQL Row Level Security is enabled on every table. React, Node.js gateway and FastAPI, with 36 automated tests." data-ar="نظام لإدارة الموانئ والسفن والحاويات والبضائع في مصر، مع فحص أولي للبضائع الممنوعة والمقيّدة (زي الدرون والطيور الجارحة) بيحوّل الحاويات المشبوهة لحجز جمارك. قرارات ضابط الجمارك في سجل لا يُعدَّل، والوكيل الملاحي بيشوف حاوياته بس، وRow Level Security مفعّل على كل جداول PostgreSQL. React وNode.js وFastAPI و36 اختبار آلي.">Port, vessel, container and cargo management for Egypt, with a first-pass check for prohibited and restricted imports (for example drones and birds of prey) that puts flagged containers on customs hold. Customs officer decisions are kept in an append-only log, shipping agents only see their own containers, and PostgreSQL Row Level Security is enabled on every table. React, Node.js gateway and FastAPI, with 36 automated tests.</p>
        <div className="note" data-en="DEMO DATA: all containers and import rules are sample data and unverified. They are not official and were not reviewed by Egyptian Customs. There are no real users. The free host sleeps when idle, so the first load can take about a minute." data-ar="بيانات تجريبية: كل الحاويات وقواعد الاستيراد عينات غير رسمية وغير موثّقة، ولم تراجعها الجمارك المصرية. مفيش مستخدمين حقيقيين. الاستضافة المجانية بتنام لما مفيش استخدام، فأول فتح ممكن ياخد حوالي دقيقة.">DEMO DATA: all containers and import rules are sample data and unverified. They are not official and were not reviewed by Egyptian Customs. There are no real users. The free host sleeps when idle, so the first load can take about a minute.</div>
        <div className="stack"><span>React</span><span>Node.js</span><span>FastAPI</span><span>PostgreSQL</span><span>RLS</span></div>
        <a className="proj-link" href="https://meena-port.onrender.com" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
        <a className="proj-link" href="https://github.com/hadysleam-afk/meena-port" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
        <a className="proj-link" href="https://youtu.be/S7TgUAPSZpM" target="_blank" rel="noopener" data-en="Watch the demo video →" data-ar="شوف فيديو الديمو ←">Watch the demo video &rarr;</a>
      </div>
    </article>
    <article className="proj rv">
      <div className="proj-media framed"><div className="shot" style={{ "--ar": "1280/720" } as React.CSSProperties}><div className="bar" dir="ltr"><span /><span /><span /><em>expiry-tracker &middot; live demo</em></div><img src={`${B}/images/expiry-tracker.jpg`} alt="Expiry tracker for pharmacy and grocery stock" width="1280" height="720" loading="lazy" /></div></div>
      <div className="proj-body">
        <span className="tag" data-en="Tool · Live demo" data-ar="أداة · ديمو شغال">Tool &middot; Live demo</span>
        <h3 data-en="Expiry Tracker — medicine and stock expiry" data-ar="متابعة الصلاحيات — صلاحية الأدوية والمخزون">Expiry Tracker &mdash; medicine &amp; stock expiry</h3>
        <p data-en="An Arabic expiry and stock tracker for pharmacies and groceries: colour-coded expiry status (expired, under 30 days, under 90 days), search by name or barcode, and a return list auto-grouped per supplier. Plain Node.js with no dependencies and a vanilla JS front end." data-ar="أداة عربية لمتابعة صلاحية ومخزون الصيدليات والبقالة: حالة الصلاحية ملوّنة (منتهي، أقل من 30 يوم، أقل من 90 يوم)، وبحث بالاسم أو الباركود، وقايمة مرتجعات متجمعة تلقائيًا حسب المورد. Node.js خالص من غير مكتبات وواجهة JavaScript عادية.">An Arabic expiry and stock tracker for pharmacies and groceries: colour-coded expiry status (expired, under 30 days, under 90 days), search by name or barcode, and a return list auto-grouped per supplier. Plain Node.js with no dependencies and a vanilla JS front end.</p>
        <div className="note" data-en="DEMO DATA: every medicine, price and quantity is sample data, not a real pharmacy's records. The free host sleeps when idle, so the first load can take about a minute." data-ar="بيانات تجريبية: كل الأدوية والأسعار والكميات عينات، مش سجلات صيدلية حقيقية. الاستضافة المجانية بتنام لما مفيش استخدام، فأول فتح ممكن ياخد حوالي دقيقة.">DEMO DATA: every medicine, price and quantity is sample data, not a real pharmacy&apos;s records. The free host sleeps when idle, so the first load can take about a minute.</div>
        <div className="stack"><span>Node.js</span><span>Vanilla JS</span><span>RTL</span></div>
        <a className="proj-link" href="https://salahiyat-expiry.onrender.com" target="_blank" rel="noopener" data-en="Open the live demo →" data-ar="افتح الديمو ←">Open the live demo &rarr;</a>
        <a className="proj-link" href="https://github.com/hadysleam-afk/expiry-tracker" target="_blank" rel="noopener" data-en="View on GitHub →" data-ar="شوفه على GitHub ←">View on GitHub &rarr;</a>
      </div>
    </article>
    <div className="mini-grid">
      <article className="mini rv">
        <div className="mini-media" style={{ "--bg": `url(${B}/images/coffee.jpg)`, "--ar": "1269/936" } as React.CSSProperties}><img src={`${B}/images/coffee.jpg`} alt="Coffee website" width="1269" height="936" loading="lazy" /></div>
        <div className="mini-in">
          <span className="tag" data-en="UI project" data-ar="مشروع واجهة">UI project</span>
          <h4 data-en="Coffee Website" data-ar="موقع قهوة">Coffee Website</h4>
          <p data-en="A coffee business site built around clear product presentation and a warm visual style." data-ar="موقع لبراند قهوة مبني على عرض واضح للمنتج وستايل دافي.">A coffee business site built around clear product presentation and a warm visual style.</p>
          <div className="stack"><span>HTML</span><span>CSS</span><span>JS</span></div>
        </div>
      </article>
      <article className="mini rv">
        <div className="mini-media" style={{ "--bg": `url(${B}/images/student.jpg)`, "--ar": "1400/717" } as React.CSSProperties}><img src={`${B}/images/student.jpg`} alt="Student dashboard" width="1400" height="717" loading="lazy" /></div>
        <div className="mini-in">
          <span className="tag" data-en="UI project · Sample data" data-ar="مشروع واجهة · بيانات تجريبية">UI project &middot; Sample data</span>
          <h4 data-en="Student Dashboard" data-ar="لوحة إدارة طلاب">Student Dashboard</h4>
          <p data-en="A student-management dashboard interface with summary cards and data views." data-ar="واجهة لوحة تحكم لإدارة الطلاب فيها كروت ملخصات وعروض بيانات.">A student-management dashboard interface with summary cards and data views.</p>
          <div className="stack"><span>HTML</span><span>CSS</span><span>JS</span></div>
        </div>
      </article>
    </div>
  </div>
</section>

<section id="video" style={{ paddingTop: 40 }}>
  <div className="wrap">
    <div className="label rv" data-en="Portfolio Video" data-ar="فيديو البورتفوليو">Portfolio Video</div>
    <h2 className="rv" data-en="Watch the walkthrough." data-ar="شاهد الشرح.">Watch the walkthrough.</h2>
    <p className="sec-sub rv" data-en="A short video tour of this portfolio and the projects in it: a Node.js, Laravel and SQL backend developer's work, with the demo projects labeled as demos." data-ar="فيديو قصير بيعرض البورتفوليو والمشاريع اللي فيه: شغل مطور باك إند بـNode.js وLaravel وSQL، والمشاريع التجريبية مكتوب عليها إنها ديمو.">A short video tour of this portfolio and the projects in it: a Node.js, Laravel and SQL backend developer&apos;s work, with the demo projects labeled as demos.</p>
    <a className="rv" href="https://youtu.be/kS8rEJpXIxM" target="_blank" rel="noopener" aria-label="Watch the portfolio walkthrough on YouTube" style={{ display: "block", position: "relative", width: "100%", maxWidth: 900, margin: "24px auto 0", border: "1px solid var(--line)", background: "#000", lineHeight: 0 }}>
      <img src={`${B}/images/youtube-portfolio.jpg`} alt="Hady Sleam portfolio walkthrough video on YouTube" width="1280" height="720" style={{ width: "100%", height: "auto", display: "block", opacity: 0.9 }} />
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ width: 78, height: 78, borderRadius: "50%", background: "rgba(255,255,255,0.93)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 34px rgba(0,0,0,0.5)" }}>
          <span style={{ width: 0, height: 0, borderTop: "15px solid transparent", borderBottom: "15px solid transparent", borderLeft: "24px solid #e11d2e", marginLeft: 6 }} />
        </span>
      </span>
    </a>
    <p className="sec-sub rv" style={{ textAlign: "center", display: "flex", gap: 22, justifyContent: "center", flexWrap: "wrap" }}><a className="proj-link" href="https://youtu.be/kS8rEJpXIxM" target="_blank" rel="noopener" data-en="Open this video on YouTube →" data-ar="افتح الفيديو على يوتيوب ←">Open this video on YouTube &rarr;</a><a className="proj-link" href="https://www.youtube.com/@HadyBuilds" target="_blank" rel="noopener" data-en="All project videos: @HadyBuilds →" data-ar="كل فيديوهات المشاريع: ‎@HadyBuilds ←">All project videos: @HadyBuilds &rarr;</a></p>
  </div>
</section>

    </>
  );
}
