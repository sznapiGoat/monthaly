// V zimě jde na úvodce nahoru poutač o statickém výpočtu na sníh (Home.tsx, `[[data-sezona=zima]_&]:order-first`).
// Úvodka je statická, takže zimu pozná až prohlížeč: inline skript nastaví <html data-sezona="zima"> dřív, než se
// stránka vykreslí. Kvůli náhledům jde vynutit ?sezona=zima, nebo vypnout ?sezona=normal.
export const seasonScript = `try{var q=new URLSearchParams(location.search).get("sezona"),m=new Date().getMonth();if(q?q==="zima":m==11||m<2)document.documentElement.dataset.sezona="zima"}catch(_){}`;
