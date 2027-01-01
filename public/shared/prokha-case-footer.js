(() => {
  (() => {
    const footer = document.querySelector(".prokha-shared-footer");
    if (!footer) return;
    const root = document.documentElement, button = footer.querySelector(".theme-toggle");
    const system = matchMedia("(prefers-color-scheme: dark)");
    if (document.querySelector('meta[name="prokha-case-theme-fallback"]')) root.setAttribute("data-prokha-footer-theme-fallback", "");
    const reflect = () => {
      const dark = root.dataset.theme === "dark";
      button?.setAttribute("aria-pressed", String(dark));
      button?.setAttribute("aria-label", dark ? "Helles Farbschema" : "Dunkles Farbschema");
      button?.setAttribute("title", dark ? "Helles Farbschema" : "Dunkles Farbschema");
    };
    const apply = (dark, persist = false) => {
      const t = dark ? "dark" : "light";
      const choice = document.querySelector('[data-theme-choice="' + t + '"]');
      if (choice && root.dataset.theme !== t && choice instanceof HTMLElement) choice.click();
      root.dataset.theme = t;
      if (persist) try {
        localStorage.setItem("prokha-theme", t);
        localStorage.setItem("prokha-theme-system", system.matches ? "dark" : "light");
      } catch {
      }
      reflect();
    };
    let saved = null;
    try {
      const expected = system.matches ? "dark" : "light";
      if (localStorage.getItem("prokha-theme-system") === expected) saved = localStorage.getItem("prokha-theme");
    } catch {
    }
    apply(saved === "dark" || saved === "light" ? saved === "dark" : system.matches);
    button?.addEventListener("click", () => {
      apply(root.dataset.theme !== "dark", true);
      if (location.hash) history.replaceState(history.state,"",location.pathname+location.search);
      window.scrollTo({top:0,left:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      document.querySelector(".site-header a, .case-global-header a")?.focus({preventScroll:true});
    });
    system.addEventListener("change", () => {
      try {
        localStorage.removeItem("prokha-theme");
        localStorage.removeItem("prokha-theme-system");
      } catch {
      }
      apply(system.matches);
    });
    new MutationObserver(reflect).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    {
      const mode = window.matchMedia("(min-width:1051px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
      const bind = (area, button2, origin) => {
        if (!area || !button2 || !origin) return;
        const reset = () => {
          button2.style.removeProperty("--mag-x");
          button2.style.removeProperty("--mag-y");
        };
        area.addEventListener("pointermove", (e) => {
          if (!mode.matches || e.pointerType !== "mouse" || button2.matches(":focus-visible")) {
            reset();
            return;
          }
          const r = origin.getBoundingClientRect();
          const x = r.left + button2.offsetLeft + button2.offsetWidth / 2, y = r.top + button2.offsetTop + button2.offsetHeight / 2;
          const dx = e.clientX - x, dy = e.clientY - y, edgeX = Math.max(0, Math.abs(dx) - button2.offsetWidth / 2), edgeY = Math.max(0, Math.abs(dy) - button2.offsetHeight / 2);
          const strength = Math.max(0, 1 - Math.hypot(edgeX, edgeY) / 76) ** 2;
          button2.style.setProperty("--mag-x", Math.max(-10, Math.min(10, dx * 0.14 * strength)) + "px");
          button2.style.setProperty("--mag-y", Math.max(-6, Math.min(6, dy * 0.2 * strength)) + "px");
        }, { passive: true });
        area.addEventListener("pointerleave", reset);
        mode.addEventListener("change", reset);
        button2.addEventListener("focus", reset);
        window.addEventListener("scroll", reset, { passive: true });
      };
      bind(document.querySelector(".contact-button"), document.querySelector(".contact-address"), document.querySelector(".contact-mail"));
    }
    for (const hero of document.querySelectorAll(".prokha-shared-footer")) {
      const contactField = hero.classList.contains("contact");
      const field = hero.querySelector("[data-hero-field]");
      const filaments = field ? Array.from(field.querySelectorAll("[data-field-line]")) : [];
      const horizontals = field ? Array.from(field.querySelectorAll("[data-grid-row]")) : [];
      if (hero && field && filaments.length) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
        const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
        let w = 1, h = 1, raf = 0, last = 0, phase = 0.7, inView = false;
        let tx = 0.78, ty = 0.35, px = 0.78, py = 0.35, targetForce = 0, force = 0, targetScroll = 0, scroll = 0;
        const render = () => {
          const narrow = w < 761, start = w * 0.035, span = w * 0.93, active = filaments.filter((_, i) => !narrow || i % 2 === 0);
          const top = h * 0.035, bottom = h * (contactField ? 0.97 : 0.815), dyGap = (bottom - top) / (horizontals.length - 1);
          const reach = Math.max(100, Math.min(190, w * 0.16));
          const point = (x, y) => {
            const dx = x - px * w, dy = y - py * h, r = Math.hypot(dx, dy), local = Math.exp(-((r / reach) ** 2));
            const repel = force * 0.72 * local;
            const breeze = narrow ? 3.1 : 6.5;
            const freeze = force * Math.exp(-((r / (reach * 1.12)) ** 4));
            const wind = breeze * (1 - freeze);
            const ripple = Math.sin(x * 6e-3 + y * 0.01 - phase) * wind + Math.sin(y * 0.013 - x * 3e-3 + phase * 0.65) * wind * 0.23;
            const drift = Math.cos(x * 5e-3 - y * 9e-3 - phase * 0.8) * wind * 0.65;
            return [x + dx * repel + ripple, y + dy * repel + drift - scroll * h * 0.055];
          };
          const path = (x1, y1, x2, y2) => {
            let d = "";
            const segments = Math.max(45, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 12));
            for (let j = 0; j <= segments; j++) {
              const v = j / segments, [x, y] = point(x1 + (x2 - x1) * v, y1 + (y2 - y1) * v);
              d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1) + " ";
            }
            return d;
          };
          active.forEach((line, i) => {
            const x = start + i * span / (active.length - 1);
            line.setAttribute("d", path(x, top, x, bottom));
          });
          horizontals.forEach((line, i) => {
            const y = top + i * dyGap;
            line.setAttribute("d", path(start, y, start + span, y));
          });
          field.style.opacity = String(contactField ? 1 : 1 - scroll * 0.65);
        };
        const measure = () => {
          w = Math.max(1, hero.clientWidth);
          h = Math.max(1, hero.clientHeight);
          field.setAttribute("viewBox", `0 0 ${w} ${h}`);
          render();
        };
        const readScroll = () => {
          targetScroll = clamp(-hero.getBoundingClientRect().top / h, 0, 1);
        };
        const stop = () => {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          last = 0;
        };
        const tick = (now) => {
          if (!inView || document.hidden || reduced.matches) {
            stop();
            return;
          }
          if (!last || now - last >= 35) {
            const dt = last ? Math.min(now - last, 80) : 35;
            last = now;
            const a = 1 - Math.exp(-dt / 280);
            px += (tx - px) * a;
            py += (ty - py) * a;
            force += (targetForce - force) * a;
            scroll += (targetScroll - scroll) * a;
            phase += dt * (w < 761 ? 32e-5 : 62e-5);
            render();
          }
          raf = requestAnimationFrame(tick);
        };
        const sync = () => {
          if (!inView || document.hidden || reduced.matches) {
            stop();
            render();
            return;
          }
          if (!raf) raf = requestAnimationFrame(tick);
        };
        const io = new IntersectionObserver((entries) => {
          inView = entries[0]?.isIntersecting ?? false;
          if (inView) readScroll();
          sync();
        }, { threshold: 0.02 });
        io.observe(hero);
        const ro = new ResizeObserver(() => {
          measure();
          readScroll();
          sync();
        });
        ro.observe(hero);
        hero.addEventListener("pointermove", (e) => {
          if (w < 761 || !fine.matches || reduced.matches || e.pointerType !== "mouse") return;
          const r = hero.getBoundingClientRect();
          tx = clamp((e.clientX - r.left) / w, 0, 1);
          ty = clamp((e.clientY - r.top) / h, 0, 1);
          targetForce = 1;
        }, { passive: true });
        hero.addEventListener("pointerleave", () => {
          targetForce = 0;
        });
        window.addEventListener("scroll", () => {
          if (inView && !reduced.matches) readScroll();
        }, { passive: true });
        document.addEventListener("visibilitychange", sync);
        reduced.addEventListener("change", () => {
          if (reduced.matches) {
            phase = 0.7;
            force = targetForce = 0;
            scroll = targetScroll = 0;
          }
          sync();
        });
        measure();
        readScroll();
        sync();
      }
    }
  })();
})();
