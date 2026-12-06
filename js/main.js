(() => {
  'use strict';
  const GH_USER = 'iim1mosev';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const root = document.documentElement;

  const T = {
    ar: {
      skip: 'انتقل للمحتوى', nav_about: 'عنّي', nav_skills: 'المهارات', nav_projects: 'المشاريع', nav_github: 'GitHub', nav_contact: 'تواصل',
      hi: 'مرحبًا، أنا', name: 'سيف محمد',
      lead: 'طالب في معهد أكتوبر العالي للهندسة والتكنولوجيا، أبني مواقع وأحوّل الأفكار لمشاريع حقيقية، وأهتم بالهاردوير والشبكات والإلكترونيات.',
      btn_wa: 'راسلني على واتساب', btn_work: 'شوف المشاريع', motto: 'مفيش حاجه مستحيله',
      about_h: 'عنّي',
      about_p: 'عندي شغف كبير بالبرمجة وتطوير الويب، وبحب أتعلم وأطوّر من نفسي باستمرار. بشتغل بـ HTML وCSS وJavaScript وPython، وبحب أصمم وأطوّر المواقع. مهتم كمان بالهاردوير وأنظمة الكمبيوتر والشبكات والإلكترونيات، وبستمتع بالتجربة وحل المشاكل التقنية. بسعى دايمًا أتعلم تقنيات جديدة وأوصل لمستوى أفضل.',
      f_edu: 'الدراسة', f_edu_v: 'معهد أكتوبر العالي للهندسة والتكنولوجيا', f_loc: 'المكان', f_loc_v: 'الهرم، الجيزة، مصر', f_age: 'السن', f_age_v: '19 سنة',
      skills_h: 'المهارات', proj_h: 'المشاريع', loading: 'جاري التحميل…',
      contact_h: 'تواصل معايا', contact_p: 'أسرع طريقة للوصول لي هي واتساب.', phone: 'الهاتف', email: 'الإيميل', up: 'للأعلى',
      adv: 'متقدم', mid: 'متوسط', all: 'الكل', copied: 'تم النسخ', copyFail: 'تعذّر النسخ، انسخه يدويًا',
      noDesc: 'بدون وصف', noRepos: 'مفيش مشاريع عامة لسه.', err: 'تعذّر تحميل البيانات من GitHub. حاول مرة تانية أو افتح الحساب مباشرة.',
      repos: 'مشروع عام', followers: 'متابع', following: 'يتابع', updated: 'آخر تحديث', other: 'أخرى'
    },
    en: {
      skip: 'Skip to content', nav_about: 'About', nav_skills: 'Skills', nav_projects: 'Projects', nav_github: 'GitHub', nav_contact: 'Contact',
      hi: "Hi, I'm", name: 'Seif Mohamed',
      lead: 'A student at October Higher Institute for Engineering and Technology. I build websites, turn ideas into real projects, and work with hardware, networking and electronics.',
      btn_wa: 'Message on WhatsApp', btn_work: 'View projects', motto: 'Nothing is impossible',
      about_h: 'About',
      about_p: "I'm passionate about programming and web development, and I keep learning and improving. I work with HTML, CSS, JavaScript and Python, and I enjoy designing and building websites. I'm also interested in hardware, computer systems, networking and electronics, and I like experimenting and solving technical problems. I'm always learning new technologies and aiming higher.",
      f_edu: 'Education', f_edu_v: 'October Higher Institute for Engineering and Technology', f_loc: 'Location', f_loc_v: 'Haram, Giza, Egypt', f_age: 'Age', f_age_v: '19',
      skills_h: 'Skills', proj_h: 'Projects', loading: 'Loading…',
      contact_h: 'Get in touch', contact_p: 'WhatsApp is the fastest way to reach me.', phone: 'Phone', email: 'Email', up: 'Back to top',
      adv: 'Advanced', mid: 'Intermediate', all: 'All', copied: 'Copied', copyFail: "Couldn't copy. Please copy it manually.",
      noDesc: 'No description', noRepos: 'No public projects yet.', err: "Couldn't load data from GitHub. Try again, or open the profile directly.",
      repos: 'public repos', followers: 'followers', following: 'following', updated: 'Updated', other: 'Other'
    }
  };
  const SKILLS = [
    ['HTML / CSS / JavaScript', 'mid'], ['Python', 'adv'], ['Git & GitHub', 'mid'],
    ['sk_win', 'adv'], ['sk_hw', 'adv'], ['sk_el', 'adv'], ['ESP8266 / Arduino', 'adv'], ['IoT & Smart Home', 'mid'], ['sk_ai', 'adv']
  ];
  const SK = {
    ar: { sk_win: 'صيانة ويندوز وحل مشاكل الكمبيوتر', sk_hw: 'الهاردوير والشبكات', sk_el: 'الإلكترونيات والكهرباء', sk_ai: 'الذكاء الاصطناعي والأتمتة' },
    en: { sk_win: 'Windows & computer troubleshooting', sk_hw: 'Hardware & networking', sk_el: 'Electronics & electrical systems', sk_ai: 'AI tools & automation' }
  };

  let lang = store.get('lang') === 'ar' ? 'ar' : 'en';
  let repos = null, filter = 'all', ghErr = false, profile = null;
  const t = k => T[lang][k];
  const fmtDate = d => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short' });

  function renderSkills() {
    $('#skill-list').innerHTML = SKILLS.map(([n, l]) => {
      const label = SK[lang][n] || n, on = l === 'adv' ? 3 : 2;
      return `<li><span>${label}</span><span class="lvl"><span class="bars" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= on ? 'f' : ''}"></i>`).join('')}</span>${t(l)}</span></li>`;
    }).join('');
    reveal('.skills li');
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function renderRepos() {
    const box = $('#repos'), chips = $('#chips');
    if (ghErr) { box.innerHTML = `<p class="state">${t('err')}</p>`; chips.innerHTML = ''; return; }
    if (!repos) return;
    if (!repos.length) { box.innerHTML = `<p class="state">${t('noRepos')}</p>`; chips.innerHTML = ''; return; }
    const langs = [...new Set(repos.map(r => r.language).filter(Boolean))];
    chips.innerHTML = [['all', t('all')], ...langs.map(l => [l, l])]
      .map(([v, l]) => `<button class="chip" type="button" data-f="${esc(v)}" aria-pressed="${v === filter}">${esc(l)}</button>`).join('');
    const list = repos.filter(r => filter === 'all' || r.language === filter);
    box.innerHTML = list.map(r => `<a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
      <h3>${esc(r.name)}<svg class="ic"><use href="#i-arrow"/></svg></h3>
      <p>${r.description ? esc(r.description) : t('noDesc')}</p>
      <div class="meta">${r.language ? `<span>${esc(r.language)}</span>` : ''}<span><svg class="ic"><use href="#i-star"/></svg>${r.stargazers_count}</span><span>${t('updated')} ${fmtDate(r.pushed_at)}</span></div></a>`).join('');
    reveal('.repo');
  }

  function renderProfile() {
    const box = $('#gh');
    if (ghErr || !profile) { if (ghErr) box.innerHTML = `<p class="state">${t('err')}</p>`; return; }
    box.innerHTML = `<img src="${esc(profile.avatar_url)}&s=168" alt="" width="84" height="84" loading="lazy">
      <div><h3>@${esc(profile.login)}</h3><div class="nums">
      <span><b>${profile.public_repos}</b>${t('repos')}</span><span><b>${profile.followers}</b>${t('followers')}</span><span><b>${profile.following}</b>${t('following')}</span></div></div>`;
    countUps();
  }

  function applyLang() {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v) el.textContent = v; });
    $('#lang').textContent = lang === 'ar' ? 'EN' : 'ع';
    $('#lang').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل للعربية');
    document.title = lang === 'ar' ? 'سيف محمد (mosev) | مطوّر ويب' : 'Seif Mohamed (mosev) | Web Developer';
    $('#yr').textContent = new Date().getFullYear();
    renderSkills(); renderRepos(); renderProfile();
  }

  function applyTheme(th) {
    root.dataset.theme = th;
    $('#theme use').setAttribute('href', th === 'dark' ? '#i-sun' : '#i-moon');
    $('#theme').setAttribute('aria-label', th === 'dark' ? 'Light mode' : 'Dark mode');
    $('meta[name=theme-color]').content = th === 'dark' ? '#0e1013' : '#f5f6f8';
  }

  $('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); applyLang(); };
  $('#theme').onclick = () => { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 450); $('#theme').classList.remove('spin'); void $('#theme').offsetWidth; $('#theme').classList.add('spin'); const n = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', n); applyTheme(n); };
  $('#chips').onclick = e => { const b = e.target.closest('.chip'); if (b) { filter = b.dataset.f; renderRepos(); } };

  const menu = $('#menu'), burger = $('#burger');
  const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); $('use', burger).setAttribute('href', '#i-menu'); };
  burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); $('use', burger).setAttribute('href', o ? '#i-x' : '#i-menu'); };
  menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  let timer;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), 1800); }
  document.addEventListener('click', async e => {
    const b = e.target.closest('.copy'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.classList.add('ok'); $('use', b).setAttribute('href', '#i-check'); toast(t('copied')); setTimeout(() => { b.classList.remove('ok'); $('use', b).setAttribute('href', '#i-copy'); }, 1500); }
    catch (err) { toast(t('copyFail')); }
  });

  const nav = $('#nav');
  const bar = $('#progress');
  addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 8);
    const m = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${m > 0 ? Math.min(scrollY / m, 1) : 0})`;
  }, { passive: true });
  const links = $$('.menu a');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const IO = 'IntersectionObserver' in window;
  if (IO) {
    const spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => spy.observe(s));
  }
  const rv = IO ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; rv.unobserve(el); el.classList.add('in');
    const done = () => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; };
    el.addEventListener('transitionend', e => { if (e.propertyName === 'opacity') el.matches('.skills li') ? setTimeout(done, 1200) : done(); }, { once: true });
  }), { threshold: .1 }) : null;
  function reveal(sel) {
    if (!rv || calm) return;
    $$(sel).forEach(el => {
      if (el.classList.contains('rv')) return;
      el.classList.add('rv');
      el.style.transitionDelay = Math.min([...el.parentNode.children].indexOf(el), 8) * 60 + 'ms';
      rv.observe(el);
    });
  }
  const cu = IO && !calm ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, n = +el.dataset.n, s = performance.now(); cu.unobserve(el);
    const f = now => { const p = Math.min((now - s) / 900, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: .6 }) : null;
  function countUps() { if (cu) $$('.nums b').forEach(b => { b.dataset.n = b.textContent; b.textContent = '0'; cu.observe(b); }); }

  async function loadGitHub() {
    try {
      const [p, r] = await Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}`), fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`)
      ]);
      if (!p.ok || !r.ok) throw new Error('GitHub API ' + p.status + '/' + r.status);
      profile = await p.json();
      repos = (await r.json()).filter(x => !x.fork).sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
    } catch (e) { ghErr = true; console.warn(e); }
    renderRepos(); renderProfile();
  }

  reveal('.sec h2, .sec-head, .body, .muted, .facts > div, .gh, .rows li, .social li, #github .btn');
  applyTheme(root.dataset.theme || 'dark');
  applyLang();
  loadGitHub();
})();
