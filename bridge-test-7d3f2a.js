/* FirstStepMath login bridge, Math side (STAGING COPY, 2 Jan 2027). Not linked from any live page.
   Spec: status\buddy\BRIDGE-MATH-SIDE-SPEC-2JAN.md. Reads the one-time #bt= token from the URL hash, removes it at once,
   redeems it at the Reading-site endpoint, keeps who/paid/first name in sessionStorage ONLY. No cookies, no localStorage,
   no credentials, no logging of the token, no results posted, no child data collected by Math. */
(function () {
  var API = 'https://www.firststepreading.com/buddy-staging-2eb6580845d6/api/';   // staging: https://www.firststepreading.com/buddy-staging-2eb6580845d6/api/
  var BRIDGE = window.FSM_BRIDGE_URL || 'https://www.firststepreading.com/buddy/bridge.html?to=math';
  var K = ['fsmBuddy.access', 'fsmBuddy.role', 'fsmBuddy.name', 'fsmBuddy.paid'];
  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  window.fsmBuddy = {
    bridgeUrl: BRIDGE,
    signedIn: function () { return !!get('fsmBuddy.access'); },
    role: function () { return get('fsmBuddy.role'); },
    name: function () { return get('fsmBuddy.name'); },
    paid: function () { return get('fsmBuddy.paid') === '1'; },
    signOut: function () { K.forEach(function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }); document.dispatchEvent(new Event('fsmBuddy:signedout')); }
  };
  function failed() {
    document.dispatchEvent(new Event('fsmBuddy:failed'));
    if (window.fsmBridgeFailed) window.fsmBridgeFailed();
  }
  var m = /[#&]bt=([^&]+)/.exec(location.hash);
  if (!m) { if (window.fsmBuddy.signedIn()) document.dispatchEvent(new Event('fsmBuddy:ready')); return; }
  var tok = decodeURIComponent(m[1]);
  history.replaceState(null, '', location.pathname + location.search);   // the token never stays in the address bar or history
  fetch(API + 'bridge-redeem.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: tok }), credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (!j || !j.ok) { failed(); return; }
      set('fsmBuddy.access', j.access); set('fsmBuddy.role', j.role);
      set('fsmBuddy.paid', j.paid ? '1' : '0'); if (j.first_name) set('fsmBuddy.name', j.first_name);
      document.dispatchEvent(new Event('fsmBuddy:ready'));
    }, failed);
})();
