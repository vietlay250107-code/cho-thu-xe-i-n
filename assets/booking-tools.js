(() => {
  const data = window.vehicleData;
  const params = new URLSearchParams(location.search);
  const vehicle = data?.vehicles.find(item => item.id === params.get('id')) || data?.vehicles[0];
  const card = document.querySelector('body[data-page="booking"] .form-card');
  const side = document.querySelector('body[data-page="booking"] .booking-side');
  if (!data || !vehicle || !card || !side) return;

  const monthlyRate = vehicle.rates.find(rate => rate.monthly)?.monthly || 0;
  const rateForDays = days => vehicle.rates.find(rate => rate.daily && days <= Number(rate.period.match(/\d+/g)?.at(-1) || 999))?.daily || vehicle.rates.filter(rate => rate.daily).at(-1).daily;
  card.innerHTML = `
    <div class="form-notice"><strong>Kiểm tra giá trước khi gửi.</strong> Tình trạng xe cần xác nhận trực tiếp; biểu mẫu demo không gửi hoặc lưu thông tin.</div>
    <form id="rentalForm" class="quote-form">
      <label>Ngày dự kiến nhận xe<input class="form-control" type="date" id="rentalDate" required></label>
      <div class="quote-form-row">
        <label>Kiểu thuê<select class="form-select" id="rentalUnit"><option value="day">Theo ngày</option><option value="month">Theo tháng (từ 30 ngày)</option></select></label>
        <label id="durationLabel">Số ngày<input class="form-control" type="number" id="rentalDuration" min="1" max="29" value="3" required></label>
      </div>
      <label class="pickup-choice"><input type="checkbox" id="selfPickup"> Tự nhận xe tại cửa hàng</label>
      <div class="quote-summary" aria-live="polite"><span class="eyebrow">ƯỚC TÍNH TẠM TÍNH</span><strong id="quoteTotal"></strong><p id="quoteDetails"></p></div>
      <div class="quote-form-row">
        <label>Họ tên<input class="form-control" id="renterName" autocomplete="name" required placeholder="Nhập họ tên người thuê"></label>
        <label>Số điện thoại<input class="form-control" id="renterPhone" type="tel" autocomplete="tel" required placeholder="Nhập số điện thoại liên hệ"></label>
      </div>
      <button class="btn btn-brand btn-lg" type="submit">Tạo yêu cầu demo</button>
      <div id="bookingResult" class="booking-result" role="status" aria-live="polite" hidden></div>
    </form>`;

  side.innerHTML = `
    <div class="eyebrow">XE ĐÃ CHỌN</div>
    <img class="booking-vehicle-image" src="${vehicle.image}" alt="${vehicle.imageAlt}">
    <h2>${vehicle.name}</h2>
    <div class="availability-note"><span class="availability-dot"></span> Tình trạng xe: cần xác nhận</div>
    <div class="price-line"><strong id="bookingRate"></strong></div>
    <p class="price-note">${vehicle.startingPriceNote}</p>
    <a class="text-link" href="chi-tiet.html?id=${vehicle.id}">← Quay lại chi tiết xe</a>`;

  const date = card.querySelector('#rentalDate');
  date.min = new Date().toISOString().slice(0, 10);
  const unit = card.querySelector('#rentalUnit');
  const duration = card.querySelector('#rentalDuration');
  const selfPickup = card.querySelector('#selfPickup');
  const total = card.querySelector('#quoteTotal');
  const details = card.querySelector('#quoteDetails');
  const rateLine = side.querySelector('#bookingRate');
  const result = card.querySelector('#bookingResult');
  const format = value => new Intl.NumberFormat('vi-VN').format(value) + '₫';

  const updateQuote = () => {
    const requestedCount = Math.max(1, Number(duration.value) || 1);
    const count = Math.min(requestedCount, unit.value === 'month' ? 12 : 29);
    duration.value = String(count);
    let rate, label, discount = 0;
    if (unit.value === 'month') {
      rate = monthlyRate;
      label = `${format(rate)} / tháng × ${count} tháng`;
      duration.max = '12';
      card.querySelector('#durationLabel').firstChild.textContent = 'Số tháng';
    } else {
      duration.max = '29';
      card.querySelector('#durationLabel').firstChild.textContent = 'Số ngày';
      rate = rateForDays(count);
      if (selfPickup.checked && count <= 29) discount = data.pickupDiscountPerDay;
      rate -= discount;
      label = `${format(rate)} / ngày × ${count} ngày${discount ? ` · đã trừ ${format(discount)}/ngày khi tự nhận` : ''}`;
    }
    const estimate = rate * Math.max(1, Number(duration.value) || 1);
    total.textContent = format(estimate);
    details.textContent = `${label}. Chưa gồm khoản chưa được nguồn giá xác nhận; cần đơn vị cho thuê chốt tổng tiền.`;
    rateLine.textContent = unit.value === 'month' ? `${format(monthlyRate)} / tháng` : `${format(rate)} / ngày`;
  };
  unit.addEventListener('change', updateQuote);
  duration.addEventListener('input', updateQuote);
  selfPickup.addEventListener('change', updateQuote);
  updateQuote();

  card.querySelector('#rentalForm').addEventListener('submit', event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    result.hidden = false;
    result.innerHTML = `<strong>Yêu cầu đã sẵn sàng để xác nhận.</strong><span>${vehicle.name} · ${date.value} · ${format(Number(total.textContent.replace(/\D/g, '')))} ước tính.</span><span>Bản demo không gửi hay lưu thông tin và chưa giữ xe. Hãy xác nhận trực tiếp với đơn vị cho thuê.</span>`;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
