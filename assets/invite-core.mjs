// Only the short public room code belongs in an invitation URL.
const codeOK=code=>typeof code==='string'&&/^\d{4}$/.test(code);
export function readInvite(search){try{const s=new URLSearchParams(search),codes=s.getAll('room');return codes.length===1&&codeOK(codes[0])?codes[0]:null}catch{return null}}
export function buildInvite(code){if(!codeOK(code))return null;const url=new URL('https://semicolonxss.github.io/Formwheel_DiceDuel/');url.searchParams.set('room',code);return url.href}
