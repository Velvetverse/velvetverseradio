(()=>{'use strict';
if(window.top!==window.self||document.getElementById('vv-stream-status-host'))return;
const host=document.createElement('div');host.id='vv-stream-status-host';host.hidden=true;host.style.cssText='display:none;position:relative;z-index:1;width:100%;box-sizing:border-box';
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML='<style>:host{font-family:system-ui,Arial,sans-serif}.notice{box-sizing:border-box;max-width:1400px;margin:10px auto;padding:13px 18px;background:#20172b;border:1px solid #8250a5;border-radius:10px;color:#fff;font-size:14px;line-height:1.5}.heading{color:#d6a0ff;font-weight:700;margin-bottom:4px}.message{margin:0}</style><div class="notice" role="status" aria-live="polite"><div class="heading"></div><p class="message"></p></div>';
const header=document.querySelector('header');if(header&&header.parentNode)header.after(host);else document.body.prepend(host);
let down=false;
function render(){const en=window.vvCurrentSiteLang==='en';shadow.querySelector('.heading').textContent=en?'⚠ VelvetVerse Radio — Service Status':'⚠ VelvetVerse Radio — Estado da emissão';shadow.querySelector('.message').textContent=en?'We are experiencing technical difficulties with our broadcast. Thank you for your understanding.':'Estamos a enfrentar dificuldades técnicas na nossa emissão. Agradecemos a sua compreensão.';host.hidden=!down;host.style.display=down?'block':'none';}
document.addEventListener('click',e=>{if(e.target.closest('[data-vv-lang]'))requestAnimationFrame(render);});
async function check(){try{const response=await fetch('https://embed.clrd.net/api/status/01a25197-ea71-7ba9-98f6-bcfa27423de8',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error('status');const data=await response.json();const stamp=Date.parse(data.last_checked_at);down=data.status==='down'&&Number.isFinite(stamp)&&Math.abs(Date.now()-stamp)<180000&&!/^Test Mode\b/i.test(String(data.message||''));}catch{down=false;}render();setTimeout(check,15000);}
render();check();
})();