const escapeHtml = value => String(value ?? '').replace(/[&<>\"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

async function loadLibrary() {
  const list = document.getElementById('books-list');
  try {
    const response = await fetch('novels.json');
    if (!response.ok) throw new Error('تعذر تحميل ملف الروايات');
    const novels = await response.json();
    const published = novels.filter(novel => novel.published !== false);
    document.getElementById('book-count').textContent = `${published.length} رواية`;
    if (!published.length) {
      list.innerHTML = '<div class="empty">لا توجد روايات منشورة حاليًا.</div>';
      return;
    }
    list.innerHTML = published.map(novel => `
      <a class="book-card" href="reader.html?id=${encodeURIComponent(novel.id)}">
        <div class="cover">${escapeHtml(novel.cover || '📖')}</div>
        <div class="book-info"><h3>${escapeHtml(novel.title)}</h3><p>${escapeHtml(novel.description)}</p><span class="read-link">اقرأ الرواية ←</span></div>
      </a>`).join('');
  } catch (error) {
    list.innerHTML = '<div class="empty">تعذر تحميل الروايات. تحقق من ملف novels.json.</div>';
    console.error(error);
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
loadLibrary();
