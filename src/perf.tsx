import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/**
 * Three signals:
 *   lite — phones/small touch screens and modest hardware: no grain, backdrop blur, parallax,
 *          tilt or per-letter text. Entrance and ambient animations (transform/opacity) stay.
 *   calm — the visitor (or their system) asked for less movement; the Animation setting overrides the system.
 *   weak — calm, data-saver, very low-end hardware or a measured low frame rate:
 *          ambient loops stop too.
 * `bootScript` applies both (plus the saved language) before first paint, so nothing jumps.
 */
export const bootScript = `(function(){var d=document.documentElement;try{
var n=navigator,c=n.connection||{},mq=function(q){return window.matchMedia(q).matches};
var slow=false;try{slow=sessionStorage.getItem('weak')==='1'}catch(e){}
var pref=null;try{pref=localStorage.getItem('motion')}catch(e){}
var calm=pref?pref==='off':mq('(prefers-reduced-motion: reduce)');if(calm)d.setAttribute('data-calm','');
var weak=slow||calm||!!c.saveData||/(^|-)2g$|3g/.test(c.effectiveType||'')||(n.deviceMemory||8)<=2||(n.hardwareConcurrency||8)<=2;
var lite=weak||(mq('(pointer: coarse)')&&window.innerWidth<1024)||(n.deviceMemory||8)<=4||(n.hardwareConcurrency||8)<=4;
if(/[?&]perf=full/.test(location.search)){weak=false;lite=false}
d.setAttribute('data-perf',lite?'lite':'full');if(weak)d.setAttribute('data-weak','');
var l=null;try{l=localStorage.getItem('lang')}catch(e){}
var p=[].concat(n.languages||[],n.language||'');
for(var i=0;!l&&i<p.length;i++){var b=String(p[i]).toLowerCase().split('-')[0];if(/^(en|ar|tr|so)$/.test(b))l=b}
if(l==='ar'){d.lang='ar';d.dir='rtl'}
// the server sends English: keep other languages hidden for the instant until React swaps the words
if(l&&l!=='en'&&location.pathname==='/'){d.setAttribute('data-swap','');setTimeout(function(){d.removeAttribute('data-swap')},4000)}
}catch(e){}
setTimeout(function(){if(!d.hasAttribute('data-ready'))d.classList.add('noanim')},9000)})()`

const Ctx = createContext({ lite: false, weak: false, calm: false })
export const usePerf = () => useContext(Ctx)

/** The Animation switch. The tier is decided before first paint, so a reload applies it everywhere at once. */
export const setMotion = (on: boolean) => {
  try {
    localStorage.setItem('motion', on ? 'on' : 'off')
    if (on) sessionStorage.removeItem('weak')
  } catch {}
  location.reload()
}

export function PerfProvider({ children }: { children: ReactNode }) {
  // server + first client render are "full" (hydration-safe); the booted tier is read right after mount
  const [perf, setPerf] = useState({ lite: false, weak: false, calm: false })

  useEffect(() => {
    const root = document.documentElement
    const weak = root.hasAttribute('data-weak')
    setPerf({ lite: root.dataset.perf === 'lite', weak, calm: root.hasAttribute('data-calm') })
    if (weak || new URLSearchParams(location.search).get('perf') === 'full') return // ?perf=full: preview the full tier

    // frame-rate probe, after the intro has finished; a hidden tab throttles frames, so it never counts
    let raf = 0
    let frames = 0
    let start = 0
    const warmup = setTimeout(() => {
      const tick = (t: number) => {
        if (document.hidden) return
        if (!start) start = t
        frames++
        const elapsed = t - start
        if (elapsed < 1500) {
          raf = requestAnimationFrame(tick)
        } else if ((frames * 1000) / elapsed < 28) {
          root.dataset.perf = 'lite'
          root.setAttribute('data-weak', '')
          setPerf({ lite: true, weak: true, calm: false })
          try {
            sessionStorage.setItem('weak', '1')
          } catch {}
        }
      }
      raf = requestAnimationFrame(tick)
    }, 3500)

    return () => {
      clearTimeout(warmup)
      cancelAnimationFrame(raf)
    }
  }, [])

  const value = useMemo(() => perf, [perf])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
