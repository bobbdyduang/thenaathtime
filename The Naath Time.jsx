const { useState, useEffect, useRef } = React;

const ACCENT = '#0F5132';
const ACCENT_LIGHT = '#e8f5ee';

const sampleArticles = [
  { id: 1, title: 'The Quiet Revolution in African Journalism', summary: 'A new generation of reporters is reshaping how stories are told across the continent, prioritizing depth over speed.', category: 'Articles', readTime: '8 min', date: 'July 28, 2026', image: 'https://placehold.co/800x450/e8f5ee/0F5132?text=Feature+Story', author: 'Amara Deng' },
  { id: 2, title: 'Music as Memory: The Oral Traditions of the Nile', summary: 'How ancient songs carry history, identity, and resistance through generations.', category: 'Entertainment', readTime: '6 min', date: 'July 27, 2026', image: 'https://placehold.co/400x250/f5f5f5/333?text=Music', author: 'Lena Okello' },
  { id: 3, title: 'The Architects of Independence', summary: 'Revisiting the visionaries who shaped post-colonial governance across East Africa.', category: 'History', readTime: '12 min', date: 'July 26, 2026', image: 'https://placehold.co/400x250/f5f5f5/333?text=History', author: 'James Wuor' },
  { id: 4, title: 'Cinema Without Borders: African Film in 2026', summary: 'From Nairobi to Lagos, a new wave of filmmakers is capturing global attention.', category: 'Entertainment', readTime: '7 min', date: 'July 25, 2026', image: 'https://placehold.co/400x250/f5f5f5/333?text=Cinema', author: 'Fatima Bol' },
  { id: 5, title: 'The Literature of Displacement', summary: 'Writers in exile are producing some of the most urgent fiction of our time.', category: 'Articles', readTime: '10 min', date: 'July 24, 2026', image: 'https://placehold.co/400x250/f5f5f5/333?text=Literature', author: 'Amara Deng' },
];

const podcastEpisodes = [
  { id: 1, title: 'Voices from the Nile: Episode 12', desc: 'We speak with three poets about language, loss, and belonging.', duration: '42 min', date: 'July 29, 2026' },
  { id: 2, title: 'The Press and Power: Episode 11', desc: 'Investigative journalists discuss the risks of reporting in conflict zones.', duration: '55 min', date: 'July 22, 2026' },
  { id: 3, title: 'Roots and Routes: Episode 10', desc: 'A conversation on diaspora identity and cultural preservation.', duration: '38 min', date: 'July 15, 2026' },
];

const profiles = [
  { id: 1, name: 'Dr. Wangari Maathai', role: 'Environmentalist & Nobel Laureate', bio: 'The first African woman to receive the Nobel Peace Prize, Wangari Maathai founded the Green Belt Movement, planting over 51 million trees across Kenya and inspiring environmental activism across the continent.', image: 'https://placehold.co/300x300/e8f5ee/0F5132?text=Profile' },
];

const historyItems = [
  { year: '1956', event: 'Sudan gains independence', desc: 'Sudan becomes the first sub-Saharan African country to gain independence from colonial rule, setting a precedent for the continent.' },
  { year: '1963', event: 'Formation of the OAU', desc: 'The Organisation of African Unity is founded in Addis Ababa, marking a new era of pan-African cooperation.' },
  { year: '1994', event: 'End of Apartheid', desc: 'South Africa holds its first fully democratic elections, with Nelson Mandela elected as president.' },
];

const navTabs = ['Home', 'Podcast', 'Profiles', 'Entertainment', 'Articles', 'History'];

const entCards = [
  { label: 'Movies', icon: '🎬', desc: 'Reviews & previews of the latest African cinema.' },
  { label: 'Music', icon: '🎵', desc: 'Albums, artists, and the sounds shaping culture.' },
  { label: 'Books', icon: '📚', desc: 'Literary reviews and author spotlights.' },
  { label: 'Culture', icon: '🎭', desc: 'Festivals, traditions, and contemporary art.' },
  { label: 'Creative Arts', icon: '🎨', desc: 'Visual art, photography, and design.' },
  { label: 'Events', icon: '📅', desc: 'Upcoming cultural events and exhibitions.' },
];

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '3px', zIndex: 9999, background: '#eee' }}>
      <div style={{ height: '100%', width: progress + '%', background: ACCENT, transition: 'width 0.1s' }} />
    </div>
  );
}

function Navbar({ dark, setDark, activeTab, setActiveTab, searchOpen, setSearchOpen }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f5f5f5' : '#111';
  const border = dark ? '#222' : '#e5e5e5';
  return (
    <nav style={{ background: bg, borderBottom: `1px solid ${border}`, position: 'sticky', top: 0, zIndex: 100, transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 22, color: ACCENT, letterSpacing: '-0.5px', cursor: 'pointer' }} onClick={() => setActiveTab('Home')}>
            The Naath Time
          </span>
          <div style={{ display: 'flex', gap: 4 }}>
            {navTabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: 6, fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: activeTab === tab ? 600 : 400, color: activeTab === tab ? ACCENT : (dark ? '#ccc' : '#444'), borderBottom: activeTab === tab ? `2px solid ${ACCENT}` : '2px solid transparent', transition: 'all 0.2s' }}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => setSearchOpen(!searchOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: dark ? '#ccc' : '#444', fontSize: 18, padding: 6 }} title="Search">
            <i className="fas fa-search" />
          </button>
          <button onClick={() => setDark(!dark)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: dark ? '#ccc' : '#444', fontSize: 18, padding: 6 }} title="Toggle dark mode">
            <i className={dark ? 'fas fa-sun' : 'fas fa-moon'} />
          </button>
          <button style={{ background: ACCENT, border: 'none', cursor: 'pointer', color: '#fff', fontSize: 14, padding: '6px 14px', borderRadius: 20, fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
            <i className="fas fa-user" style={{ marginRight: 6 }} />Account
          </button>
        </div>
      </div>
      {searchOpen && (
        <div style={{ background: dark ? '#1a1a1a' : '#f9f9f9', borderTop: `1px solid ${border}`, padding: '12px 24px' }}>
          <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative' }}>
            <input autoFocus placeholder="Search articles, podcasts, profiles, history…"
              style={{ width: '100%', padding: '10px 40px 10px 16px', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, fontFamily: 'Inter, sans-serif', background: dark ? '#222' : '#fff', color: dark ? '#f5f5f5' : '#111', outline: 'none', boxSizing: 'border-box' }} />
            <i className="fas fa-search" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
          </div>
        </div>
      )}
    </nav>
  );
}

function CategoryBadge({ label, dark }) {
  return (
    <span style={{ background: ACCENT_LIGHT, color: ACCENT, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, fontFamily: 'Inter, sans-serif', letterSpacing: 0.5, textTransform: 'uppercase' }}>
      {label}
    </span>
  );
}

function HomePage({ dark, setActiveTab }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, transition: 'background 0.3s, color 0.3s' }}>
      {/* Hero */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <CategoryBadge label="Feature Story" dark={dark} />
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 42, fontWeight: 700, lineHeight: 1.2, margin: '16px 0 16px', color: text }}>
              {sampleArticles[0].title}
            </h1>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: sub, lineHeight: 1.7, marginBottom: 20 }}>
              {sampleArticles[0].summary}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, fontSize: 13, color: sub, fontFamily: 'Inter, sans-serif' }}>
              <span><i className="fas fa-user" style={{ marginRight: 5 }} />{sampleArticles[0].author}</span>
              <span><i className="fas fa-calendar" style={{ marginRight: 5 }} />{sampleArticles[0].date}</span>
              <span><i className="fas fa-clock" style={{ marginRight: 5 }} />{sampleArticles[0].readTime} read</span>
            </div>
            <button onClick={() => setActiveTab('Articles')} style={{ background: ACCENT, color: '#fff', border: 'none', padding: '12px 28px', borderRadius: 8, fontSize: 15, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer', letterSpacing: 0.3 }}>
              Read Story →
            </button>
          </div>
          <div>
            <img src={sampleArticles[0].image} alt="Hero" style={{ width: '100%', borderRadius: 12, display: 'block' }} />
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <hr style={{ border: 'none', borderTop: `1px solid ${border}`, margin: '48px 0' }} />
      </div>

      {/* Latest Stories */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 48 }}>
          <div>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>Latest Stories</h2>
            {sampleArticles.slice(1).map((a, i) => (
              <div key={a.id} style={{ display: 'flex', gap: 20, paddingBottom: 24, marginBottom: 24, borderBottom: i < 3 ? `1px solid ${border}` : 'none', cursor: 'pointer' }}>
                <img src={a.image} alt={a.title} style={{ width: 100, height: 70, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                <div>
                  <CategoryBadge label={a.category} dark={dark} />
                  <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, margin: '6px 0 6px', color: text, lineHeight: 1.3 }}>{a.title}</h3>
                  <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: 0, lineHeight: 1.5 }}>{a.summary}</p>
                  <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 12, color: sub, fontFamily: 'Inter, sans-serif' }}>
                    <span><i className="fas fa-clock" style={{ marginRight: 4 }} />{a.readTime}</span>
                    <span>{a.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Podcast */}
          <div>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>Featured Podcast</h2>
            <div style={{ background: cardBg, borderRadius: 12, overflow: 'hidden', border: `1px solid ${border}` }}>
              <img src="https://placehold.co/400x200/0F5132/fff?text=The+Naath+Podcast" alt="Podcast" style={{ width: '100%', display: 'block' }} />
              <div style={{ padding: 20 }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, color: text, margin: '0 0 8px' }}>{podcastEpisodes[0].title}</h3>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: '0 0 16px', lineHeight: 1.6 }}>{podcastEpisodes[0].desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button style={{ background: ACCENT, color: '#fff', border: 'none', borderRadius: 20, padding: '8px 20px', fontSize: 13, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <i className="fas fa-play" /> Play
                  </button>
                  <span style={{ fontSize: 13, color: sub, fontFamily: 'Inter, sans-serif' }}><i className="fas fa-clock" style={{ marginRight: 4 }} />{podcastEpisodes[0].duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <hr style={{ border: 'none', borderTop: `1px solid ${border}`, margin: '48px 0' }} />
      </div>

      {/* Featured Profile */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 48px' }}>
        <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>Featured Profile</h2>
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', background: cardBg, borderRadius: 16, padding: 36, border: `1px solid ${border}` }}>
          <img src={profiles[0].image} alt={profiles[0].name} style={{ width: 140, height: 140, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          <div>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: 1.5, textTransform: 'uppercase' }}>{profiles[0].role}</span>
            <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: 700, color: text, margin: '8px 0 12px' }}>{profiles[0].name}</h3>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: sub, lineHeight: 1.7, margin: '0 0 20px', maxWidth: 600 }}>{profiles[0].bio}</p>
            <button onClick={() => setActiveTab('Profiles')} style={{ background: 'none', border: `2px solid ${ACCENT}`, color: ACCENT, padding: '8px 20px', borderRadius: 8, fontSize: 14, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer' }}>
              Read Full Profile →
            </button>
          </div>
        </div>
      </section>

      {/* Entertainment */}
      <section style={{ background: dark ? '#161616' : '#f7f7f7', padding: '48px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>Entertainment</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {entCards.map(c => (
              <div key={c.label} style={{ background: bg, borderRadius: 12, padding: 24, border: `1px solid ${border}`, cursor: 'pointer', transition: 'box-shadow 0.2s' }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 700, color: text, margin: '0 0 8px' }}>{c.label}</h3>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: 0, lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Spotlight */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
        <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>History Spotlight</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 40, alignItems: 'start' }}>
          <img src="https://placehold.co/400x300/e8f5ee/0F5132?text=Historical+Archive" alt="History" style={{ width: '100%', borderRadius: 12 }} />
          <div>
            {historyItems.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 20, marginBottom: 28, paddingBottom: 28, borderBottom: i < historyItems.length - 1 ? `1px solid ${border}` : 'none' }}>
                <div style={{ minWidth: 60, textAlign: 'center' }}>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT }}>{h.year}</span>
                  <div style={{ width: 2, height: 40, background: ACCENT_LIGHT, margin: '8px auto 0' }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, color: text, margin: '0 0 6px' }}>{h.event}</h3>
                  <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: 0, lineHeight: 1.6 }}>{h.desc}</p>
                </div>
              </div>
            ))}
            <button onClick={() => setActiveTab('History')} style={{ background: 'none', border: `2px solid ${ACCENT}`, color: ACCENT, padding: '8px 20px', borderRadius: 8, fontSize: 14, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer' }}>
              Explore Full Archive →
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: ACCENT, padding: '56px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 28, fontWeight: 700, color: '#fff', margin: '0 0 12px' }}>Stay Informed</h2>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: 'rgba(255,255,255,0.8)', margin: '0 0 28px' }}>Thoughtful journalism delivered to your inbox, once a week.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', maxWidth: 480, margin: '0 auto' }}>
          <input placeholder="Your email address" style={{ flex: 1, padding: '12px 16px', borderRadius: 8, border: 'none', fontSize: 15, fontFamily: 'Inter, sans-serif', outline: 'none' }} />
          <button style={{ background: '#fff', color: ACCENT, border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 15, fontFamily: 'Inter, sans-serif', fontWeight: 700, cursor: 'pointer' }}>Subscribe</button>
        </div>
      </section>
    </div>
  );
}

function PodcastPage({ dark }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';
  const [playing, setPlaying] = useState(null);

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, padding: '48px 24px', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: text, marginBottom: 8 }}>Podcast</h1>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: sub, marginBottom: 40 }}>In-depth conversations on journalism, culture, and history.</p>

        {/* Featured */}
        <div style={{ background: cardBg, borderRadius: 16, overflow: 'hidden', border: `1px solid ${border}`, marginBottom: 48, display: 'flex' }}>
          <img src="https://placehold.co/280x280/0F5132/fff?text=Episode+12" alt="Featured" style={{ width: 280, objectFit: 'cover', flexShrink: 0 }} />
          <div style={{ padding: 36 }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: 1.5, textTransform: 'uppercase' }}>Featured Episode</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 24, fontWeight: 700, color: text, margin: '10px 0 12px' }}>{podcastEpisodes[0].title}</h2>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: 16, color: sub, lineHeight: 1.7, marginBottom: 24 }}>{podcastEpisodes[0].desc}</p>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => setPlaying(0)} style={{ background: ACCENT, color: '#fff', border: 'none', borderRadius: 20, padding: '10px 24px', fontSize: 14, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                <i className={playing === 0 ? 'fas fa-pause' : 'fas fa-play'} /> {playing === 0 ? 'Pause' : 'Play Episode'}
              </button>
              <button style={{ background: 'none', border: `1px solid ${border}`, color: sub, borderRadius: 20, padding: '10px 20px', fontSize: 14, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>
                <i className="fas fa-download" style={{ marginRight: 6 }} />Download
              </button>
              <button style={{ background: 'none', border: `1px solid ${border}`, color: sub, borderRadius: 20, padding: '10px 20px', fontSize: 14, fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>
                <i className="fas fa-share" style={{ marginRight: 6 }} />Share
              </button>
              <span style={{ fontSize: 13, color: sub, fontFamily: 'Inter, sans-serif' }}><i className="fas fa-clock" style={{ marginRight: 4 }} />{podcastEpisodes[0].duration}</span>
            </div>
            {playing === 0 && (
              <div style={{ marginTop: 20, background: dark ? '#222' : '#eee', borderRadius: 8, padding: '12px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <i className="fas fa-volume-up" style={{ color: ACCENT }} />
                  <div style={{ flex: 1, height: 4, background: dark ? '#444' : '#ccc', borderRadius: 2, position: 'relative' }}>
                    <div style={{ width: '35%', height: '100%', background: ACCENT, borderRadius: 2 }} />
                  </div>
                  <span style={{ fontSize: 12, color: sub, fontFamily: 'Inter, sans-serif' }}>14:42 / 42:00</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>All Episodes</h2>
        {podcastEpisodes.map((ep, i) => (
          <div key={ep.id} style={{ display: 'flex', gap: 20, padding: '24px 0', borderBottom: `1px solid ${border}`, alignItems: 'center' }}>
            <img src={'https://placehold.co/80x80/0F5132/fff?text=Ep' + (i + 1)} alt={ep.title} style={{ width: 80, height: 80, borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, fontWeight: 700, color: text, margin: '0 0 6px' }}>{ep.title}</h3>
              <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: '0 0 8px', lineHeight: 1.5 }}>{ep.desc}</p>
              <div style={{ fontSize: 12, color: sub, fontFamily: 'Inter, sans-serif' }}>
                <span><i className="fas fa-clock" style={{ marginRight: 4 }} />{ep.duration}</span>
                <span style={{ marginLeft: 12 }}>{ep.date}</span>
              </div>
            </div>
            <button onClick={() => setPlaying(i)} style={{ background: playing === i ? ACCENT : 'none', color: playing === i ? '#fff' : ACCENT, border: `2px solid ${ACCENT}`, borderRadius: '50%', width: 44, height: 44, fontSize: 14, cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className={playing === i ? 'fas fa-pause' : 'fas fa-play'} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilesPage({ dark }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';
  const [search, setSearch] = useState('');

  const allProfiles = [
    { name: 'Dr. Wangari Maathai', role: 'Environmentalist', bio: 'Nobel Peace Prize laureate and founder of the Green Belt Movement.', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=WM' },
    { name: 'Chinua Achebe', role: 'Author', bio: 'Nigerian novelist, poet, and critic, widely regarded as the father of African literature.', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=CA' },
    { name: 'Miriam Makeba', role: 'Musician & Activist', bio: 'South African singer and civil rights activist known as "Mama Africa".', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=MM' },
    { name: 'Kofi Annan', role: 'Diplomat', bio: 'Ghanaian diplomat who served as the 7th Secretary-General of the United Nations.', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=KA' },
    { name: 'Ngugi wa Thiong\'o', role: 'Author & Academic', bio: 'Kenyan author and academic known for his works on African literature and postcolonialism.', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=NW' },
    { name: 'Ellen Johnson Sirleaf', role: 'Politician', bio: 'First female head of state in Africa, serving as President of Liberia from 2006 to 2018.', image: 'https://placehold.co/200x200/e8f5ee/0F5132?text=EJ' },
  ];

  const filtered = allProfiles.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, padding: '48px 24px', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: text, marginBottom: 8 }}>Profiles</h1>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: sub, marginBottom: 32 }}>Biographies of leaders, artists, journalists, and visionaries.</p>
        <div style={{ position: 'relative', maxWidth: 480, marginBottom: 40 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search profiles…"
            style={{ width: '100%', padding: '12px 40px 12px 16px', borderRadius: 8, border: `1px solid ${border}`, fontSize: 16, fontFamily: 'Inter, sans-serif', background: dark ? '#1a1a1a' : '#fff', color: text, outline: 'none', boxSizing: 'border-box' }} />
          <i className="fas fa-search" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {filtered.map((p, i) => (
            <div key={i} style={{ background: cardBg, borderRadius: 12, overflow: 'hidden', border: `1px solid ${border}`, cursor: 'pointer', transition: 'box-shadow 0.2s' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: 20 }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, color: ACCENT, letterSpacing: 1, textTransform: 'uppercase' }}>{p.role}</span>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 20, fontWeight: 700, color: text, margin: '6px 0 10px' }}>{p.name}</h3>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, margin: '0 0 16px', lineHeight: 1.6 }}>{p.bio}</p>
                <button style={{ background: 'none', border: `1px solid ${ACCENT}`, color: ACCENT, padding: '7px 16px', borderRadius: 6, fontSize: 13, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer' }}>
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EntertainmentPage({ dark }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';

  const sections = [
    { label: 'Movies', icon: '🎬', items: ['Nile Dreams — Review', 'The Last Griot — Preview', 'Kampala Nights — Interview'] },
    { label: 'Music', icon: '🎵', items: ['Album: Echoes of the Savanna', 'Artist Spotlight: Aya Nakamura', 'Festival Season 2026'] },
    { label: 'Books', icon: '📚', items: ['Review: The Weight of Silence', 'Author Interview: Leila Aboulela', 'Summer Reading List'] },
    { label: 'Culture', icon: '🎭', items: ['Nairobi Art Week Recap', 'The Return of Oral Storytelling', 'Fashion & Identity'] },
  ];

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, padding: '48px 24px', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: text, marginBottom: 8 }}>Entertainment</h1>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: sub, marginBottom: 40 }}>Movies, music, books, culture, and the arts.</p>
        {sections.map((s, si) => (
          <div key={si} style={{ marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>{s.icon}</span> {s.label}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              {s.items.map((item, ii) => (
                <div key={ii} style={{ background: cardBg, borderRadius: 10, overflow: 'hidden', border: `1px solid ${border}`, cursor: 'pointer' }}>
                  <img src={'https://placehold.co/400x200/e8f5ee/0F5132?text=' + encodeURIComponent(s.label)} alt={item} style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: 16 }}>
                    <CategoryBadge label={s.label} dark={dark} />
                    <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 700, color: text, margin: '8px 0 0', lineHeight: 1.4 }}>{item}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArticlesPage({ dark }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';
  const [filter, setFilter] = useState('Newest');
  const filters = ['Newest', 'Most Read', "Editor's Picks", 'Featured'];

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, padding: '48px 24px', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: text, marginBottom: 8 }}>Articles</h1>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: sub, marginBottom: 32 }}>Long-form journalism and in-depth reporting.</p>
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? ACCENT : 'none', color: filter === f ? '#fff' : (dark ? '#ccc' : '#444'), border: `1px solid ${filter === f ? ACCENT : border}`, padding: '7px 18px', borderRadius: 20, fontSize: 13, fontFamily: 'Inter, sans-serif', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s' }}>
              {f}
            </button>
          ))}
        </div>
        {sampleArticles.map((a, i) => (
          <div key={a.id} style={{ display: 'flex', gap: 28, paddingBottom: 32, marginBottom: 32, borderBottom: i < sampleArticles.length - 1 ? `1px solid ${border}` : 'none', cursor: 'pointer' }}>
            <img src={a.image} alt={a.title} style={{ width: 160, height: 110, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <CategoryBadge label={a.category} dark={dark} />
              <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700, color: text, margin: '8px 0 8px', lineHeight: 1.3 }}>{a.title}</h2>
              <p style={{ fontFamily: 'Georgia, serif', fontSize: 15, color: sub, margin: '0 0 12px', lineHeight: 1.6 }}>{a.summary}</p>
              <div style={{ display: 'flex', gap: 16, fontSize: 13, color: sub, fontFamily: 'Inter, sans-serif', alignItems: 'center' }}>
                <span><i className="fas fa-user" style={{ marginRight: 4 }} />{a.author}</span>
                <span><i className="fas fa-clock" style={{ marginRight: 4 }} />{a.readTime} read</span>
                <span>{a.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HistoryPage({ dark }) {
  const bg = dark ? '#111' : '#fff';
  const text = dark ? '#f0f0f0' : '#111';
  const sub = dark ? '#aaa' : '#666';
  const border = dark ? '#222' : '#e5e5e5';
  const cardBg = dark ? '#1a1a1a' : '#fafafa';

  const events = [
    { year: '1884', event: 'Berlin Conference', desc: 'European powers divide Africa among themselves, setting the stage for colonial rule across the continent.', image: 'https://placehold.co/400x220/e8f5ee/0F5132?text=1884' },
    { year: '1956', event: 'Sudan Independence', desc: 'Sudan becomes the first sub-Saharan African country to gain independence from colonial rule.', image: 'https://placehold.co/400x220/e8f5ee/0F5132?text=1956' },
    { year: '1963', event: 'OAU Founded', desc: 'The Organisation of African Unity is established in Addis Ababa, Ethiopia.', image: 'https://placehold.co/400x220/e8f5ee/0F5132?text=1963' },
    { year: '1994', event: 'End of Apartheid', desc: 'South Africa holds its first fully democratic elections. Nelson Mandela becomes president.', image: 'https://placehold.co/400x220/e8f5ee/0F5132?text=1994' },
    { year: '2011', event: 'South Sudan Independence', desc: 'South Sudan becomes the world\'s newest nation following a referendum on independence.', image: 'https://placehold.co/400x220/e8f5ee/0F5132?text=2011' },
  ];

  return (
    <div style={{ background: bg, minHeight: '100vh', color: text, padding: '48px 24px', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: 700, color: text, marginBottom: 8 }}>History</h1>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: sub, marginBottom: 40 }}>A digital archive of significant events, figures, and moments.</p>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: 40 }}>
          <div style={{ position: 'absolute', left: 16, top: 0, bottom: 0, width: 2, background: ACCENT_LIGHT }} />
          {events.map((e, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: 48 }}>
              <div style={{ position: 'absolute', left: -32, top: 4, width: 16, height: 16, borderRadius: '50%', background: ACCENT, border: '3px solid #fff', boxShadow: '0 0 0 2px ' + ACCENT }} />
              <div style={{ background: cardBg, borderRadius: 12, overflow: 'hidden', border: `1px solid ${border}`, display: 'flex', gap: 0 }}>
                <img src={e.image} alt={e.event} style={{ width: 200, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ padding: 24 }}>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: ACCENT }}>{e.year}</span>
                  <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700, color: text, margin: '6px 0 10px' }}>{e.event}</h3>
                  <p style={{ fontFamily: 'Georgia, serif', fontSize: 15, color: sub, margin: 0, lineHeight: 1.7 }}>{e.desc}</p>
                  <button style={{ marginTop: 16, background: 'none', border: `1px solid ${ACCENT}`, color: ACCENT, padding: '6px 16px', borderRadius: 6, fontSize: 13, fontFamily: 'Inter, sans-serif', fontWeight: 600, cursor: 'pointer' }}>
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Footer({ dark }) {
  const bg = dark ? '#0a0a0a' : '#111';
  const sub = '#888';
  const border = '#222';
  return (
    <footer style={{ background: bg, color: '#ccc', padding: '48px 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 22, color: ACCENT, marginBottom: 12 }}>The Naath Time</div>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: 14, color: sub, lineHeight: 1.7, margin: 0 }}>Premium, reader-first journalism. Thoughtful stories about Africa, its people, and its place in the world.</p>
          </div>
          {[['Sections', ['Home', 'Podcast', 'Profiles', 'Entertainment', 'Articles', 'History']], ['Company', ['About', 'Team', 'Careers', 'Advertise']], ['Legal', ['Privacy', 'Terms', 'Cookies', 'Accessibility']]].map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16 }}>{title}</h4>
              {links.map(l => <div key={l} style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: sub, marginBottom: 8, cursor: 'pointer' }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${border}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: sub, fontFamily: 'Inter, sans-serif' }}>
          <span>© 2026 The Naath Time. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['twitter', 'facebook', 'instagram', 'youtube'].map(s => (
              <i key={s} className={'fab fa-' + s} style={{ fontSize: 16, cursor: 'pointer', color: sub }} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [searchOpen, setSearchOpen] = useState(false);

  const pages = {
    Home: <HomePage dark={dark} setActiveTab={setActiveTab} />,
    Podcast: <PodcastPage dark={dark} />,
    Profiles: <ProfilesPage dark={dark} />,
    Entertainment: <EntertainmentPage dark={dark} />,
    Articles: <ArticlesPage dark={dark} />,
    History: <HistoryPage dark={dark} />,
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', minHeight: '100vh', background: dark ? '#111' : '#fff' }}>
      <ReadingProgress />
      <Navbar dark={dark} setDark={setDark} activeTab={activeTab} setActiveTab={setActiveTab} searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      {pages[activeTab]}
      <Footer dark={dark} />
    </div>
  );
}