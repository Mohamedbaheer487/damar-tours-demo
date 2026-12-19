/* Damar Tours - airport transfer booking with a live "your driver" timeline. */
window.FEATURE = (() => {
 const st = { dir: 'in', both: false };
 const L = {
  ar: { kick: 'توصيل المطار', title: 'هبطت؟ <em>سائقك ينتظرك.</em>', sub: 'احجز التوصيل في 30 ثانية. نتابع رحلتك الجوية، وإذا تأخرت لا تقلق: ننتظرك.', in: 'من المطار للفندق', out: 'من الفندق للمطار', both: 'ذهاب وعودة', flight: 'رقم الرحلة الجوية', date: 'التاريخ', time: 'ساعة الوصول', timeOut: 'ساعة الإقلاع', pax: 'الأشخاص', bags: 'الشنط', hotel: 'الفندق', name: 'الاسم', phone: 'واتساب', child: 'كرسي أطفال', send: 'احجز التوصيل', need: 'اكتب الاسم والرقم والفندق ورقم الرحلة', ok: 'تم الحجز! رقم الحجز', wa: 'أكّد على واتساب',
   t1: 'نتابع رحلتك', t1d: 'نراقب موعد الهبوط لحظة بلحظة', t2: 'السائق في المطار', t2d: 'قبل الهبوط بـ 15 دقيقة', t3: 'لافتة باسمك', t3d: 'عند باب الخروج', t4: 'في فندقك', t4d: 'حوالي 15 إلى 60 دقيقة حسب الفندق', pick: 'موعد الاستلام من الفندق', pickD: 'قبل الإقلاع بـ 3 ساعات' },
  en: { kick: 'Airport transfer', title: 'Landed? <em>Your driver is waiting.</em>', sub: 'Book your transfer in 30 seconds. We track your flight, and if it is late, relax: we wait.', in: 'Airport → hotel', out: 'Hotel → airport', both: 'Return trip', flight: 'Flight number', date: 'Date', time: 'Landing time', timeOut: 'Take-off time', pax: 'People', bags: 'Bags', hotel: 'Hotel', name: 'Name', phone: 'WhatsApp', child: 'Child seat', send: 'Book the transfer', need: 'Add name, number, hotel and flight', ok: 'Booked! Booking no.', wa: 'Confirm on WhatsApp',
   t1: 'We track your flight', t1d: 'Live landing time', t2: 'Driver at the airport', t2d: '15 minutes before landing', t3: 'Sign with your name', t3d: 'At the arrivals exit', t4: 'At your hotel', t4d: 'About 15 to 60 minutes, by hotel', pick: 'Hotel pickup time', pickD: '3 hours before take-off' }
 };
 const add = (tm, m) => { if (!tm) return '--:--'; const [h, mi] = tm.split(':').map(Number); const x = (h * 60 + mi + m + 1440) % 1440; return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
 function line(ctx) {
  const l = L[ctx.lang], tm = ctx.$('#trTime').value || '14:00';
  ctx.$('#trLine').innerHTML = st.dir === 'out'
   ? [[add(tm, -180), l.pick, l.pickD], [add(tm, -120), l.t4, ''], [tm, '✈', '']].map(r => `<li><b dir="ltr">${r[0]}</b><span>${r[1]}<small>${r[2]}</small></span></li>`).join('')
   : [[add(tm, -120), l.t1, l.t1d], [add(tm, -15), l.t2, l.t2d], [add(tm, 30), l.t3, l.t3d], [add(tm, 75), l.t4, l.t4d]].map(r => `<li><b dir="ltr">${r[0]}</b><span>${r[1]}<small>${r[2]}</small></span></li>`).join('');
  ctx.$('#trTl').textContent = st.dir === 'out' ? l.timeOut : l.time;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat tr"><div class="tr-card">
    <div class="tr-l">
     <p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p>
     <div class="seg" role="tablist">${['in', 'out'].map(d => `<button type="button" data-dir="${d}" class="${st.dir === d ? 'on' : ''}">${l[d]}</button>`).join('')}</div>
     <div class="fg tr-f">
      <label><span>${l.flight}</span><input id="trFlight" dir="ltr" placeholder="XQ 157"></label>
      <label><span>${l.date}</span><input id="trDate" type="date" value="${ctx.DB.off(1)}" min="${ctx.DB.off(0)}"></label>
      <label><span id="trTl">${l.time}</span><input id="trTime" type="time" value="14:00"></label>
      <label><span>${l.pax} / ${l.bags}</span><span class="pb"><input id="trPax" type="number" min="1" value="2" dir="ltr"><input id="trBags" type="number" min="0" value="2" dir="ltr"></span></label>
      <label class="full"><span>${l.hotel}</span><input id="trHotel"></label>
      <label><span>${l.name}</span><input id="trName"></label>
      <label><span>${l.phone}</span><input id="trPhone" dir="ltr" inputmode="tel"></label>
      <label class="ck full"><input type="checkbox" id="trBoth"> ${l.both}</label>
      <label class="ck full"><input type="checkbox" id="trChild"> ${l.child}</label>
     </div>
     <button type="button" class="btn pri wide" id="trSend">${l.send}</button>
     <p class="err" id="trErr" hidden>${l.need}</p>
     <div class="tr-ok" id="trOk" hidden></div>
    </div>
    <div class="tr-r"><div class="board-h"><span>RMF · Marsa Alam</span><i></i></div><ol class="tl" id="trLine"></ol></div>
   </div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; line(ctx);
   ctx.$$('[data-dir]').forEach(b => b.onclick = () => { st.dir = b.dataset.dir; ctx.$$('[data-dir]').forEach(x => x.classList.toggle('on', x === b)); line(ctx); });
   $('#trTime').oninput = () => line(ctx);
   $('#trSend').onclick = () => {
    const l = L[ctx.lang], n = $('#trName').value.trim(), ph = $('#trPhone').value.replace(/\D/g, ''), h = $('#trHotel').value.trim(), f = $('#trFlight').value.trim().toUpperCase();
    if (n.length < 2 || ph.length < 8 || !h || !f) { $('#trErr').hidden = false; return; }
    $('#trErr').hidden = true;
    const both = $('#trBoth').checked, child = $('#trChild').checked;
    const it = ctx.DB.add({ name: n, phone: ph, kind: 'transfer', dir: st.dir, flight: f, date: $('#trDate').value, time: $('#trTime').value, pax: +$('#trPax').value || 1, hotel: h, services: ['transfer'], source: 'website', notes: [`Bags: ${$('#trBags').value}`, both ? 'Return trip too' : '', child ? 'Child seat' : ''].filter(Boolean).join(' · ') });
    const msg = `Hello Damar Tours, transfer booking ${it.id}\n${st.dir === 'in' ? 'Airport → hotel' : 'Hotel → airport'}${both ? ' (return)' : ''}\nFlight ${f}, ${it.date} ${it.time}\n${it.pax} people, ${h}${child ? '\nChild seat' : ''}`;
    $('#trOk').hidden = false; $('#trOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(msg)}">${l.wa}</a>`;
   };
  }
 };
})();
