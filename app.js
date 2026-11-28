(function () {
  const RELEASE_FALLBACK = {
    versionCode: 34,
    versionName: '1.0.34',
    tag: 'v1.0.0-build.34',
    apkUrl: 'https://github.com/MarwanMohsenAhmed/Snapfetch-releases/releases/download/v1.0.0-build.34/SnapFetch-v1.0.0-build.34.apk',
    releasesPage: 'https://github.com/MarwanMohsenAhmed/Snapfetch-releases/releases',
    manifestUrl: 'https://github.com/MarwanMohsenAhmed/Snapfetch-releases/releases/latest/download/latest.json',
    apiUrl: 'https://api.github.com/repos/MarwanMohsenAhmed/Snapfetch-releases/releases/latest',
    apkSize: 0,
    sha256: 'Verified automatically via latest.json & APK signing digest',
    releaseNotes: 'Mux + updater fixes (commit 41d06c4)'
  };

  const I18N = {
    en: {
      navFeatures: 'Features',
      navSites: 'Supported Sites',
      navChangelog: 'Changelog',
      navHowto: 'How-To',
      navFaq: 'FAQ',
      downloadBtn: 'Download APK',
      heroBadge: 'Android 8.0+ · Built for 2 GB RAM phones',
      heroTitlePre: 'Offline-first media player, ',
      heroTitleMark: 'resumable downloader',
      heroTitlePost: ' & compressor.',
      heroSub: 'SnapFetch brings pure-Kotlin 12-platform extraction, a low-RAM Media3 video/audio player, resumable HTTP Range & HLS downloads, hardware video compression, and a PIN-protected Vault into one lightweight, ad-free Android app.',
      dlPrimary: 'Download Latest APK',
      dlAll: 'All Releases',
      copyBtn: 'Copy',
      copiedToast: 'Copied to clipboard',
      featuresKicker: 'What SnapFetch Does',
      featuresTitle: 'Engineered for low-RAM, low-storage Android devices',
      featuresDesc: 'No bloat, no ads, no native binary crashes. Every subsystem is tuned to stay fast and stable on entry-level phones.',
      sitesKicker: '12 Platforms Supported',
      sitesTitle: 'Pure-Kotlin extraction across your favorite sites',
      sitesDesc: 'Paste any link, share directly from another app, or search inside SnapFetch. Click a platform to view its download guide.',
      howtoKicker: 'Quick Start & Verification',
      howtoTitle: 'Install, share, and verify in under a minute',
      howtoDesc: 'SnapFetch is distributed as a signed APK directly from GitHub Releases with built-in auto-updates.',
      changelogKicker: 'Release History',
      changelogTitle: 'Recent builds & improvements',
      changelogDesc: 'Track security hardening, extractor rewrites, muxer stability, and updater upgrades across builds.',
      faqKicker: 'Common Questions',
      faqTitle: 'Frequently asked questions',
      stackKicker: 'Open Android Stack',
      stackTitle: 'Zero ads, zero trackers, transparent tech stack',
      stackDesc: 'Built with modern AndroidX libraries, R8 shrinking, global HTTPS enforcement, and disabled cloud backup.'
    },
    ar: {
      navFeatures: 'المميزات',
      navSites: 'المواقع المدعومة',
      navChangelog: 'سجل التحديثات',
      navHowto: 'طريقة التثبيت',
      navFaq: 'الأسئلة الشائعة',
      downloadBtn: 'تحميل APK',
      heroBadge: 'أندرويد 8.0+ · مصمم لهواتف 2 جيجابايت رام',
      heroTitlePre: 'مشغل وسائط بدون إنترنت، ',
      heroTitleMark: 'مدير تحميل قابل للاستئناف',
      heroTitlePost: ' وضغط فيديو.',
      heroSub: 'يجمع SnapFetch بين الاستخراج من 12 منصة بلغة Kotlin النقية، ومشغل Media3 خفيف للذاكرة، وتحميلات HTTP Range وHLS قابلة للاستئناف، وضغط فيديو بالعتاد، وخزنة محمية برمز PIN في تطبيق واحد خالٍ من الإعلانات.',
      dlPrimary: 'تحميل أحدث نسخة APK',
      dlAll: 'كل الإصدارات',
      copyBtn: 'نسخ',
      copiedToast: 'تم النسخ إلى الحافظة',
      featuresKicker: 'ماذا يقدم SnapFetch',
      featuresTitle: 'مصمم خصيصاً لهواتف الأندرويد ذات الذاكرة والمساحة المحدودة',
      featuresDesc: 'بدون إعلانات أو تتبع أو ثقل. كل جزء في التطبيق مضبوط ليعمل بسلاسة وثبات على الأجهزة الاقتصادية.',
      sitesKicker: 'يدعم 12 منصة',
      sitesTitle: 'استخراج مباشر بلغة Kotlin من أشهر المنصات',
      sitesDesc: 'الصق أي رابط، أو شاركه مباشرة من التطبيق الآخر، أو ابحث داخل SnapFetch. اضغط على أي منصة لعرض خطوات التحميل.',
      howtoKicker: 'دليل البدء والتحقق',
      howtoTitle: 'ثبّت التطبيق وتحقّق من الحزمة في أقل من دقيقة',
      howtoDesc: 'يُوزّع SnapFetch كملف APK موقّع مباشرة عبر GitHub Releases مع دعم التحديث التلقائي داخل التطبيق.',
      changelogKicker: 'سجل الإصدارات',
      changelogTitle: 'أحدث البناءات والتحسينات',
      changelogDesc: 'تابع تحسينات الأمان، إعادة تصميم مستخرج إنستغرام، إصلاحات الدمج والتحديث، ودعم المنصات المتعددة.',
      faqKicker: 'أسئلة متكررة',
      faqTitle: 'الأسئلة الشائعة',
      stackKicker: 'التقنيات المستخدمة',
      stackTitle: 'بدون إعلانات، بدون تتبع، وبنية شفافة',
      stackDesc: 'مبني بمكتبات AndroidX الحديثة، وتصغير R8، وإجبار HTTPS، وتعطيل النسخ الاحتياطي السحابي للبيانات الخاصة.'
    }
  };

  const FEATURES = [
    {
      icon: '▶',
      title: 'Low-RAM Media3 Video & Audio Player',
      desc: 'Bounded 12 MiB buffer budget on 2 GB phones, hardware + software decoder fallback, swipe gestures for brightness/volume/seek, PiP mode, sleep timer, and unlimited playlists.'
    },
    {
      icon: '⬇',
      title: 'Resumable HTTP Range & HLS Downloader',
      desc: 'Pause and resume downloads cleanly with Range + If-Range headers, HLS .m3u8 segment checkpointing, TS-to-MP4 remuxing, adaptive A/V MediaMuxer interleaving, Wi-Fi-only mode, and speed caps.'
    },
    {
      icon: '⚡',
      title: 'Hardware Media3 Video Compressor',
      desc: 'Shrink large videos with 360p (~500 kbps), 480p (~900 kbps), or M4A 96k audio extraction presets. Automatically defers background compression while you watch videos on low-RAM phones.'
    },
    {
      icon: '🔒',
      title: 'PIN-Protected Vault & Storage Tools',
      desc: 'Hide private downloads in an app-private .nomedia vault protected by a salted PBKDF2-HMAC-SHA256 PIN (100,000 iterations), alongside Trash Recovery, Junk Cleaner, and Large Files Cleaner.'
    },
    {
      icon: '🌐',
      title: 'Pure-Kotlin 12-Platform Extraction',
      desc: 'Multi-client YouTube InnerTube waterfall with dual-stack IPv4/IPv6 DNS pinning, redesigned Instagram Reel/DASH extractor, TikTok watermark-free support, and zero heavy native binaries.'
    },
    {
      icon: '🎨',
      title: '5 Languages, Arabic RTL & AMOLED UI',
      desc: 'Full English, Arabic (RTL), Spanish, French, and Portuguese localization with Light, Dark, and pure AMOLED Black themes plus 5 customizable accent colors.'
    }
  ];

  const SITES = [
    {
      id: 'youtube', name: 'YouTube', cat: 'Video', color: '#FF0000',
      desc: 'Live search, trending feeds, Music tab, 360p/720p/HD MP4 & native M4A audio.',
      steps: ['Search directly in SnapFetch or open the YouTube tab.', 'Or tap Share -> Copy Link (or Share directly to SnapFetch).', 'Pick Fast (360p), High Quality (720p/1080p), or Native M4A audio.']
    },
    {
      id: 'instagram', name: 'Instagram', cat: 'Short-Form', color: '#E1306C',
      desc: 'Public Reels, video posts & photos with /share/ redirect resolution and DASH pairing.',
      steps: ['Open any public Instagram Reel, video post, or photo post.', 'Tap Share -> Copy Link (or Share directly to SnapFetch).', 'Paste in Search or tap the clipboard banner. Reel Cover Guard prevents cover-only downloads.']
    },
    {
      id: 'tiktok', name: 'TikTok', cat: 'Short-Form', color: '#111111',
      desc: 'Public TikTok clips, slideshows & original audio without watermarks.',
      steps: ['Open any public TikTok video and tap the Share arrow.', 'Tap Copy Link to copy the URL.', 'Return to SnapFetch and pick HD MP4, compact SD MP4, or Original Audio.']
    },
    {
      id: 'facebook', name: 'Facebook', cat: 'Video', color: '#1877F2',
      desc: 'Public Facebook Watch clips, Reels, and fb.watch short links.',
      steps: ['On any public Facebook video or Reel, tap Share -> Copy Link.', 'Open SnapFetch and paste or tap the detected URL banner.', 'Select HD or SD MP4 and start a resumable download.']
    },
    {
      id: 'x_twitter', name: 'X / Twitter', cat: 'Short-Form', color: '#0F1419',
      desc: 'Public X and Twitter video tweets & GIFs in multiple bitrate tiers.',
      steps: ['Open a public post containing a video on X / Twitter.', 'Tap Share -> Copy link.', 'Paste into SnapFetch to choose your preferred MP4 resolution.']
    },
    {
      id: 'pinterest', name: 'Pinterest', cat: 'Short-Form', color: '#E60023',
      desc: 'Video Pins, Idea Pins (HLS/MP4) & pin.it short URLs.',
      steps: ['Open a Pinterest video Pin and tap Share -> Copy Link.', 'Paste the pinterest.com or pin.it link into SnapFetch.', 'Download the resolved MP4 or remuxed HLS clip.']
    },
    {
      id: 'soundcloud', name: 'SoundCloud', cat: 'Audio', color: '#FF5500',
      desc: 'Public tracks, progressive streams & HLS audio extraction.',
      steps: ['Search SoundCloud or copy a public track link.', 'Paste the URL into SnapFetch.', 'Save offline audio directly into your Music library and playlists.']
    },
    {
      id: 'vimeo', name: 'Vimeo', cat: 'Video', color: '#1AB7EA',
      desc: 'Public Vimeo progressive MP4 and HLS adaptive streams.',
      steps: ['Copy any public vimeo.com video link.', 'Paste into SnapFetch Search.', 'Select the best available MP4 or HLS resolution.']
    },
    {
      id: 'dailymotion', name: 'Dailymotion', cat: 'Video', color: '#0066DC',
      desc: 'Public Dailymotion videos and dai.ly short links.',
      steps: ['Copy a dailymotion.com or dai.ly link.', 'Paste into SnapFetch to fetch available stream qualities.', 'Pick your resolution and queue the download.']
    },
    {
      id: 'threads', name: 'Threads', cat: 'Short-Form', color: '#222222',
      desc: 'Public Threads video and media posts.',
      steps: ['Open a public Threads post with a video.', 'Tap Share -> Copy link.', 'Paste into SnapFetch to download directly to your library.']
    },
    {
      id: 'reddit', name: 'Reddit', cat: 'Video', color: '#FF4500',
      desc: 'Reddit v.redd.it clips with automatic video + companion audio muxing.',
      steps: ['Tap Share -> Copy link on any public Reddit video post.', 'Paste into SnapFetch.', 'SnapFetch automatically pairs and muxes the video and audio tracks into one MP4.']
    },
    {
      id: 'direct', name: 'Direct Media URLs', cat: 'Direct', color: '#1E8E3E',
      desc: 'Any direct HTTPS link to MP4, WebM, M3U8 (HLS), M4A, MP3, or JPG files.',
      steps: ['Copy any direct media URL ending in .mp4, .m3u8, .m4a, or .mp3.', 'Paste into SnapFetch Search.', 'Download with full pause/resume, speed limits, and MediaStore saving.']
    }
  ];

  const CHANGELOG = [
    {
      build: 'v1.0.0-build.34',
      version: '1.0.34',
      category: 'downloader',
      latest: true,
      title: 'Muxer Stability + In-App Updater Fixes',
      date: 'Build #34 · Commit 41d06c4',
      notes: [
        'Improved adaptive MediaMuxer A/V interleaving in ascending PTS order with dynamic ByteBuffer growth up to 8 MB for large keyframes and KEY_ROTATION preservation.',
        'Upgraded in-app AppUpdater to check the public GitHub Releases CDN manifest (latest.json) first to avoid GitHub API rate limits, with automatic SHA-256 and APK signing digest checks.',
        'Isolated ExoPlayer onto a dedicated OkHttp Dispatcher (playerHttpClient) sharing ResilientDns IPv4/IPv6 family pinning so background downloads never starve playback.'
      ]
    },
    {
      build: 'v1.0.0-build.33',
      version: '1.0.33',
      category: 'extractor',
      latest: false,
      title: 'Instagram Extractor Redesign',
      date: 'Build #33',
      notes: [
        'Rebuilt Instagram extraction with a multi-stage waterfall supporting /reel/, /reels/, /p/, /share/, and instagr.am links via single-hop redirect inspection before login walls.',
        'Added Reel Cover Guard so cover JPEGs are never presented as the sole download option when extracting an explicit Reel URL.',
        'Added DASH video + audio stream pairing and a dedicated in-memory cookie jar for cleaner session handling.'
      ]
    },
    {
      build: 'v1.0.0-build.31',
      version: '1.0.31',
      category: 'security',
      latest: false,
      title: 'Hardened Security & Release Shrinking',
      date: 'Build #31',
      notes: [
        'Upgraded Vault PIN storage to salted PBKDF2WithHmacSHA256 (100,000 iterations, 16-byte SecureRandom salt, constant-time comparison) with automatic legacy PIN migration.',
        'Disabled Android cloud backups (allowBackup="false"), enforced global HTTPS (cleartextTrafficPermitted="false"), and restricted FileProvider paths to scoped directories.',
        'Enabled R8 minification (isMinifyEnabled = true) and resource shrinking (isShrinkResources = true) for smaller, faster release APKs.'
      ]
    },
    {
      build: 'v1.0.0-build.1–30',
      version: '1.0.x',
      category: 'extractor',
      latest: false,
      title: 'Multi-Source Core, Low-RAM Player & Compressor',
      date: 'Earlier Builds',
      notes: [
        'Launched pure-Kotlin extraction across 12 platforms (YouTube, Instagram, TikTok, Facebook, X/Twitter, Pinterest, SoundCloud, Vimeo, Dailymotion, Threads, Reddit, and Direct URLs).',
        'Built offline-first Media3/ExoPlayer with 12 MiB low-RAM load control, software decoder fallback, swipe gestures, PiP, and Room-backed playlists.',
        'Added resumable HTTP Range + HLS .m3u8 downloader, Media3 Transformer hardware video compressor, Trash/Junk cleaners, AMOLED theme, and 5 languages including full Arabic RTL.'
      ]
    }
  ];

  const FAQS = [
    {
      q: 'Why does Android ask for "Install unknown apps" permission?',
      a: 'SnapFetch is distributed directly as a signed APK via GitHub Releases rather than the Play Store. Android requires you to allow your browser (or SnapFetch itself for in-app updates) to install APKs once in Settings. Every release APK is signed with the same upload key and includes a SHA-256 hash in latest.json.'
    },
    {
      q: 'How do in-app updates work?',
      a: 'When auto-check is enabled, SnapFetch fetches latest.json from the public MarwanMohsenAhmed/Snapfetch-releases repository over HTTPS, verifies the package name and signing certificate digest, and prompts you to install the new build without losing your library or playlists.'
    },
    {
      q: 'Will SnapFetch run smoothly on a 2 GB RAM phone?',
      a: 'Yes. LowRamConfig detects low-RAM devices automatically and limits ExoPlayer buffers to 12 MiB, Coil image memory cache to 10 MiB (RGB_565), concurrent downloads to 1, and defers background video compression whenever you are watching a video.'
    },
    {
      q: 'Where are downloaded videos and audio saved?',
      a: 'On Android 10+, files are saved via scoped MediaStore into Movies/SnapFetch, Music/SnapFetch, and Pictures/SnapFetch—or into any custom folder you choose via Android Storage Access Framework (SAF) in Settings.'
    },
    {
      q: 'How does the PIN-protected Vault work?',
      a: 'Moving an item to the Vault copies it into SnapFetch\'s app-private directory with a .nomedia marker and hides it from My Library. Your PIN is hashed using salted PBKDF2-HMAC-SHA256 (100,000 iterations), and cloud backups are disabled in the manifest.'
    },
    {
      q: 'Does SnapFetch support Arabic and dark/AMOLED themes?',
      a: 'Yes. SnapFetch includes full English, Arabic (with native right-to-left layout), Spanish, French, and Portuguese translations, plus System, Light, Dark, and pure AMOLED Black themes with 5 accent colors.'
    },
    {
      q: 'Does SnapFetch contain ads or analytics trackers?',
      a: 'No. SnapFetch has zero ad SDKs, zero Firebase analytics, and zero background telemetry. Network requests only go to the media sites you search or paste and to GitHub Releases when checking for updates.'
    }
  ];

  const PHONE_VIEWS = {
    player: {
      badge: '12 MiB Low-RAM Mode',
      title: 'Offline Media3 Player',
      subtitle: '720p H.264 · 1.25x · PiP Ready',
      progress: 68,
      rows: [
        ['Decoder', 'Hardware + SW Fallback'],
        ['Gestures', 'Brightness · Volume · Seek'],
        ['Audio Mode', 'Play Library & Playlists']
      ]
    },
    downloads: {
      badge: 'HTTP Range + HLS',
      title: 'Resumable Queue (2/2)',
      subtitle: 'If-Range · MediaMuxer A/V',
      progress: 82,
      rows: [
        ['Tech_Keynote_720p.mp4', '82% · 2.4 MB/s'],
        ['Podcast_Audio.m4a', 'Paused · Resumable'],
        ['Wi-Fi Only Cap', 'Active · 0 MB cellular']
      ]
    },
    compress: {
      badge: 'Media3 Transformer',
      title: 'Hardware Compression',
      subtitle: '360p ~500k · Mod-16 Safe',
      progress: 54,
      rows: [
        ['Original Size', '148.0 MB (1080p)'],
        ['Target Preset', 'Compact 480p (~900k)'],
        ['Low-RAM Guard', 'Defers during playback']
      ]
    },
    vault: {
      badge: 'PBKDF2-SHA256 PIN',
      title: 'Private Local Vault',
      subtitle: 'App-Private · .nomedia',
      progress: 100,
      rows: [
        ['PIN Protection', '100k iterations + Salt'],
        ['Cloud Backup', 'Disabled (allowBackup=false)'],
        ['Quick Action', 'Hide / Unhide anytime']
      ]
    }
  };

  let currentLang = 'en';
  let currentTheme = 'light';
  let currentSiteCat = 'All';
  let selectedSiteId = 'youtube';
  let currentChangelogCat = 'all';
  let currentHowtoTab = 'install';
  let currentPhoneTab = 'player';
  let liveRelease = Object.assign({}, RELEASE_FALLBACK);

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeStorageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () {
      el.classList.remove('show');
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(I18N[currentLang].copiedToast);
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    showToast(I18N[currentLang].copiedToast);
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return 'Signed Release APK';
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + ' MB';
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    safeStorageSet('snapfetch_theme', theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      const labels = { light: '☀ Light', dark: '☾ Dark', amoled: '● AMOLED' };
      btn.textContent = labels[theme] || '☀ Light';
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    safeStorageSet('snapfetch_lang', lang);
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'عربي' : 'EN';
  }

  function renderReleaseInfo(statusLabel) {
    const pill = document.getElementById('headerVersionPill');
    const title = document.getElementById('dlVersionText');
    const sub = document.getElementById('dlSubText');
    const status = document.getElementById('liveStatusBadge');
    const dlLink = document.getElementById('primaryDownloadBtn');
    const shaEl = document.getElementById('shaValueText');

    if (pill) pill.textContent = 'v' + liveRelease.versionName;
    if (title) title.textContent = 'SnapFetch v' + liveRelease.versionName + ' (' + liveRelease.tag + ')';
    if (sub) {
      const sizeStr = formatBytes(liveRelease.apkSize);
      sub.textContent = 'Build #' + liveRelease.versionCode + ' · ' + sizeStr + ' · Android 8.0+ (API 26–36)';
    }
    if (status && statusLabel) status.textContent = statusLabel;
    if (dlLink) dlLink.href = liveRelease.apkUrl;
    if (shaEl) {
      shaEl.textContent = liveRelease.sha256 && liveRelease.sha256.length === 64
        ? 'SHA-256: ' + liveRelease.sha256
        : 'SHA-256: ' + liveRelease.sha256;
    }
  }

  async function fetchLiveRelease() {
    try {
      const resp = await fetch(RELEASE_FALLBACK.manifestUrl, { cache: 'no-store' });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.apkUrl) {
          liveRelease = Object.assign({}, RELEASE_FALLBACK, {
            versionCode: data.versionCode || RELEASE_FALLBACK.versionCode,
            versionName: data.versionName || RELEASE_FALLBACK.versionName,
            tag: data.tag || RELEASE_FALLBACK.tag,
            apkUrl: data.apkUrl,
            apkSize: data.apkSize || 0,
            sha256: data.sha256 || RELEASE_FALLBACK.sha256,
            releaseNotes: data.releaseNotes || RELEASE_FALLBACK.releaseNotes
          });
          renderReleaseInfo('Live · latest.json');
          return;
        }
      }
    } catch (_) {}

    try {
      const apiResp = await fetch(RELEASE_FALLBACK.apiUrl);
      if (apiResp.ok) {
        const rel = await apiResp.json();
        const apkAsset = Array.isArray(rel.assets)
          ? rel.assets.find(function (a) { return a.name && a.name.endsWith('.apk'); })
          : null;
        if (apkAsset && apkAsset.browser_download_url) {
          const match = (rel.tag_name || '').match(/build\.(\d+)/);
          const buildNum = match ? parseInt(match[1], 10) : RELEASE_FALLBACK.versionCode;
          liveRelease = Object.assign({}, RELEASE_FALLBACK, {
            versionCode: buildNum,
            versionName: '1.0.' + buildNum,
            tag: rel.tag_name || RELEASE_FALLBACK.tag,
            apkUrl: apkAsset.browser_download_url,
            apkSize: apkAsset.size || 0
          });
          renderReleaseInfo('Live · GitHub API');
          return;
        }
      }
    } catch (_) {}

    renderReleaseInfo('Pinned · build.34');
  }

  function renderPhonePreview() {
    const view = PHONE_VIEWS[currentPhoneTab] || PHONE_VIEWS.player;
    const container = document.getElementById('phoneScreenContent');
    if (!container) return;
    const rowsHtml = view.rows.map(function (r) {
      return '<div class="phone-row"><span>' + r[0] + '</span><span class="phone-pill-green">' + r[1] + '</span></div>';
    }).join('');
    container.innerHTML =
      '<div class="phone-video-box">' +
        '<span class="phone-tag">' + view.badge + '</span>' +
        '<div>' +
          '<div style="font-weight:700;font-size:14px;">' + view.title + '</div>' +
          '<div style="font-size:11px;opacity:0.8;margin-bottom:6px;">' + view.subtitle + '</div>' +
          '<div class="phone-bar"><div class="phone-bar-fill" style="width:' + view.progress + '%"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="phone-screen-card">' + rowsHtml + '</div>';

    document.querySelectorAll('.phone-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-phone-tab') === currentPhoneTab);
    });
  }

  function renderFeatures() {
    const grid = document.getElementById('featuresGrid');
    if (!grid) return;
    grid.innerHTML = FEATURES.map(function (f) {
      return '<article class="feature-card">' +
        '<div class="feature-icon" aria-hidden="true">' + f.icon + '</div>' +
        '<h3>' + f.title + '</h3>' +
        '<p>' + f.desc + '</p>' +
      '</article>';
    }).join('');
  }

  function renderSites() {
    const grid = document.getElementById('sitesGrid');
    const detail = document.getElementById('siteDetailPanel');
    const searchEl = document.getElementById('siteSearchInput');
    const query = searchEl ? searchEl.value.trim().toLowerCase() : '';
    if (!grid || !detail) return;

    const filtered = SITES.filter(function (s) {
      const catOk = currentSiteCat === 'All' || s.cat === currentSiteCat;
      const qOk = !query || s.name.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query);
      return catOk && qOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="site-card"><p class="site-desc">No matching platforms found. Try clearing your search filter.</p></div>';
    } else {
      grid.innerHTML = filtered.map(function (s) {
        const isSel = s.id === selectedSiteId ? ' selected' : '';
        return '<button type="button" class="site-card' + isSel + '" data-site-id="' + s.id + '">' +
          '<div class="site-top">' +
            '<span class="site-name"><span class="site-dot" style="background:' + s.color + '"></span>' + s.name + '</span>' +
            '<span class="site-cat">' + s.cat + '</span>' +
          '</div>' +
          '<p class="site-desc">' + s.desc + '</p>' +
        '</button>';
      }).join('');
    }

    const active = SITES.find(function (s) { return s.id === selectedSiteId; }) || SITES[0];
    detail.innerHTML =
      '<h3>How to download from ' + active.name + '</h3>' +
      '<ol class="site-steps">' +
        active.steps.map(function (st) { return '<li>' + st + '</li>'; }).join('') +
      '</ol>';

    document.querySelectorAll('[data-site-cat]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-site-cat') === currentSiteCat);
    });
  }

  function renderHowto() {
    const box = document.getElementById('howtoContent');
    if (!box) return;
    const views = {
      install:
        '<div class="steps-grid">' +
          '<div class="step-item"><div class="step-num">1</div><h4>Download the signed APK</h4><p>Tap <strong>Download Latest APK</strong> above to get <code>SnapFetch-' + liveRelease.tag + '.apk</code> directly from GitHub Releases.</p></div>' +
          '<div class="step-item"><div class="step-num">2</div><h4>Allow "Install unknown apps"</h4><p>Open the downloaded APK from your browser or Files app. When Android prompts, enable <em>Allow from this source</em> once.</p></div>' +
          '<div class="step-item"><div class="step-num">3</div><h4>Grant optional media access</h4><p>Open SnapFetch to play local videos, paste links, or pick a custom SAF folder in Settings. No account or login is required.</p></div>' +
        '</div>',
      share:
        '<div class="steps-grid">' +
          '<div class="step-item"><div class="step-num">1</div><h4>Tap Share in any app</h4><p>In YouTube, Instagram, TikTok, X, Facebook, Reddit, or your browser, tap the native <strong>Share</strong> button.</p></div>' +
          '<div class="step-item"><div class="step-num">2</div><h4>Choose SnapFetch</h4><p>SnapFetch registers as a native Android <code>ACTION_SEND</code> share target—no manual copy-pasting needed.</p></div>' +
          '<div class="step-item"><div class="step-num">3</div><h4>Pick quality &amp; queue</h4><p>Select 360p Data Saver, 720p/1080p HD MP4, or M4A audio. Downloads run in the background with pause/resume support.</p></div>' +
        '</div>',
      verify:
        '<p style="font-size:14px;color:var(--text-body);margin-bottom:10px;">Every public build publishes its exact <code>sha256</code> digest in <code>latest.json</code>. Verify your downloaded APK locally before installing:</p>' +
        '<div class="code-block"><code id="verifyCmdText">sha256sum SnapFetch-' + liveRelease.tag + '.apk</code><button type="button" class="copy-btn" id="copyVerifyCmdBtn">Copy</button></div>',
      updates:
        '<div class="steps-grid">' +
          '<div class="step-item"><div class="step-num">1</div><h4>CDN manifest check</h4><p>SnapFetch checks <code>latest.json</code> on GitHub Releases over HTTPS—fast and immune to GitHub REST API rate limits.</p></div>' +
          '<div class="step-item"><div class="step-num">2</div><h4>Integrity verification</h4><p>Downloaded APKs are checked for ZIP headers, matching package ID, SHA-256 hash, and signing certificate digest on Android 9+.</p></div>' +
          '<div class="step-item"><div class="step-num">3</div><h4>In-place upgrade</h4><p>Tap <strong>Install Update</strong> in Settings → App Updates. Your Room library, playlists, and Vault PIN stay intact.</p></div>' +
        '</div>'
    };
    box.innerHTML = views[currentHowtoTab] || views.install;

    const copyVerifyBtn = document.getElementById('copyVerifyCmdBtn');
    if (copyVerifyBtn) {
      copyVerifyBtn.addEventListener('click', function () {
        const cmd = document.getElementById('verifyCmdText');
        if (cmd) copyText(cmd.textContent);
      });
    }

    document.querySelectorAll('[data-howto-tab]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-howto-tab') === currentHowtoTab);
    });
  }

  function renderChangelog() {
    const list = document.getElementById('changelogList');
    if (!list) return;
    const filtered = CHANGELOG.filter(function (c) {
      return currentChangelogCat === 'all' || c.category === currentChangelogCat;
    });
    list.innerHTML = filtered.map(function (c) {
      return '<article class="release-card' + (c.latest ? ' latest' : '') + '">' +
        '<div class="release-head">' +
          '<div class="release-title">' +
            '<span class="release-tag' + (c.latest ? '' : ' secondary') + '">' + c.build + '</span>' +
            '<h3>' + c.title + '</h3>' +
          '</div>' +
          '<span class="release-date">' + c.date + '</span>' +
        '</div>' +
        '<ul class="release-notes">' +
          c.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') +
        '</ul>' +
      '</article>';
    }).join('');

    document.querySelectorAll('[data-changelog-cat]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-changelog-cat') === currentChangelogCat);
    });
  }

  function renderFaq() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map(function (item, idx) {
      return '<div class="faq-item' + (idx === 0 ? ' open' : '') + '" data-faq-idx="' + idx + '">' +
        '<button type="button" class="faq-q" aria-expanded="' + (idx === 0 ? 'true' : 'false') + '">' +
          '<span>' + item.q + '</span><span class="faq-chevron" aria-hidden="true">' + (idx === 0 ? '−' : '+') + '</span>' +
        '</button>' +
        '<div class="faq-a">' + item.a + '</div>' +
      '</div>';
    }).join('');
  }

  function bindEvents() {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const order = ['light', 'dark', 'amoled'];
        const next = order[(order.indexOf(currentTheme) + 1) % order.length];
        applyTheme(next);
      });
    }

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLang(currentLang === 'en' ? 'ar' : 'en');
      });
    }

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', function () {
        mobileNav.classList.toggle('open');
      });
      mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { mobileNav.classList.remove('open'); });
      });
    }

    const copyShaBtn = document.getElementById('copyShaBtn');
    if (copyShaBtn) {
      copyShaBtn.addEventListener('click', function () {
        copyText(liveRelease.sha256.length === 64 ? liveRelease.sha256 : liveRelease.manifestUrl);
      });
    }

    document.querySelectorAll('.phone-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentPhoneTab = btn.getAttribute('data-phone-tab');
        renderPhonePreview();
      });
    });

    document.querySelectorAll('[data-site-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentSiteCat = btn.getAttribute('data-site-cat');
        renderSites();
      });
    });

    const siteSearch = document.getElementById('siteSearchInput');
    if (siteSearch) {
      siteSearch.addEventListener('input', renderSites);
    }

    const sitesGrid = document.getElementById('sitesGrid');
    if (sitesGrid) {
      sitesGrid.addEventListener('click', function (e) {
        const card = e.target.closest('[data-site-id]');
        if (!card) return;
        selectedSiteId = card.getAttribute('data-site-id');
        renderSites();
      });
    }

    document.querySelectorAll('[data-howto-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentHowtoTab = btn.getAttribute('data-howto-tab');
        renderHowto();
      });
    });

    document.querySelectorAll('[data-changelog-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentChangelogCat = btn.getAttribute('data-changelog-cat');
        renderChangelog();
      });
    });

    const faqList = document.getElementById('faqList');
    if (faqList) {
      faqList.addEventListener('click', function (e) {
        const qBtn = e.target.closest('.faq-q');
        if (!qBtn) return;
        const item = qBtn.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('open');
        item.classList.toggle('open', willOpen);
        qBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        const chev = qBtn.querySelector('.faq-chevron');
        if (chev) chev.textContent = willOpen ? '−' : '+';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    const savedTheme = safeStorageGet('snapfetch_theme');
    if (savedTheme === 'dark' || savedTheme === 'amoled' || savedTheme === 'light') {
      applyTheme(savedTheme);
    } else {
      applyTheme('light');
    }
    const savedLang = safeStorageGet('snapfetch_lang');
    applyLang(savedLang === 'ar' ? 'ar' : 'en');

    renderReleaseInfo('Checking live…');
    renderPhonePreview();
    renderFeatures();
    renderSites();
    renderHowto();
    renderChangelog();
    renderFaq();
    bindEvents();
    fetchLiveRelease();
  });
})();
