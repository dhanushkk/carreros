/* CareerOS Auth Guard + Nav User Badge
   Include this script in <head> of every protected page.
   It runs synchronously BEFORE the page renders to prevent flash.
*/
(function(){
  // ── Check session ──────────────────────────────────────────────────────────
  var session = null;
  try { session = JSON.parse(localStorage.getItem('careeros_session') || 'null'); } catch(e){}

  if(!session || !session.email){
    // Not logged in → save intended destination, redirect to auth
    sessionStorage.setItem('careeros_redirect', window.location.pathname.split('/').pop() || 'index.html');
    window.location.replace('auth.html');
    // Stop parsing the rest of the page
    document.write('<style>body{display:none!important}</style>');
    return;
  }

  // ── Inject user badge into nav after DOM is ready ─────────────────────────
  document.addEventListener('DOMContentLoaded', function(){
    var navCta = document.querySelector('.nav-cta');
    if(!navCta) return;

    // Build user menu
    var menu = document.createElement('div');
    menu.id = 'userMenu';
    menu.style.cssText = 'position:relative;display:inline-flex;align-items:center;gap:8px';

    var avatar = document.createElement('div');
    var initial = (session.name || session.email).charAt(0).toUpperCase();
    avatar.style.cssText = 'width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#00d4ff,#7c3aed);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#fff;cursor:pointer;flex-shrink:0';
    avatar.textContent = initial;
    avatar.title = session.name || session.email;

    var nameSpan = document.createElement('span');
    nameSpan.style.cssText = 'font-size:13px;font-weight:600;color:#e2e8f0;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer';
    nameSpan.textContent = session.name || session.email;

    // Dropdown
    var drop = document.createElement('div');
    drop.style.cssText = 'display:none;position:absolute;top:44px;right:0;background:#161d2e;border:1px solid #1f2d45;border-radius:12px;padding:8px;min-width:200px;z-index:9999;box-shadow:0 12px 40px rgba(0,0,0,.5)';
    drop.innerHTML = '<div style="padding:10px 12px 8px;border-bottom:1px solid #1f2d45;margin-bottom:6px"><div style="font-size:13px;font-weight:700;color:#e2e8f0">'+
      (session.name||'User')+'</div><div style="font-size:12px;color:#94a3b8;margin-top:2px">'+session.email+'</div></div>'+
      '<button onclick="careerOsLogout()" style="width:100%;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.2);color:#ef4444;border-radius:8px;padding:9px 12px;font-family:\'Outfit\',sans-serif;font-size:13px;font-weight:600;cursor:pointer;text-align:left">Sign Out</button>';

    var open = false;
    function toggleDrop(){ open=!open; drop.style.display=open?'block':'none'; }
    avatar.onclick = toggleDrop;
    nameSpan.onclick = toggleDrop;
    document.addEventListener('click', function(e){ if(!menu.contains(e.target)){ open=false; drop.style.display='none'; }});

    menu.appendChild(avatar);
    menu.appendChild(nameSpan);
    menu.appendChild(drop);

    // Replace .nav-cta with user menu
    navCta.parentNode.replaceChild(menu, navCta);
  });

  // ── Global logout function ─────────────────────────────────────────────────
  window.careerOsLogout = function(){
    localStorage.removeItem('careeros_session');
    window.location.replace('auth.html');
  };
})();
