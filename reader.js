const escapeHtml = value => String(value ?? '').replace(/[&<>\"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

async function showNovel() {
  const container = document.getElementById('reader-content');
  const id = new URLSearchParams(location.search).get('id');
  try {
    const response = await fetch('novels.json');
    if (!response.ok) throw new Error('Could not load novels');
    const novels = await response.json();
    const novel = novels.find(item => item.id === id && item.published !== false);
    if (!novel) {
      container.innerHTML = '<h1>الرواية غير موجودة</h1><p>ارجع إلى المكتبة واختر رواية منشورة.</p>';
      return;
    }
    document.title = `${novel.title} - روايات أسامة`;
    const chapters = (novel.chapters || []).map((chapter, index) => `
      <section class="chapter"><h2>${escapeHtml(chapter.title || `الفصل ${index + 1}`)}</h2>
      <div class="chapter-text">${escapeHtml(chapter.content).split(/\n\s*\n/).map(paragraph => `<p>${paragraph.replace(/\n/g, '<br>')}</p>`).join('')}</div></section>`).join('');
    container.innerHTML = `<p class="eyebrow">رواية</p><h1>${escapeHtml(novel.title)}</h1><p class="novel-description">${escapeHtml(novel.description)}</p>${chapters || '<p class="empty">لا توجد فصول بعد.</p>'}`;
  } catch (error) {
    container.innerHTML = '<div class="empty">تعذر تحميل الرواية. تحقق من ملف novels.json.</div>';
    console.error(error);
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
showNovel();
