(() => {
  const $ = id => document.getElementById(id);
  const finance = $('financeView');
  if (!finance) return;

  // Create Settings Drawer Dialog
  const settings = document.createElement('dialog');
  settings.id = 'settingsView';
  settings.className = 'settings-drawer';
  settings.setAttribute('aria-labelledby', 'settingsTitle');
  settings.innerHTML = `
    <div class="page-title">
      <div>
        <h1 id="settingsTitle">Cài đặt</h1>
      </div>
      <button class="drawer-close" id="settingsBack" type="button" aria-label="Đóng cài đặt">${ph('x')}</button>
    </div>
    <div class="settings-sections">
      <section class="settings-card" id="feesSettings">
        <h2>Phí tham gia</h2>
      </section>
      <section class="settings-card" id="fundSettings">
        <h2>Thiết lập quỹ</h2>
      </section>
      <section class="settings-card" id="accountSettings"></section>
      <section class="settings-card" id="backupSettings">
        <h2>Sao lưu &amp; Khôi phục dữ liệu</h2>
      </section>
    </div>
  `;
  document.body.append(settings);

  // Add Settings Button to Topbar Right Actions
  const topRight = $('topbarRightActions') || document.querySelector('.topbar');
  const topActions = document.createElement('div');
  topActions.className = 'header-actions';
  topActions.innerHTML = `
    <button id="openSettings" type="button" class="settings-trigger" aria-label="Cài đặt" aria-pressed="false" title="Cài đặt & Sao lưu">
      <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></svg>
    </button>
  `;
  topRight?.append(topActions);

  // Move Fee Settings, Cloud Panel, and Backup Actions into Settings Drawer
  const feeForm = $('feeSettingsForm');
  if (feeForm) $('feesSettings').append(feeForm);

  const cloud = finance.querySelector('.cloud-panel');
  if (cloud) {
    const cloudHeading = cloud.querySelector('h2');
    if (cloudHeading) cloudHeading.textContent = 'Tài khoản & đồng bộ';
    $('accountSettings').append(cloud);
  }

  const backupWrap = $('backupActionsWrap') || $('cloudExport');
  if (backupWrap) $('backupSettings').append(backupWrap);

  // Fullscreen Settings Detail Dialog
  const detail = document.createElement('dialog');
  detail.id = 'settingsDetail';
  detail.className = 'settings-drawer settings-fullscreen';
  detail.setAttribute('aria-labelledby', 'settingsDetailTitle');
  detail.innerHTML = `
    <header class="settings-detail-head">
      <button type="button" class="secondary" id="settingsDetailBack" aria-label="Quay lại Cài đặt">${ph('caret-left')}</button>
      <h1 id="settingsDetailTitle"></h1>
    </header>
    <div class="settings-detail-body"></div>
  `;
  document.body.append(detail);

  const sections = settings.querySelector('.settings-sections');
  detail.querySelector('.settings-detail-body').append(sections);

  const menu = document.createElement('nav');
  menu.className = 'settings-menu';
  menu.setAttribute('aria-label', 'Các mục cài đặt');
  const items = [
    ['feesSettings', 'Phí tham gia'],
    ['fundSettings', 'Thiết lập số dư quỹ đầu kỳ'],
    ['accountSettings', 'Tài khoản & đồng bộ đám mây'],
    ['backupSettings', 'Sao lưu & khôi phục dữ liệu (.json)']
  ];

  items.forEach(([id, title]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = `<span>${title}</span><span aria-hidden="true">${ph('caret-right')}</span>`;
    button.onclick = () => {
      if (id === 'fundSettings') {
        $('editOpening')?.click();
        return;
      }
      sections.querySelectorAll('.settings-card').forEach(section => {
        section.hidden = section.id !== id;
      });
      $('settingsDetailTitle').textContent = title;
      if (id === 'feesSettings' && typeof window.setFeeEditor === 'function') {
        window.setFeeEditor(true);
      } else if (id === 'feesSettings') {
        const feeFields = $('feeSettingsFields');
        if (feeFields) feeFields.hidden = false;
        const male = $('maleFee'), female = $('femaleFee');
        if (male) male.disabled = false;
        if (female) female.disabled = false;
      }
      detail.showModal();
    };
    menu.append(button);
  });

  settings.append(menu);
  $('settingsDetailBack').onclick = () => detail.close();

  const openingDialog = $('openingDialog');
  if (openingDialog) {
    openingDialog.classList.add('settings-fullscreen');
    const openingHead = openingDialog.querySelector('.modal-head');
    if (openingHead) {
      openingHead.classList.add('settings-detail-head');
      const openingClose = openingHead.querySelector('.close');
      if (openingClose) {
        openingClose.innerHTML = ph('caret-left');
        openingClose.setAttribute('aria-label', 'Quay lại Cài đặt');
        openingClose.className = 'secondary';
        openingHead.prepend(openingClose);
        openingClose.onclick = () => openingDialog.close();
      }
      openingHead.querySelector('.eyebrow')?.remove();
      const h2 = openingHead.querySelector('h2');
      if (h2) h2.textContent = 'Thiết lập quỹ';
      const fundHeading = document.createElement('h2');
      fundHeading.className = 'fund-content-title';
      fundHeading.textContent = 'Số dư đầu kỳ';
      openingHead.after(fundHeading);
    }
  }

  feeForm?.addEventListener('submit', () => queueMicrotask(() => {
    if ($('feeSettingsFields')?.hidden) detail.close();
  }));

  const feeFields = $('feeSettingsFields');
  if (feeFields) {
    const hint = feeFields.querySelector('.hint');
    if (hint) {
      hint.innerHTML = 'Chỉ áp dụng cho lần ghi nhận mới.';
    }
    const submitBtn = feeFields.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = 'Lưu thay đổi';

    ['maleFee', 'femaleFee'].forEach((id, index) => {
      const input = $(id);
      if (!input) return;
      const label = input.closest('label');
      if (label && label.firstChild) {
        label.firstChild.textContent = index === 0 ? 'Thành viên nam' : 'Thành viên nữ';
      }
      input.setAttribute('aria-label', (index === 0 ? 'Phí nam' : 'Phí nữ') + ' (nghìn đồng mỗi buổi)');
      input.setAttribute('inputmode', 'decimal');
    });
  }

  function openSettings() {
    if (!settings.open) {
      settings.showModal();
      $('openSettings')?.setAttribute('aria-pressed', 'true');
    }
  }

  $('openSettings').onclick = openSettings;
  $('settingsBack').onclick = () => settings.close();
  settings.addEventListener('close', () => $('openSettings')?.setAttribute('aria-pressed', 'false'));
  settings.addEventListener('click', event => {
    if (event.target !== settings) return;
    const rect = settings.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      settings.close();
    }
  });
})();
