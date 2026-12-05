(() => {
  const data = window.vehicleData;
  const section = document.querySelector('body[data-page="vehicles"] .container-xl.section.pt-0');
  const grid = section?.querySelector('.row.g-4');
  if (!data || !section || !grid) return;

  const controls = document.createElement('div');
  controls.className = 'vehicle-filters';
  controls.innerHTML = `
    <label class="filter-search">Tìm mẫu xe
      <input id="vehicleSearch" class="form-control" type="search" placeholder="Ví dụ: Evo MAX Lite" aria-label="Tìm xe theo tên">
    </label>
    <label>Ngân sách thấp nhất / ngày
      <select id="vehicleBudget" class="form-select" aria-label="Lọc theo ngân sách mỗi ngày">
        <option value="all">Mọi mức giá</option><option value="100000">Đến 100.000₫</option><option value="150000">Đến 150.000₫</option><option value="200000">Đến 200.000₫</option>
      </select>
    </label>
    <label>Sắp xếp
      <select id="vehicleSort" class="form-select" aria-label="Sắp xếp xe">
        <option value="day">Giá ngày thấp đến cao</option><option value="month">Giá tháng thấp đến cao</option><option value="speed">Tốc độ tối đa</option>
      </select>
    </label>
    <p class="filter-count" id="vehicleResultCount" aria-live="polite"></p>`;
  grid.parentElement.insertBefore(controls, grid);

  const cards = [...grid.querySelectorAll('.vehicle-card')].map(card => {
    const link = card.querySelector('h3 a');
    const id = new URL(link.href).searchParams.get('id');
    const vehicle = data.vehicles.find(item => item.id === id);
    const column = card.closest('[class*="col-"]') || card.parentElement;
    const month = vehicle?.rates.find(rate => rate.monthly)?.monthly;
    const monthly = document.createElement('div');
    monthly.className = 'vehicle-monthly';
    monthly.innerHTML = `<span>Thuê tháng</span><strong>${month ? new Intl.NumberFormat('vi-VN').format(month) + '₫' : 'Liên hệ'}</strong>`;
    card.querySelector('.price-note')?.insertAdjacentElement('afterend', monthly);
    return { card, column, vehicle, daily: vehicle?.startingPrice || Infinity, month: month || Infinity, speed: Number((vehicle?.speed || '').match(/\d+/)?.[0] || 0) };
  });

  const update = () => {
    const term = controls.querySelector('#vehicleSearch').value.trim().toLocaleLowerCase('vi');
    const budget = controls.querySelector('#vehicleBudget').value;
    const sort = controls.querySelector('#vehicleSort').value;
    const visible = cards.filter(item => {
      const matchesName = !term || item.vehicle?.name.toLocaleLowerCase('vi').includes(term);
      const matchesBudget = budget === 'all' || item.daily <= Number(budget);
      item.column.hidden = !(matchesName && matchesBudget);
      return matchesName && matchesBudget;
    }).sort((a, b) => sort === 'month' ? a.month - b.month : sort === 'speed' ? b.speed - a.speed : a.daily - b.daily);
    visible.forEach(item => grid.appendChild(item.column));
    controls.querySelector('#vehicleResultCount').textContent = `${visible.length} mẫu xe phù hợp`;
  };
  controls.addEventListener('input', update);
  controls.addEventListener('change', update);
  update();
})();
