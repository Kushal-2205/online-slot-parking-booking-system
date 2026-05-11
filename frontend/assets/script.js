// ----------------- CONFIG -----------------
const API_BASE = 'http://localhost:8080';

// ----------------- AUTH HELPERS -----------------
function setCurrentUser(email, role){
  localStorage.setItem('park_user', JSON.stringify({ email, role }));
}
function getCurrentUser(){
  const j = localStorage.getItem('park_user');
  if (!j) return null;
  try { return JSON.parse(j).email; } catch(e){ return null; }
}
function getCurrentRole(){
  const j = localStorage.getItem('park_user');
  if (!j) return null;
  try { return JSON.parse(j).role; } catch(e){ return null; }
}
function isLoggedIn(){ return !!getCurrentUser(); }
function logout(){ localStorage.removeItem('park_user'); }

// ----------------- FETCH HELPERS -----------------
async function apiGet(path){
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type':'application/json' }
  });
  if (!res.ok) throw new Error('api error');
  return res.json();
}
async function apiPost(path, body){
  const res = await fetch(API_BASE + path, {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error('api error');
  const text = await res.text();
  try { return JSON.parse(text); } catch(e){ return text || true; }
}

// ----------------- UI HELPERS -----------------
function showMessage(message, isError){
  const el = document.querySelector('.message') || document.getElementById('message');
  if (!el) { alert(message); return; }
  el.style.color = isError ? 'var(--danger)' : 'var(--accent-dark)';
  el.innerText = message;
  setTimeout(()=>{ if (el) el.innerText = '' }, 3000);
}

function escapeHtml(s){
  if (!s && s !== 0) return '';
  return String(s).replace(/[&<>"']/g, (m) => (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]
  ));
}

// ----------------- LOGIN -----------------
async function login({ email, password, role }){
  const payload = { email, password };
  try {
    if (role === 'admin') {
      const ok = await apiPost('/admin', payload);
      if (ok === true || ok === 'true') {
        setCurrentUser(email, 'admin');
        return true;
      } else {
        showMessage('Invalid admin credentials', true);
        return false;
      }
    } else {
      const ok = await apiPost('/users/login', payload);
      if (ok === true || ok === 'true') {
        setCurrentUser(email, 'user');
        return true;
      } else {
        showMessage('Invalid login credentials', true);
        return false;
      }
    }
  } catch (err) {
    showMessage('Server error — check backend.', true);
    return false;
  }
}

// ----------------- SIGNUP (FIXED FOR BACKEND FIELDS) -----------------
async function signup(user){
  const payload = {
    email: user.email,
    fullname: user.fullname,
    mobno: user.phone,   // IMPORTANT — backend expects "mobno"
    password: user.password
  };

  try {
    const ok = await apiPost('/users/signup', payload);
    return ok === true || ok === 'true';
  } catch(e){
    return false;
  }
}


// ----------------- ADMIN — ADD SLOT -----------------
async function addSlot(slot){
  return await apiPost('/slots/add', slot).catch(()=>false);
}

// ----------------- LOAD ALL BOOKINGS -----------------
async function getAllBookings(){
  return await apiGet('/bookings/allBookings').catch(()=>[]);
}

// ----------------- LOAD SLOTS BY LOCATION -----------------
async function getSlotsByLocation(locationId){
  return await apiGet('/slots/getbyid/' + locationId).catch(()=>[]);
}

// ----------------- LIST ALL LOCATIONS -----------------
async function getAllLocations(){
  return await apiGet('/locations').catch(()=>[]);
}

// ----------------- BOOK A SLOT -----------------
async function createBooking(b){
  return await apiPost('/bookings/add', b).catch(()=>null);
}

// ----------------- GET MY BOOKINGS -----------------
async function getUserBookings(email){
  return await apiGet('/bookings/getByUser/' + email).catch(()=>[]);
}
