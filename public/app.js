const api = '/api/bookings';
const apiProf = '/api/professionals';

function ensureAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = '/login.html';
    throw new Error('not authenticated');
  }
}

async function fetchBookings() {
  const res = await fetch(api);
  return res.json();
}

async function fetchProfessionals() {
  const res = await fetch(apiProf);
  return res.json();
}

function renderBookings(list) {
  const ul = document.getElementById('bookings');
  ul.innerHTML = '';
  if (list.length === 0) {
    ul.innerHTML = '<li>Nenhum agendamento</li>';
    return;
  }
  list.forEach(b => {
    const li = document.createElement('li');
    li.className = 'booking';
    li.innerHTML = `
      <div>
        <div><strong>${b.name}</strong> — ${b.service}</div>
        <div class="meta">${b.date} ${b.time} • ${b.phone}</div>
      </div>
      <div>
  <button data-id="${b.id}" class="cancel">Cancelar</button>
  <button data-wa="${b.id}" class="wa">Encaminhar WhatsApp</button>
      </div>
    `;
    ul.appendChild(li);
  });
}

async function load() {
  ensureAuth();
  const [bookings, professionals] = await Promise.all([fetchBookings(), fetchProfessionals()]);
  renderBookings(bookings);
  const sel = document.getElementById('professionalSelect');
  sel.innerHTML = '';
  professionals.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    sel.appendChild(opt);
  });
}

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    phone: form.phone.value,
    date: form.date.value,
    time: form.time.value,
    service: form.service.value
  ,
  professional: form.professional.value
  };
  const res = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (res.ok) {
    form.reset();
    load();
  } else {
    alert('Erro ao criar agendamento');
  }
});

document.getElementById('bookings').addEventListener('click', async (e) => {
  const id = e.target?.dataset?.id;
  const waId = e.target?.dataset?.wa;
  if (waId) {
    // abrir link do WhatsApp com mensagem pronta
    const booking = (await fetchBookings()).find(b => b.id === waId);
    if (!booking) return alert('Agendamento não encontrado');
    const text = `Olá ${booking.name}, seu agendamento para ${booking.date} às ${booking.time} com ${booking.service} foi registrado.`;
    const phone = booking.phone.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    return;
  }
  if (!id) return;
  const ok = confirm('Remover este agendamento?');
  if (!ok) return;
  const res = await fetch(`${api}/${id}`, { method: 'DELETE' });
  if (res.ok) load();
  else alert('Erro ao remover');
});

load();
