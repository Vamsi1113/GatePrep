const paths={syllabus:"M4 4h16v16H4z M8 9l1 1 2-2 M8 15l1 1 2-2 M14 9h3 M14 15h3",
pulse:'M1 12H6L10 2L14 22L18 12H23',
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
tests:'M9 4H5a1 1 0 0 0-1 1v16h16V5a1 1 0 0 0-1-1h-4 M9 2h6v4H9z M8 11l1 1 2-2 M14 11h3 M8 16l1 1 2-2 M14 16h3',
papers:'M6 2h9l4 4v15H6z M14 2v5h5 M9 11h7m-7 4h5 M3 6v14',
topics:'M12 2 1 8l11 6 11-6z M2 12l10 6 10-6M2 16l10 6 10-6',
notes:'M12 6C9 4 5 4 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6V20',
labs:'M9 3h6m-5 0v7l-6 10q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
stats:'M4 20v-6h3v6z M11 20V9h3v11z M18 20V4h3v16z',
saved:'M6 3h12v18l-6-4-6 4z',
close:'M6 6l12 12M6 18 18 6',menu:'M3 6h18M3 12h18M3 18h18',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
calc:'M5 2h14v20H5zM8 6h8v3H8zM8 13h.5m3.5 0h.5m3.5 0h.5M8 17h.5m3.5 0h.5m3.5 0h.5',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M19 19l1.5 1.5M4 20l1.5-1.5M19 5l1.5-1.5',
moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12',
play:'M6 3l14 9-14 9z',check:'M4 12l5 5L20 6',edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9m-4 0v4h4',
angle:'M9 6l6 6-6 6',chip:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
math:'M18 6V4H6l7 8-7 8h12v-2',atom:'M12 12h.1 M3 3Q-2 8 12 16T21 11Q9-1 3 3M21 3Q26 8 12 16T3 11Q15-1 21 3',
bulb:'M9 18h6m-5 3h4M9 15C9 13 5 12 5 8a7 7 0 1 1 14 0c0 4-4 5-4 7z',
network:'M1 12h4l2-5 3 10 3-10 3 10 2-5h5',wave:'M1 12Q6 0 12 12T23 12',
digital:'M1 17h4V7h7v10h7V7h4',analog:'M6 4v16l14-8zM2 9h4m-4 6h4m14-3h3',
radio:'M12 12h.1M8 8q-4 4 0 8m8-8q4 4 0 8M5 5q-7 7 0 14M19 5q7 7 0 14',
folder:'M3 6h7l2 2h9v12H3z',history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5M7 10.5h7M10.5 7v7'}
function ic(n,s=20,fill=false){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
function art(){
let lines=range(41).map(i=>{
let a=i/40,path=range(225).map(j=>{
let x=j*3, k=x/672
let y=125+Math.sin(k*11.8-1.15+a*2.4)*(8+86*Math.pow(Math.sin(k*2.7),2))*(1-.37*a)+Math.sin(k*21-a*4)*11+32*(a-.4)
return (j?'L':'M')+x+' '+y.toFixed(1)}).join('')
return `<path d="${path}" stroke="url(#line)" stroke-width="${i===0?2.2:1}" opacity="${i===0?1:.72-a*.35}" ${i===0?'filter="url(#shine)"':''}/>`}).join('')
return `<svg class="waveart" viewBox="0 0 670 270" preserveAspectRatio="none" fill="none"><defs><linearGradient id="line"><stop stop-color="#12cfac" stop-opacity="0"/><stop offset=".28" stop-color="#14e2aa"/><stop offset=".55" stop-color="#51ffdc"/><stop offset=".83" stop-color="#2acde7"/><stop offset="1" stop-color="#35aeef"/></linearGradient><filter id="shine" x="-20%" y="-50%" width="150%" height="200%"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" stroke="#4abbbd" opacity=".18"/><circle r="1.4" fill="#74d9df" opacity=".32"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/><path d="M0 135H670 M350 0v270 M524 0v270" stroke="#58e2da" opacity=".32" stroke-dasharray="3 5"/>${lines}<g fill="#70ffeb">${[[350,135],[524,135],[203,72],[597,216],[414,36],[272,216]].map(([x,y])=>`<path d="M${x-4} ${y}h8m-4-4v8" stroke="#84e9dd" opacity=".68"/>`).join('')}</g></svg>`}
const deco=[
'M17 13L47 5L65 15V53L32 65L17 56Z M17 13L32 22L65 15M32 22V65M21 10L37 19M28 9L43 18M39 32L58 26M39 40L58 34M39 48L51 44',
'M4 42L36 26L71 42L36 61Z M4 50L36 68L71 50 M4 29L36 13L71 29L36 47Z M35 24V36M29 30H41',
'M7 14Q23 9 37 21Q50 9 68 14V54Q50 50 37 61Q20 50 7 54Z M37 21V61 M14 24Q23 22 30 28M14 32Q23 30 30 36M14 40Q23 38 30 44M45 28Q51 22 61 24M45 36Q51 30 61 32M45 44Q51 38 61 40',
'M26 9H49M30 10V28L12 57Q9 64 18 64H57Q65 64 62 57L45 28V10M22 42Q30 37 37 42T54 42M32 51a3 3 0 1 0 .1 0M42 35a2 2 0 1 0 .1 0M48 54a2 2 0 1 0 .1 0']
function sketch(i){return `<svg class="sketch" viewBox="0 0 76 76" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${deco[i]}" fill="currentColor" fill-opacity=".08"/></svg>`}
