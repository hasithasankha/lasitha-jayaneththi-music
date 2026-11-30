/**
 * Lasitha Jayaneththi Arachchige - Official Website JS Application
 * Strict Minimalist Luxury: Pure Black & Acoustic Copper (#ea580c)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader logic
  const preloader = document.getElementById('preloader');
  const loaderProgress = document.getElementById('loader-progress');
  let progress = 0;
  
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 20) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      if (loaderProgress) loaderProgress.innerText = '100%';
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('fade-out');
          setTimeout(() => preloader.style.display = 'none', 800);
        }
      }, 400);
    } else {
      if (loaderProgress) loaderProgress.innerText = progress + '%';
    }
  }, 70);

  // 2. Initialize Particle Canvas (Acoustic Copper & White Starlight)
  initParticles();

  // 3. Render Discography
  initDiscography();

  // 4. Render Signature Lyrics
  initLyricsSpotlight();

  // 5. Ambient Web Audio Synthesizer
  initAmbientAudio();

  // 6. Modal Player
  initVideoModal();

  // 7. Lightbox Gallery
  initGalleryLightbox();

  // 8. Mobile Navigation & Smooth Scroll
  initNavigation();

  // 9. Contact WhatsApp booking
  initContactForm();
});

/* ==========================================================================
   PARTICLE CANVAS (Acoustic Copper Motes & Starlight Silver)
   ========================================================================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 35 : 70;

  const copperHex = '#ea580c';
  const copperRgb = '234, 88, 12';

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.6 + 0.2;
      this.isCopper = Math.random() > 0.45;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.isCopper 
        ? `rgba(${copperRgb}, ${this.alpha})`
        : `rgba(255, 255, 255, ${this.alpha * 0.6})`;
      ctx.shadowBlur = this.isCopper ? 8 : 2;
      ctx.shadowColor = this.isCopper ? copperHex : '#ffffff';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   DISCOGRAPHY / SONGS GRID (All 46 Songs + Filter + Search)
   ========================================================================== */
function initDiscography() {
  const songsContainer = document.getElementById('songs-grid');
  const searchInput = document.getElementById('song-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const songCountDisplay = document.getElementById('song-count-display');

  if (!songsContainer || typeof SONGS_DATA === 'undefined') return;

  let currentCategory = 'all';
  let searchQuery = '';
  let visibleCount = 12;

  function filterSongs() {
    return SONGS_DATA.filter(song => {
      const matchesCategory = 
        currentCategory === 'all' || 
        (currentCategory === 'featured' && song.featured) ||
        song.category === currentCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        song.title.toLowerCase().includes(q) ||
        song.cleanTitle.toLowerCase().includes(q) ||
        song.artist.toLowerCase().includes(q) ||
        song.channel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }

  function render() {
    const filtered = filterSongs();
    const toShow = filtered.slice(0, visibleCount);

    if (songCountDisplay) {
      songCountDisplay.innerText = `Showing ${toShow.length} of ${filtered.length} songs`;
    }

    if (filtered.length === 0) {
      songsContainer.innerHTML = `
        <div class="col-span-full py-16 text-center text-zinc-400">
          <i data-lucide="music" class="w-12 h-12 mx-auto mb-3 opacity-30 text-orange-500"></i>
          <p class="text-lg font-medium text-white">No songs found matching "${searchQuery}"</p>
          <p class="text-sm text-zinc-500 mt-1">Try another keyword or select "All Hits"</p>
        </div>
      `;
      lucide.createIcons();
      if (loadMoreBtn) loadMoreBtn.style.display = 'none';
      return;
    }

    songsContainer.innerHTML = toShow.map(song => `
      <div class="song-card group" data-id="${song.id}">
        <div class="song-thumbnail-wrap">
          <img src="${song.thumbnail}" alt="${song.cleanTitle}" loading="lazy" />
          <div class="play-badge-overlay">
            <button class="play-icon-btn" onclick="openVideoModal('${song.id}', '${encodeURIComponent(song.cleanTitle)}', '${encodeURIComponent(song.artist)}')">
              <i data-lucide="play" class="w-6 h-6 fill-current"></i>
            </button>
          </div>
          <div class="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-semibold text-orange-300 border border-orange-500/30 flex items-center gap-1.5">
            <i data-lucide="pen-tool" class="w-3 h-3 text-orange-400"></i>
            <span>Lyrics by Lasitha</span>
          </div>
          <div class="absolute bottom-2.5 right-2.5 bg-black/85 backdrop-blur-md px-2 py-0.5 rounded text-xs font-mono text-zinc-300">
            ${song.duration}
          </div>
        </div>
        <div class="p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="text-xs font-medium text-orange-400 tracking-wide uppercase px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20">
                ${song.category}
              </span>
              ${song.featured ? '<span class="text-xs text-orange-400 font-bold flex items-center gap-1"><i data-lucide="award" class="w-3.5 h-3.5 text-orange-400"></i> Hit</span>' : ''}
            </div>
            <h3 class="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
              ${song.cleanTitle}
            </h3>
            <p class="text-sm text-zinc-400 mt-1 line-clamp-1 flex items-center gap-1.5">
              <i data-lucide="mic-2" class="w-3.5 h-3.5 text-zinc-500"></i>
              ${song.artist}
            </p>
          </div>

          <div class="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
            <span class="text-xs text-zinc-400 flex items-center gap-1">
              <i data-lucide="youtube" class="w-3.5 h-3.5 text-orange-500"></i>
              ${song.channel}
            </span>
            <button 
              onclick="openVideoModal('${song.id}', '${encodeURIComponent(song.cleanTitle)}', '${encodeURIComponent(song.artist)}')"
              class="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 group/btn"
            >
              Watch Video
              <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    lucide.createIcons();

    if (loadMoreBtn) {
      if (visibleCount >= filtered.length) {
        loadMoreBtn.style.display = 'none';
      } else {
        loadMoreBtn.style.display = 'inline-flex';
        loadMoreBtn.innerText = `Load More Songs (${filtered.length - visibleCount} Remaining)`;
      }
    }
  }

  // Filter click handlers
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      visibleCount = 12;
      render();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      visibleCount = 12;
      render();
    });
  }

  // Load more button
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 12;
      render();
    });
  }

  // Initial render
  render();
}

/* ==========================================================================
   SIGNATURE LYRICS SPOTLIGHT (Poetry & Translation)
   ========================================================================== */
function initLyricsSpotlight() {
  const tabsContainer = document.getElementById('lyrics-tabs');
  const songTitleEl = document.getElementById('lyrics-song-title');
  const artistEl = document.getElementById('lyrics-artist');
  const versesEl = document.getElementById('lyrics-verses');
  const meaningEl = document.getElementById('lyrics-meaning');
  const tagEl = document.getElementById('lyrics-tag');
  const playBtn = document.getElementById('lyrics-watch-btn');

  if (!tabsContainer || typeof SIGNATURE_LYRICS === 'undefined' || SIGNATURE_LYRICS.length === 0) return;

  let activeIndex = 0;

  function renderTabs() {
    tabsContainer.innerHTML = SIGNATURE_LYRICS.map((item, index) => `
      <button 
        class="text-left w-full p-3.5 rounded-xl transition-all flex items-center justify-between border ${
          index === activeIndex 
            ? 'bg-orange-950/40 border-orange-500/60 text-orange-300 shadow-lg shadow-orange-950/30' 
            : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:bg-white/5 hover:text-white'
        }"
        onclick="selectLyricsIndex(${index})"
      >
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
            index === activeIndex ? 'bg-orange-600 text-white' : 'bg-white/10 text-zinc-400'
          }">
            0${index + 1}
          </div>
          <div>
            <div class="font-bold text-sm text-white">${item.song}</div>
            <div class="text-xs text-zinc-400">${item.artist}</div>
          </div>
        </div>
        <i data-lucide="feather" class="w-4 h-4 ${index === activeIndex ? 'text-orange-400' : 'text-zinc-600'}"></i>
      </button>
    `).join('');

    lucide.createIcons();
  }

  window.selectLyricsIndex = function(index) {
    activeIndex = index;
    renderTabs();
    updateLyricsDisplay();
  };

  function updateLyricsDisplay() {
    const item = SIGNATURE_LYRICS[activeIndex];
    if (!item) return;

    if (songTitleEl) songTitleEl.innerText = item.song;
    if (artistEl) artistEl.innerText = `Sung by ${item.artist} • Written by Lasitha Jayaneththi`;
    if (tagEl) tagEl.innerText = item.tag;
    if (meaningEl) meaningEl.innerText = item.meaning;

    if (versesEl) {
      versesEl.innerHTML = item.sinhalaLyrics.map(line => {
        if (!line) return '<div class="h-4"></div>';
        return `<p class="font-sinhala text-base md:text-lg leading-relaxed text-zinc-100 font-medium">${line}</p>`;
      }).join('');
    }

    if (playBtn) {
      playBtn.onclick = () => openVideoModal(item.id, encodeURIComponent(item.song), encodeURIComponent(item.artist));
    }
  }

  renderTabs();
  updateLyricsDisplay();
}

/* ==========================================================================
   VIDEO MODAL (YouTube Player)
   ========================================================================== */
function initVideoModal() {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('modal-youtube-iframe');
  const titleEl = document.getElementById('modal-song-title');
  const artistEl = document.getElementById('modal-song-artist');
  const closeBtn = document.getElementById('modal-close-btn');
  const ytLink = document.getElementById('modal-yt-link');

  window.openVideoModal = function(videoId, title, artist) {
    const cleanTitle = decodeURIComponent(title);
    const cleanArtist = decodeURIComponent(artist);

    if (iframe) {
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    }
    if (titleEl) titleEl.innerText = cleanTitle;
    if (artistEl) artistEl.innerText = `Lyrics: Lasitha Jayaneththi Arachchige • Vocals: ${cleanArtist}`;
    if (ytLink) ytLink.href = `https://www.youtube.com/watch?v=${videoId}`;

    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeVideoModal = function() {
    if (iframe) iframe.src = '';
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', closeVideoModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVideoModal();
  });
}

/* ==========================================================================
   LIGHTBOX GALLERY
   ========================================================================== */
function initGalleryLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  window.openLightbox = function(src, caption) {
    if (lightboxImg) lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.innerText = caption;
    if (lightbox) {
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeLightbox = function() {
    if (lightbox) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
}

/* ==========================================================================
   WEB AUDIO API - AMBIENT STUDIO SYNTHESIZER
   ========================================================================== */
function initAmbientAudio() {
  const toggleBtn = document.getElementById('ambient-toggle-btn');
  const statusText = document.getElementById('ambient-status');
  const bars = document.querySelectorAll('.ambient-bar .equalizer-bar');

  let audioCtx = null;
  let isPlaying = false;
  let timerId = null;

  // Calm resonant chords in acoustic resonance
  const chords = [
    [146.83, 220.00, 261.63, 349.23], // Dm7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [116.54, 174.61, 233.08, 293.66], // Bbmaj7
    [110.00, 164.81, 220.00, 261.63]  // Am7
  ];
  let chordIndex = 0;

  function playChord() {
    if (!isPlaying || !audioCtx) return;
    const now = audioCtx.currentTime;
    const chord = chords[chordIndex];
    chordIndex = (chordIndex + 1) % chords.length;

    chord.forEach(freq => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 6);
    });

    timerId = setTimeout(playChord, 4500);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      isPlaying = !isPlaying;

      if (isPlaying) {
        if (statusText) statusText.innerText = 'Studio Ambient: Playing';
        bars.forEach(b => b.style.animationPlayState = 'running');
        playChord();
      } else {
        if (statusText) statusText.innerText = 'Studio Ambient: Paused';
        bars.forEach(b => b.style.animationPlayState = 'paused');
        if (timerId) clearTimeout(timerId);
      }
    });
  }
}

/* ==========================================================================
   MOBILE NAVIGATION & SMOOTH SCROLL
   ========================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('main-navbar');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Navbar glass background intensity on scroll
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('bg-black/90', 'backdrop-blur-xl', 'border-b', 'border-white/10');
      navbar.classList.remove('bg-transparent');
    } else {
      navbar.classList.remove('bg-black/90', 'backdrop-blur-xl', 'border-b', 'border-white/10');
      navbar.classList.add('bg-transparent');
    }
  });
}

/* ==========================================================================
   CONTACT FORM / WHATSAPP BOOKING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value || '';
    const email = document.getElementById('contact-email')?.value || '';
    const phone = document.getElementById('contact-phone')?.value || '';
    const projectType = document.getElementById('contact-type')?.value || 'Song Lyrics Writing';
    const message = document.getElementById('contact-message')?.value || '';

    const text = `Hello Lasitha Jayaneththi Arachchige, I would like to inquire about lyrics songwriting:%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Email:* ${encodeURIComponent(email)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Project:* ${encodeURIComponent(projectType)}%0A` +
      `*Message:* ${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(`https://wa.me/94770000000?text=${text}`, '_blank');
  });
}
