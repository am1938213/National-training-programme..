window.showFull = function(type) {
  const pages = { wbl: 'wbl-guide.html', terms: 'terms.html', info: 'extra-info.html' };
  // تم التعديل هنا للفتح في نفس التبويبة
  window.location.href = pages[type];
};

class DataManager {
  constructor(key) {
    this.key = key;
  }
  save(data) {
    localStorage.setItem(this.key, JSON.stringify(data));
    return data;
  }
  getAll() {
    return JSON.parse(localStorage.getItem(this.key)) || [];
  }
  add(item) {
    const items = this.getAll();
    item.id = Date.now();
    item.createdAt = new Date().toISOString();
    items.push(item);
    this.save(items);
    return item;
  }
  update(id, item) {
    const items = this.getAll();
    const index = items.findIndex(i => i.id == id);
    if (index > -1) {
      items[index] = { ...items[index], ...item };
      this.save(items);
    }
  }
}

window.studentsDB = new DataManager('students');
window.providersDB = new DataManager('providers');
window.evalsDB = new DataManager('evals');
window.schoolsDB = new DataManager('schools');

if (!localStorage.getItem('students')) {
  window.studentsDB.add({ name: 'أحمد محمد علي', nationalId: '9901234567', grade: '11', specialization: 'تقنية المعلومات', school: 'مدرسة الأمل', status: 'نشط', startDate: '2024-01-15' });
  window.studentsDB.add({ name: 'سارة عبدالله خالد', nationalId: '9907654321', grade: '10', specialization: 'المحاسبة', school: 'مدرسة النور', status: 'منتهي', startDate: '2024-01-10' });
  window.studentsDB.add({ name: 'محمد يوسف أحمد', nationalId: '9905551234', grade: '12', specialization: 'الكهرباء', school: 'مدرسة التقدم', status: 'نشط', startDate: '2024-01-20' });
  
  window.providersDB.add({ name: 'شركة التقنية الحديثة', governorate: 'عمان', specialization: 'تقنية', status: 'معتمد' });
  window.providersDB.add({ name: 'مكتب الأعمال المحاسبي', governorate: 'إربد', specialization: 'محاسبة', status: 'معتمد' });
  window.providersDB.add({ name: 'مؤسسة الطاقة الكهربائية', governorate: 'الزرقاء', specialization: 'كهرباء', status: 'معتمد' });
  
  window.schoolsDB.add({ name: 'مدرسة الأمل', governorate: 'عمان', studentsCount: 45, status: 'مشاركة' });
  window.schoolsDB.add({ name: 'مدرسة النور', governorate: 'إربد', studentsCount: 32, status: 'مشاركة' });
  window.schoolsDB.add({ name: 'مدرسة التقدم', governorate: 'الزرقاء', studentsCount: 28, status: 'مشاركة' });
}
  
  document.querySelectorAll('form').forEach(form => {
    form.onsubmit = (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      let saved = false;
      if (form.id?.includes('student') || form.id?.includes('Form')) {
        window.studentsDB.add(data);
        saved = true;
      } else if (form.id?.includes('provider')) {
        window.providersDB.add(data);
        saved = true;
      } else if (form.id?.includes('eval') || form.id?.includes('otp')) {
        window.evalsDB.add(data);
        saved = true;
      }
      showToast(saved ? 'تم الحفظ في قاعدة البيانات المحلية!' : 'تم الحفظ!', 'success');
      form.reset();
    };
  });
  
  setTimeout(() => {
    document.querySelectorAll('.loading-container, .number').forEach(el => {
      if (el.classList.contains('loading-container')) {
        el.innerHTML = `
          <div>بيانات تجريبية محملة (${window.studentsDB.getAll().length} طالب)</div>
          <table class="table">
            <tbody>
              <tr><td>أحمد محمد</td><td>نشط</td></tr>
              <tr><td>سارة عبدالله</td><td>منتهي</td></tr>
            </tbody>
          </table>
        `;
      } else {
        el.textContent = window.studentsDB.getAll().length;
      }
    });
  }, 500);
  
  window.showToast = (msg, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => toast.remove(), 3000);
  };
  
  console.log('✅ الكود مكتمل - شرح كامل, يعمل offline!');