import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import featuredLabImg from '../assets/blog-lab-final.png';

const BackgroundBubbles = () => (
  <div className="bubbles-container">
    <div className="bubble"></div>
    <div className="bubble"></div>
    <div className="bubble"></div>
    <div className="bubble"></div>
    <div className="bubble"></div>
  </div>
);

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const posts = [
    {
      id: 1,
      title: "The Future of Lithium Extraction: Beyond Mining",
      excerpt: "Exploring new hydrometallurgical techniques that allow for 90%+ recovery of battery-grade lithium from end-of-life cells.",
      author: "Dr. Elena Vance",
      date: "March 15, 2026",
      category: "Technology",
      image: featuredLabImg,
      featured: true
    },
    {
      id: 2,
      title: "Sustainable Supply Chains: A Circular Mandate",
      excerpt: "How the new EU battery regulations are forcing a shift towards domestic, recycled material sourcing.",
      author: "Marcus Thorne",
      date: "March 12, 2026",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
      featured: false
    },
    {
      id: 3,
      title: "Solid State vs. LFP: Recycling Challenges",
      excerpt: "Different chemistries require different recovery pathways. We break down the technical hurdles of next-gen batteries.",
      author: "Sarah Chen",
      date: "March 10, 2026",
      category: "Research",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
      featured: false
    }
  ];

  return (
    <div className="page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <BackgroundBubbles />
      
      <main className="content-above-bubbles" style={{ flex: 1, padding: '100px 2rem 5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <div className="hero-badge" style={{ margin: '0 auto 1rem auto' }}>Insights & Updates</div>
            <h1 className="section-title">The <span className="text-gradient">Regen Journal</span></h1>
            <p className="section-subtitle">Deep dives into the technology and policy driving the circular battery economy.</p>
          </div>

          {/* Featured Post */}
          {posts.filter(p => p.featured).map(post => (
            <div key={post.id} className="glass-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0', borderRadius: '32px', overflow: 'hidden', marginBottom: '4rem', padding: '0', border: '1px solid var(--glass-border)' }}>
              <div style={{ height: '400px', overflow: 'hidden' }}>
                <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{post.category}</div>
                <h2 style={{ fontSize: '2.25rem', marginBottom: '1.5rem', lineHeight: '1.2', color: 'var(--text-main)' }}>{post.title}</h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>{post.excerpt}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: 'auto' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff' }}>
                    {post.author[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{post.author}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{post.date}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Post Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
            {posts.filter(p => !p.featured).map(post => (
              <div key={post.id} className="glass-panel blog-card" style={{ padding: '0', borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid var(--glass-border)', transition: 'all 0.3s ease' }}>
                <div style={{ height: '220px', overflow: 'hidden' }}>
                  <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.8rem', marginBottom: '0.75rem', textTransform: 'uppercase' }}>{post.category}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)', lineHeight: '1.3' }}>{post.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.5' }}>{post.excerpt}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{post.date}</span>
                    <button className="text-gradient" style={{ background: 'none', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      Read More
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
