'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const WA_NUMBER = '+85292318254';

const navServices = [
  { href: '/mso', tc: 'Sandbox MSO', sc: 'Sandbox MSO', en: 'Sandbox MSO' },
  { href: '/licensing', tc: 'Sandbox Licensing', sc: 'Sandbox Licensing', en: 'Sandbox Licensing' },
  { href: '/compliance', tc: 'Sandbox Compliance', sc: 'Sandbox Compliance', en: 'Sandbox Compliance' },
  { href: '/packages', tc: 'Sandbox Marketplace', sc: 'Sandbox Marketplace', en: 'Sandbox Marketplace' },
];

const navCorporate = [
  { href: '/corporate', tc: 'Sandbox Corporate', sc: 'Sandbox Corporate', en: 'Sandbox Corporate' },
  { href: '/corporate?tab=incorporation', tc: '公司註冊', sc: '公司注册', en: 'Incorporation' },
  { href: '/corporate?tab=comsec', tc: '公司秘書', sc: '公司秘书', en: 'Company Secretary' },
  { href: '/corporate?tab=accounting', tc: '會計及稅務', sc: '会计及税务', en: 'Accounting & Tax' },
  { href: '/corporate?tab=hr', tc: '人才及簽證', sc: '人才及签证', en: 'HR & Visas' },
];

type Locale = 'zh-Hant' | 'en' | 'zh-Hans';

interface Props {
  locale: Locale;
  waNumber?: string;
}

const localeName: Record<Locale, string> = {
  'zh-Hant': '繁中',
  'en': 'EN',
  'zh-Hans': '简中',
};

const t = (locale: Locale, tc: string, en: string, sc: string) =>
  locale === 'en' ? en : locale === 'zh-Hans' ? sc : tc;

const localePath = (locale: Locale, path: string) =>
  locale === 'zh-Hant' ? path : `/${locale}${path === '/' ? '' : path}`;

export default function SiteHeader({ locale, waNumber = WA_NUMBER }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close mobile menu on click outside
  useEffect(() => {
    if (!mobileOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-mobile-nav]') && !target.closest('[data-hamburger]')) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, [mobileOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-lang-switcher]')) setLangOpen(false);
    };
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, [langOpen]);

  const switchLocale = (l: Locale) => {
    const path = window.location.pathname.replace(/^\/(zh-Hans|en)/, '') || '/';
    const target = l === 'zh-Hant' ? path : `/${l}${path}`;
    setLangOpen(false);
    window.location.href = target;
  };

  const waHref = `https://wa.me/${waNumber.replace(/\D/g, '')}?text=${encodeURIComponent(t(locale, 'Hi，我想查詢合規及牌照服務', 'Hi, I would like to ask about compliance and licensing', 'Hi，我想咨询合规及牌照服务'))}`;

  return (
    <>
      <div style={{ height: 5, background: 'linear-gradient(90deg,#EF4444 0%,#B91C1C 100%)', width: '100%' }} />
      <header
        style={{
          position: 'sticky', top: 0, zIndex: 1000,
          background: '#fff',
          borderBottom: `1px solid ${scrolled ? '#E2E8F0' : 'transparent'}`,
          boxShadow: scrolled ? '0 2px 20px rgba(15,37,87,.12)' : 'none',
          transition: 'box-shadow .3s, border-color .3s',
        }}
      >
        <div className="hdr-bar">
          {/* Logo */}
          <Link href={localePath(locale, '/')} className="hdr-logo" style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: '1.2rem', color: '#0F2557', letterSpacing: '.05em', whiteSpace: 'nowrap', textDecoration: 'none' }}>
            SANDBOX <span style={{ color: '#EF4444' }}>GROUP</span>
            <small className="hdr-tag" style={{ fontSize: '.55rem', fontWeight: 600, letterSpacing: '.12em', color: '#64748B', textTransform: 'uppercase', marginTop: -2 }}>
              Compliance · Licensing · Corporate Services
            </small>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="desktop-nav">
            <Link href={localePath(locale, '/')} style={navLinkStyle}>
              {t(locale, '主頁', 'Home', '主页')}
            </Link>
            <Link href={localePath(locale, '/about')} style={navLinkStyle}>
              {t(locale, '關於我們', 'About Us', '关于我们')}
            </Link>

            {/* Services dropdown */}
            <div style={{ position: 'relative' }} className="dropdown">
              <button type="button" aria-haspopup="true" style={{ ...navLinkStyle, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                {t(locale, '服務範疇', 'Services', '服务范畴')} <span aria-hidden="true" style={{ fontSize: '.6rem' }}>▾</span>
              </button>
              <div style={dropdownMenuStyle}>
                {navServices.map(s => (
                  <Link key={s.href} href={localePath(locale, s.href)} style={dropdownItemStyle}>
                    <span style={{ width: 6, height: 6, background: '#EF4444', borderRadius: '50%', flexShrink: 0, display: 'inline-block' }} />
                    {t(locale, s.tc, s.en, s.sc)}
                  </Link>
                ))}
              </div>
            </div>

            {/* Corporate dropdown */}
            <div style={{ position: 'relative' }} className="dropdown">
              <button type="button" aria-haspopup="true" style={{ ...navLinkStyle, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                {t(locale, '企業服務', 'Corporate', '企业服务')} <span aria-hidden="true" style={{ fontSize: '.6rem' }}>▾</span>
              </button>
              <div style={dropdownMenuStyle}>
                {navCorporate.map(s => (
                  <Link key={s.href} href={localePath(locale, s.href)} style={dropdownItemStyle}>
                    <span style={{ width: 6, height: 6, background: '#EF4444', borderRadius: '50%', flexShrink: 0, display: 'inline-block' }} />
                    {t(locale, s.tc, s.en, s.sc)}
                  </Link>
                ))}
              </div>
            </div>

            <Link href={localePath(locale, '/tech')} style={navLinkStyle}>{t(locale, '合規科技', 'RegTech', '合规科技')}</Link>
            <Link href={localePath(locale, '/insights')} style={navLinkStyle}>{t(locale, '專業見解', 'Insights', '专业见解')}</Link>
            <Link href={localePath(locale, '/contact')} style={navLinkStyle}>{t(locale, '聯絡我們', 'Contact', '联络我们')}</Link>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Language switcher */}
            <div style={{ position: 'relative' }} data-lang-switcher>
              <button
                onClick={() => setLangOpen(!langOpen)}
                aria-expanded={langOpen}
                aria-label={t(locale, '選擇語言', 'Choose language', '选择语言')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 12px', background: 'transparent',
                  border: `1.5px solid ${langOpen ? '#0F2557' : '#E2E8F0'}`,
                  borderRadius: 6, fontFamily: "'Montserrat',sans-serif",
                  fontSize: '.75rem', fontWeight: 700, color: '#0F2557',
                  cursor: 'pointer', whiteSpace: 'nowrap',
                }}
              >
                {localeName[locale]}
                <span style={{ fontSize: '.6rem', color: '#64748B', transition: 'transform .2s', transform: langOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
              </button>
              {langOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  background: '#fff', border: '1px solid #E2E8F0',
                  borderTop: '3px solid #0F2557', minWidth: 160,
                  zIndex: 9999, boxShadow: '0 12px 32px rgba(15,37,87,.12)',
                }}>
                  {(['zh-Hant', 'en', 'zh-Hans'] as Locale[]).map(l => (
                    <a key={l} href="#" onClick={e => { e.preventDefault(); switchLocale(l); }} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '11px 16px',
                      borderBottom: l === 'zh-Hans' ? 'none' : '1px solid #F1F5F9',
                      fontFamily: "'Montserrat',sans-serif", fontSize: '.78rem',
                      fontWeight: 600, color: l === locale ? '#0F2557' : '#334155',
                      background: l === locale ? '#F8FAFC' : 'transparent',
                    }}>
                      <span style={{ fontWeight: 800, fontSize: '.72rem', color: '#EF4444', width: 20 }}>
                        {l === 'zh-Hant' ? 'TC' : l === 'en' ? 'EN' : 'SC'}
                      </span>
                      {l === 'zh-Hant' ? '繁體中文' : l === 'en' ? 'English' : '简体中文'}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quotation CTA — links to the corporate quotation page */}
            <a
              href={localePath(locale, '/quotation/corporate')}
              className="wa-cta-desktop"
              style={{
                background: '#EF4444', color: '#fff',
                padding: '9px 18px', fontFamily: "'Noto Sans TC',sans-serif",
                fontSize: '.85rem', fontWeight: 700, display: 'inline-flex',
                alignItems: 'center', gap: 8, lineHeight: 1, textDecoration: 'none',
                transition: 'background .2s', whiteSpace: 'nowrap',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <path d="M8 9h2v4M14 9h2M14 13h2"/>
              </svg>
              <span style={{ fontSize: '.85rem', fontWeight: 700, lineHeight: 1 }}>
                {t(locale, '企業報價', 'Quotation', '企业报价')}
              </span>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              data-hamburger
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 8, flexShrink: 0, border: 'none', background: 'none', width: 44, height: 44 }}
              className="hamburger"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t(locale, '關閉選單', 'Close menu', '关闭菜单') : t(locale, '開啟選單', 'Open menu', '打开菜单')}
            >
              {mobileOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F2557" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F2557" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>
        </div>

      </header>

      {/* Mobile Nav — outside header to avoid sticky/fixed conflicts */}
      {/* Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        className={mobileOpen ? 'mob-backdrop mob-backdrop--open' : 'mob-backdrop'}
      />
      {/* Drawer */}
      <div
        data-mobile-nav
        className={mobileOpen ? 'mob-drawer mob-drawer--open' : 'mob-drawer'}
        style={{ top: scrolled ? 68 : 73, maxHeight: `calc(100vh - ${scrolled ? 68 : 73}px)` }}
      >
            {/* Top-level links */}
            {[
              { href: '/', label: t(locale, '主頁', 'Home', '主页') },
              { href: '/about', label: t(locale, '關於我們', 'About Us', '关于我们') },
            ].map(item => (
              <Link key={item.href} href={localePath(locale, item.href)} onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '14px 24px', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.95rem', color: '#334155', borderBottom: '1px solid #F1F5F9', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}

            {/* 服務範疇 section */}
            <div style={{ padding: '10px 24px 6px', fontFamily: "'Montserrat',sans-serif", fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', color: '#7A5F1A', textTransform: 'uppercase', background: '#FAFAFA', borderBottom: '1px solid #F1F5F9' }}>
              {t(locale, '服務範疇', 'Services', '服务范畴')}
            </div>
            {navServices.map(s => (
              <Link key={s.href} href={localePath(locale, s.href)} onClick={() => setMobileOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 24px 13px 32px', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.9rem', color: '#334155', borderBottom: '1px solid #F1F5F9', textDecoration: 'none' }}>
                <span style={{ width: 5, height: 5, background: '#EF4444', borderRadius: '50%', flexShrink: 0 }} />
                {t(locale, s.tc, s.en, s.sc)}
              </Link>
            ))}

            {/* 企業服務 section */}
            <div style={{ padding: '10px 24px 6px', fontFamily: "'Montserrat',sans-serif", fontSize: '.72rem', fontWeight: 700, letterSpacing: '.1em', color: '#7A5F1A', textTransform: 'uppercase', background: '#FAFAFA', borderBottom: '1px solid #F1F5F9' }}>
              {t(locale, '企業服務', 'Corporate', '企业服务')}
            </div>
            {navCorporate.map(s => (
              <Link key={s.href} href={localePath(locale, s.href)} onClick={() => setMobileOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 24px 13px 32px', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.9rem', color: '#334155', borderBottom: '1px solid #F1F5F9', textDecoration: 'none' }}>
                <span style={{ width: 5, height: 5, background: '#EF4444', borderRadius: '50%', flexShrink: 0 }} />
                {t(locale, s.tc, s.en, s.sc)}
              </Link>
            ))}

            {/* Remaining links */}
            {[
              { href: '/tech', label: t(locale, '合規科技', 'RegTech', '合规科技') },
              { href: '/insights', label: t(locale, '專業見解', 'Insights', '专业见解') },
              { href: '/contact', label: t(locale, '聯絡我們', 'Contact', '联络我们') },
            ].map(item => (
              <Link key={item.href} href={localePath(locale, item.href)} onClick={() => setMobileOpen(false)}
                style={{ display: 'block', padding: '14px 24px', fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.95rem', color: '#334155', borderBottom: '1px solid #F1F5F9', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}

            {/* Language switcher */}
            <div style={{ padding: '14px 24px', display: 'flex', gap: 8, borderBottom: '1px solid #F1F5F9' }}>
              {(['zh-Hant', 'en', 'zh-Hans'] as Locale[]).map(l => (
                <button key={l} onClick={() => { switchLocale(l); setMobileOpen(false); }} style={{
                  padding: '7px 16px', border: `1.5px solid ${l === locale ? '#0F2557' : '#E2E8F0'}`,
                  background: l === locale ? '#0F2557' : 'transparent',
                  color: l === locale ? '#fff' : '#64748B',
                  fontFamily: "'Montserrat',sans-serif", fontSize: '.75rem', fontWeight: 700,
                  cursor: 'pointer',
                }}>
                  {l === 'zh-Hant' ? '繁中' : l === 'en' ? 'EN' : '简中'}
                </button>
              ))}
            </div>

            {/* CTA */}
            <a href={localePath(locale, '/quotation/corporate')} onClick={() => setMobileOpen(false)}
              style={{ margin: '14px 24px 4px', display: 'block', textAlign: 'center', background: '#EF4444', color: '#fff', padding: '14px', fontFamily: "'Noto Sans TC',sans-serif", fontWeight: 700, fontSize: '.9rem', textDecoration: 'none' }}>
              {t(locale, '企業報價', 'Quotation', '企业报价')}
            </a>
      </div>

      {/* Floating WhatsApp FAB */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
          width: 56, height: 56, borderRadius: '50%',
          background: '#25D366',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37,211,102,.45)',
          transition: 'transform .2s, box-shadow .2s',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.1)';
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 28px rgba(37,211,102,.6)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)';
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 20px rgba(37,211,102,.45)';
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      <style>{`
        .hdr-bar{max-width:1200px;margin:0 auto;padding:0 24px;height:68px;display:flex;align-items:center;justify-content:space-between;gap:16px}
        .hdr-tag{display:block}
        @media(min-width:1041px){.hamburger{display:none!important}}
        @media(max-width:1040px){.desktop-nav,.wa-cta-desktop{display:none!important}}
        @media(max-width:560px){.hdr-bar{padding:0 14px;gap:8px}.hdr-tag{display:none}.hdr-logo{font-size:1.05rem!important}}
        .dropdown:hover > div:last-child,.dropdown:focus-within > div:last-child{display:block!important}

        /* Mobile backdrop */
        .mob-backdrop{
          position:fixed;inset:0;z-index:998;
          background:rgba(0,0,0,.38);
          opacity:0;pointer-events:none;
          transition:opacity .25s ease;
        }
        .mob-backdrop--open{opacity:1;pointer-events:auto;}

        /* Mobile drawer */
        .mob-drawer{
          position:fixed;left:0;right:0;z-index:999;
          background:#fff;
          border-top:3px solid #EF4444;
          box-shadow:0 12px 32px rgba(0,0,0,.15);
          overflow-y:auto;
          padding-bottom:16px;
          /* closed state */
          opacity:0;
          transform:translateY(-10px);
          pointer-events:none;
          visibility:hidden;
          transition:opacity .25s ease, transform .25s ease, visibility 0s linear .25s;
        }
        .mob-drawer--open{
          opacity:1;
          transform:translateY(0);
          pointer-events:auto;
          visibility:visible;
          transition:opacity .25s ease, transform .25s ease, visibility 0s linear 0s;
        }
      `}</style>
    </>
  );
}

const navLinkStyle: React.CSSProperties = {
  padding: '8px 12px',
  fontFamily: "'Noto Sans TC',sans-serif",
  fontSize: '.85rem',
  color: '#334155',
  fontWeight: 500,
  transition: 'color .2s',
  whiteSpace: 'nowrap',
  textDecoration: 'none',
};

const dropdownMenuStyle: React.CSSProperties = {
  display: 'none',
  position: 'absolute',
  top: '100%',
  left: 0,
  background: '#fff',
  border: '1px solid #E2E8F0',
  borderTop: '3px solid #EF4444',
  minWidth: 280,
  zIndex: 200,
  boxShadow: '0 12px 32px rgba(15,37,87,.12)',
};

const dropdownItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '13px 20px',
  fontFamily: "'Montserrat',sans-serif",
  fontSize: '.78rem',
  fontWeight: 700,
  letterSpacing: '.02em',
  color: '#0F2557',
  borderBottom: '1px solid #F1F5F9',
  textDecoration: 'none',
};
