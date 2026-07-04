/* ================================================================
   投資特工 — Noir Editorial JavaScript
   ================================================================ */

(function () {
    'use strict';

    /* ---------- Article Database ---------- */
    const posts = [
        {
            slug: 'welcome',
            title: '歡迎來到投資特工',
            excerpt: '這是一個用 AI Agent 重新定義投資的實驗。記錄我用 LLM 進行投資分析的方法、市場追蹤的筆記，以及打造智能決策系統的過程。',
            category: 'AI Agent',
            catSlug: 'agent',
            date: '2026-07-01',
            dateLabel: '01 JUL 2026',
            readTime: '5 min',
            featured: true
        },
        {
            slug: 'investment-agent-engine',
            title: '投資特工引擎：用四個 AI 代理人模擬巴菲特、芒格、彼得·林奇與格雷厄姆',
            excerpt: '如果你能同時請教四位投資大師對同一間公司的看法，會得到什麼？我用 LLM 做了這個實驗，讓四個 AI 代理人分別以大師的思維框架分析公司，然後交叉辯論。',
            category: 'AI 投資',
            catSlug: 'ai',
            date: '2026-06-28',
            dateLabel: '28 JUN 2026',
            readTime: '12 min'
        },
        {
            slug: 'taiwan-semi',
            title: '用投資特工引擎分析台積電：從公開財報數據到四大師推導',
            excerpt: '不是「AI 說台積電很好」的懶人包。用投資特工引擎四大師框架，從台積電公開財報數據出發，逐步推導護城河評分、估值判斷和地緣風險——每個結論都有數據來源和推理過程。',
            category: '市場資訊',
            catSlug: 'market',
            date: '2026-07-03',
            dateLabel: '03 JUL 2026',
            readTime: '20 min'
        }
    ];

    /* ---------- Category labels ---------- */
    const catLabels = {
        ai: 'AI 投資',
        agent: 'AI Agent',
        market: '市場資訊',
        tutorial: '教學'
    };

    /* ---------- Render article card ---------- */
    function renderCard(post, isFeatured) {
        const featuredClass = isFeatured ? ' featured' : '';
        return `
            <a href="posts/${post.slug}.html" class="article-card${featuredClass}">
                <div class="article-card-meta">
                    <span class="cat">${post.category}</span>
                    <span class="date">${post.dateLabel}</span>
                    <span class="read-time">${post.readTime}</span>
                </div>
                <h3>${post.title}</h3>
                <p class="excerpt">${post.excerpt}</p>
                <span class="read-more">閱讀全文 →</span>
            </a>
        `;
    }

    /* ---------- Render latest posts on homepage ---------- */
    const latestPostsEl = document.getElementById('latestPosts');
    if (latestPostsEl) {
        const sorted = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
        latestPostsEl.innerHTML = sorted.slice(0, 3).map((p, i) => renderCard(p, i === 0)).join('');
    }

    /* ---------- Render blog grid ---------- */
    const blogGridEl = document.getElementById('blogGrid');
    let currentTag = 'all';
    let currentSearch = '';

    function renderBlogGrid() {
        if (!blogGridEl) return;

        const filtered = posts.filter(p => {
            const tagMatch = currentTag === 'all' || p.catSlug === currentTag;
            const searchMatch = currentSearch === '' ||
                p.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                p.excerpt.toLowerCase().includes(currentSearch.toLowerCase());
            return tagMatch && searchMatch;
        });

        if (filtered.length === 0) {
            blogGridEl.style.display = 'none';
            document.getElementById('noResults').style.display = 'block';
        } else {
            blogGridEl.style.display = 'grid';
            document.getElementById('noResults').style.display = 'none';
            blogGridEl.innerHTML = filtered.map((p, i) => renderCard(p, i === 0 && currentTag === 'all' && currentSearch === '')).join('');
        }
    }

    if (blogGridEl) {
        /* Update counts */
        const counts = { all: posts.length, ai: 0, agent: 0, market: 0, tutorial: 0 };
        posts.forEach(p => { if (counts[p.catSlug] !== undefined) counts[p.catSlug]++; });
        Object.keys(counts).forEach(key => {
            const el = document.getElementById('count-' + key);
            if (el) el.textContent = counts[key];
        });

        /* Tag filter */
        const tagFilter = document.getElementById('tagFilter');
        if (tagFilter) {
            tagFilter.addEventListener('click', function (e) {
                const btn = e.target.closest('button');
                if (!btn) return;
                tagFilter.querySelectorAll('button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTag = btn.dataset.tag;
                renderBlogGrid();
            });
        }

        /* Search */
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function () {
                currentSearch = this.value.trim();
                renderBlogGrid();
            });
        }

        /* URL param */
        const params = new URLSearchParams(window.location.search);
        const urlTag = params.get('tag');
        if (urlTag && catLabels[urlTag]) {
            currentTag = urlTag;
            tagFilter.querySelectorAll('button').forEach(b => {
                b.classList.toggle('active', b.dataset.tag === urlTag);
            });
        }

        renderBlogGrid();
    }

    /* ---------- (Ticker removed) ---------- */
    /* ---------- Navbar scroll ---------- */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
    }

    /* ---------- Mobile nav toggle ---------- */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });
    }

    /* ---------- Scroll to top ---------- */
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', function () {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
        }, { passive: true });

        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- Cursor glow ---------- */
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;
        let rafId = null;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.style.opacity = '1';
            if (!rafId) animateGlow();
        });

        document.addEventListener('mouseleave', function () {
            cursorGlow.style.opacity = '0';
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            if (Math.abs(mouseX - glowX) > 0.5 || Math.abs(mouseY - glowY) > 0.5) {
                rafId = requestAnimationFrame(animateGlow);
            } else {
                rafId = null;
            }
        }
    }

    /* ---------- Reveal on scroll ---------- */
    const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(el => observer.observe(el));
    } else {
        /* Fallback: just show everything */
        revealEls.forEach(el => el.classList.add('in'));
    }

    /* ---------- Subscribe form ---------- */
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const btn = this.querySelector('button');
            const original = btn.textContent;
            btn.textContent = '已訂閱 ✓';
            btn.style.color = 'var(--sage)';
            input.value = '';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.color = '';
            }, 2500);
        });
    }

    /* ---------- Magnetic buttons (desktop) ---------- */
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('mousemove', function (e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                this.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
            });
            btn.addEventListener('mouseleave', function () {
                this.style.transform = '';
            });
        });
    }

    /* ---------- Reading Progress Bar ---------- */
    const readingProgress = document.querySelector('.reading-progress');
    const postBody = document.querySelector('.post-body');

    if (readingProgress && postBody) {
        function updateProgress() {
            const rect = postBody.getBoundingClientRect();
            const totalHeight = postBody.offsetHeight;
            const scrolled = window.innerHeight - rect.top;
            const progress = Math.max(0, Math.min(100, (scrolled / (totalHeight + window.innerHeight)) * 100));
            readingProgress.style.width = progress + '%';
        }
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    /* ---------- Auto-generate Table of Contents ---------- */
    const postBodyForTOC = document.querySelector('.post-body');
    const tocContainer = document.getElementById('tocList');

    if (postBodyForTOC && tocContainer) {
        const headings = postBodyForTOC.querySelectorAll('h2');
        if (headings.length > 0) {
            const tocLinks = [];
            headings.forEach((heading, i) => {
                /* Generate an id if not present */
                if (!heading.id) {
                    heading.id = 'section-' + (i + 1);
                }
                const link = document.createElement('a');
                link.href = '#' + heading.id;
                link.textContent = heading.textContent.replace(/^§\s*/, '');
                link.dataset.target = heading.id;
                tocContainer.appendChild(link);
                tocLinks.push({ link, heading });
            });

            /* Highlight active TOC entry on scroll */
            if ('IntersectionObserver' in window) {
                const tocObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            tocLinks.forEach(({ link, heading }) => {
                                link.classList.toggle('active', heading === entry.target);
                            });
                        }
                    });
                }, { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' });

                headings.forEach(h => tocObserver.observe(h));
            }
        }
    }

    /* ---------- Share Buttons ---------- */
    const shareButtons = document.querySelectorAll('.share-btn[data-share]');
    if (shareButtons.length > 0) {
        const pageUrl = encodeURIComponent(window.location.href);
        const pageTitle = encodeURIComponent(document.title);

        shareButtons.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const type = this.dataset.share;
                let url = '';

                if (type === 'twitter') {
                    url = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
                } else if (type === 'facebook') {
                    url = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
                } else if (type === 'linkedin') {
                    url = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
                } else if (type === 'copy') {
                    navigator.clipboard.writeText(window.location.href).then(() => {
                        const original = this.innerHTML;
                        this.innerHTML = '✓';
                        this.style.color = 'var(--sage)';
                        this.style.borderColor = 'var(--sage)';
                        setTimeout(() => {
                            this.innerHTML = original;
                            this.style.color = '';
                            this.style.borderColor = '';
                        }, 1500);
                    });
                    return;
                }

                if (url) {
                    window.open(url, '_blank', 'width=600,height=400,scrollbars=no');
                }
            });
        });
    }

})();
