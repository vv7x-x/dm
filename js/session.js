// Manage header links visibility based on Supabase auth session
document.addEventListener('DOMContentLoaded', async () => {
  if (!window.supabase) return;

  async function updateHeader() {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const isLoggedIn = !!session;
      const navLogin = document.getElementById('navLogin');
      const navRegister = document.getElementById('navRegister');
      const navAccount = document.getElementById('navAccount');
      const navContact = document.getElementById('navContact');

      if (navLogin) navLogin.style.display = isLoggedIn ? 'none' : '';
      if (navRegister) navRegister.style.display = isLoggedIn ? 'none' : '';
      if (navAccount) {
        navAccount.style.display = isLoggedIn ? '' : 'none';
        if (isLoggedIn) {
          navAccount.href = '/account/profile.html';
        }
      }

      // Replace navAccount with logout action when clicked (if present)
      if (isLoggedIn && navAccount) {
        // add a logout button near account if not exists
        let logoutBtn = document.getElementById('navLogout');
        if (!logoutBtn) {
          logoutBtn = document.createElement('a');
          logoutBtn.id = 'navLogout';
          logoutBtn.href = '#';
          logoutBtn.innerText = 'تسجيل خروج';
          logoutBtn.style.marginInlineStart = '8px';
          logoutBtn.addEventListener('click', async (e) => { e.preventDefault(); await supabase.auth.signOut(); updateHeader(); window.location.href = '/'; });
          // try to append to header
          const header = document.querySelector('.header-actions') || document.querySelector('.header-container');
          if (header) header.appendChild(logoutBtn);
        }
      } else {
        const logoutBtn = document.getElementById('navLogout');
        if (logoutBtn) logoutBtn.remove();
      }
    } catch (err) {
      console.error('updateHeader error', err);
    }
  }

  // initial
  updateHeader();

  // listen to auth changes
  if (supabase.auth && supabase.auth.onAuthStateChange) {
    supabase.auth.onAuthStateChange(() => updateHeader());
  }
});
