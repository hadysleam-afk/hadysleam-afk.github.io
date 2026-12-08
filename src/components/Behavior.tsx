"use client";

import { useEffect } from "react";

const EMAIL = "hadysleam@gmail.com";

// Page behaviour, ported from the live site: language switch, motion switch with
// GSAP scroll motion and Lenis smooth scrolling, mobile menu, copy-email, scroll progress.
export default function Behavior() {
  useEffect(() => {
    const e = document.documentElement;
    const cleanups: Array<() => void> = [];

    /* ---------- language ---------- */
    const langBtn = document.getElementById("langBtn");
    const applyLang = (t: string, persist = true) => {
      e.lang = t;
      e.dir = t === "ar" ? "rtl" : "ltr";
      if (persist) {
        try {
          localStorage.setItem("lang", t);
        } catch {}
      }
      document.querySelectorAll<HTMLElement>("[data-en][data-ar]").forEach((el) => {
        const v = el.getAttribute(t === "ar" ? "data-ar" : "data-en");
        if (v != null) {
          if (el.hasAttribute("data-html")) el.innerHTML = v;
          else el.textContent = v;
        }
      });
      if (langBtn) langBtn.textContent = t === "ar" ? "EN" : "عربي";
      const titleEl = document.querySelector<HTMLElement>("[data-title-en]");
      if (titleEl) {
        const v = titleEl.getAttribute(t === "ar" ? "data-title-ar" : "data-title-en");
        if (v) document.title = v;
      }
      window.dispatchEvent(new Event("resize"));
    };

    let storedLang: string | null = null;
    try {
      storedLang = localStorage.getItem("lang");
    } catch {}
    if (storedLang === "ar") applyLang("ar", false);
    else {
      e.lang = "en";
      e.dir = "ltr";
    }
    const toggleLang = () => applyLang(e.lang === "ar" ? "en" : "ar");
    langBtn?.addEventListener("click", toggleLang);
    cleanups.push(() => langBtn?.removeEventListener("click", toggleLang));

    /* ---------- mobile menu ---------- */
    const burger = document.getElementById("burger");
    const menu = document.getElementById("menu");
    const closeMenu = () => {
      document.body.classList.remove("menu-open");
      burger?.setAttribute("aria-expanded", "false");
    };
    const toggleMenu = () => {
      const open = document.body.classList.toggle("menu-open");
      burger?.setAttribute("aria-expanded", open ? "true" : "false");
    };
    burger?.addEventListener("click", toggleMenu);
    menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    cleanups.push(() => {
      burger?.removeEventListener("click", toggleMenu);
      window.removeEventListener("keydown", onKey);
    });

    /* ---------- copy email ---------- */
    const copyBtn = document.getElementById("copyBtn");
    const copyNote = document.getElementById("copyNote");
    const doCopy = async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = EMAIL;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyNote?.classList.add("on");
      window.setTimeout(() => copyNote?.classList.remove("on"), 1800);
    };
    copyBtn?.addEventListener("click", doCopy);
    cleanups.push(() => copyBtn?.removeEventListener("click", doCopy));

    /* ---------- nav state + scroll progress ---------- */
    const nav = document.getElementById("nav");
    const prog = document.getElementById("prog");
    const onScroll = () => {
      const y = window.scrollY;
      nav?.classList.toggle("on", y > 24);
      if (prog) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    /* ---------- motion ---------- */
    const motionBtn = document.getElementById("motionBtn");
    /* eslint-disable @typescript-eslint/no-explicit-any */
    let gsapLib: any = null;
    let stLib: any = null;
    let lenis: any = null;
    let ctx: any = null;
    let ticker: any = null;
    let alive = false;
    let gen = 0;

    const disableMotion = () => {
      gen += 1;
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      if (stLib) {
        stLib.getAll().forEach((t: any) => t.kill());
        stLib.clearScrollMemory();
      }
      if (gsapLib && ticker) gsapLib.ticker.remove(ticker);
      ticker = null;
      if (gsapLib) {
        gsapLib.globalTimeline.clear();
        gsapLib.set(
          ".hero-name .line-in, .hero .hi, .hero-right, .stats .stat, [data-rv], .portrait img",
          { clearProps: "all" }
        );
      }
      lenis?.destroy();
      lenis = null;
      alive = false;
      e.classList.add("no-anim");
      e.dataset.motion = "off";
      motionBtn?.setAttribute("aria-pressed", "false");
    };

    const enableMotion = async () => {
      const myGen = ++gen;
      if (e.dataset.motion === "off") {
        disableMotion();
        return;
      }
      let g: any, st: any, Lenis: any;
      try {
        const [gsapMod, stMod, lenisMod] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
        g = (gsapMod as any).gsap ?? (gsapMod as any).default;
        st = (stMod as any).ScrollTrigger ?? (stMod as any).default;
        Lenis = (lenisMod as any).default;
      } catch {
        alive = false;
        e.classList.add("no-anim");
        return;
      }
      if (!st || e.dataset.motion === "off" || myGen !== gen || alive) return;
      alive = true;
      gsapLib = g;
      stLib = st;
      g.registerPlugin(st);
      e.classList.remove("no-anim");
      motionBtn?.setAttribute("aria-pressed", "true");

      const l = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 1 });
      lenis = l;
      l.on("scroll", () => {
        st.update();
      });
      ticker = (time: number) => l.raf(time);
      g.ticker.add(ticker);

      ctx = g.context(() => {
        g.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 })
          .to(".hero-name .line-in", { y: 0, duration: 1.05, stagger: 0.08 })
          .to(".hero .hi", { opacity: 1, y: 0, duration: 0.75, stagger: 0.09 }, "-=0.75")
          .from(".hero-right", { opacity: 0, y: 26, duration: 0.9 }, "-=0.9")
          .from(".stats .stat", { opacity: 0, y: 16, duration: 0.6, stagger: 0.06 }, "-=0.6");

        g.utils.toArray("[data-rv]").forEach((el: any) => {
          g.from(el, {
            opacity: 0,
            y: 26,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        g.to(".portrait img", {
          yPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
      });
      st.refresh();
    };

    motionBtn?.setAttribute("aria-pressed", e.dataset.motion === "off" ? "false" : "true");
    enableMotion();

    const toggleMotion = () => {
      const next = e.dataset.motion === "off" ? "on" : "off";
      try {
        localStorage.setItem("motion", next);
      } catch {}
      if (next === "off") {
        disableMotion();
      } else {
        e.dataset.motion = "on";
        e.classList.remove("no-anim");
        motionBtn?.setAttribute("aria-pressed", "true");
        enableMotion();
      }
      window.dispatchEvent(new Event("motionchange"));
    };
    motionBtn?.addEventListener("click", toggleMotion);
    cleanups.push(() => motionBtn?.removeEventListener("click", toggleMotion));

    return () => {
      cleanups.forEach((fn) => fn());
      disableMotion();
    };
  }, []);

  return null;
}
