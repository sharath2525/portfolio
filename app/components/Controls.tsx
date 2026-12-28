'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { profile } from '../data/profile';

export function ThemeSwitch() {
  return (
    <button
      className="theme"
      aria-label="Toggle light and dark mode"
      onClick={() => {
        const root = document.documentElement;
        const dark = root.dataset.theme
          ? root.dataset.theme === 'dark'
          : matchMedia('(prefers-color-scheme: dark)').matches;
        root.dataset.theme = dark ? 'light' : 'dark';
        try {
          localStorage.setItem('portfolio-theme', root.dataset.theme);
        } catch {}
      }}
    >
      <Moon size={18} />
      <Sun size={18} />
    </button>
  );
}

type Day = { date: string; count: number; level: number };

export function Contributions() {
  const [active, setActive] = useState(0);
  const [tip, setTip] = useState('');
  const [days, setDays] = useState<Day[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(
      () => controller.abort(new DOMException('Timeout', 'TimeoutError')),
      10000,
    );
    const username = new URL(profile.github).pathname.slice(1);
    fetch(
      'https://github-contributions-api.jogruber.de/v4/' + username + '?y=last',
      { signal: controller.signal },
    )
      .then((response) => response.json())
      .then((data) => {
        const contributions = (data as { contributions?: unknown })
          .contributions;
        if (
          !Array.isArray(contributions) ||
          !contributions.every(
            (d) =>
              d &&
              Number.isInteger(d.count) &&
              Number.isInteger(d.level) &&
              Number.isFinite(Date.parse(d.date)),
          )
        )
          throw Error();
        if (!controller.signal.aborted) setDays(contributions.slice(-365));
      })
      .catch(() => {
        if (
          !controller.signal.aborted ||
          controller.signal.reason?.name === 'TimeoutError'
        )
          setDays([]);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  if (!days?.length)
    return (
      <output>
        {days
          ? 'Activity is unavailable here. View contributions on GitHub.'
          : 'Loading contributions…'}
      </output>
    );
  const offset = new Date(days[0].date).getUTCDay();
  return (
    <>
      <p>
        {days.reduce((sum, d) => sum + d.count, 0)} contributions in the last
        year
      </p>
      <output className="tip">
        {tip || 'Select a day or use the arrow keys to explore activity.'}
      </output>
      <div className="calendar">
        <div
          className="weeks"
          style={{
            gridTemplateColumns:
              'repeat(' + Math.ceil((offset + days.length) / 7) + ',1fr)',
          }}
        >
          {days.map((d, i) =>
            d.date.endsWith('-01') && i < days.length - 17 ? (
              <small
                key={'month' + d.date}
                style={{
                  gridRow: 1,
                  gridColumn: Math.floor((i + offset) / 7) + 1,
                }}
              >
                {new Date(d.date).toLocaleString('en', {
                  month: 'short',
                  timeZone: 'UTC',
                })}
              </small>
            ) : null,
          )}
          {days.map((d, i) => {
            const label =
              d.date +
              ' · ' +
              d.count +
              (d.count === 1 ? ' contribution' : ' contributions');
            return (
              <button
                type="button"
                aria-label={label}
                tabIndex={active === i ? 0 : -1}
                onMouseEnter={() => setTip(label)}
                onFocus={() => {
                  setActive(i);
                  setTip(label);
                }}
                onClick={() => setTip(label)}
                onKeyDown={(e) => {
                  const delta: Record<string, number> = {
                    ArrowLeft: -7,
                    ArrowRight: 7,
                    ArrowUp: -1,
                    ArrowDown: 1,
                    Home: -i,
                    End: days.length - 1 - i,
                  };
                  if (Object.hasOwn(delta, e.key)) {
                    e.preventDefault();
                    e.currentTarget.parentElement
                      ?.querySelectorAll('button')
                      [i + delta[e.key]]?.focus();
                  }
                }}
                key={d.date}
                data-level={d.level}
                title={label}
                style={{
                  gridRow: ((i + offset) % 7) + 2,
                  gridColumn: Math.floor((i + offset) / 7) + 1,
                }}
              />
            );
          })}
        </div>
      </div>
      <small className="legend">
        {days[0].date} – {days[days.length - 1].date} <b /> Less{' '}
        {[0, 1, 2, 3, 4].map((n) => (
          <i key={n} data-level={n} />
        ))}{' '}
        More
      </small>
    </>
  );
}

export function HyderabadTime() {
  const [time, setTime] = useState('UTC+5:30');
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    });
    const tick = () => setTime(clock.format(new Date()) + ' IST');
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  return <span>{time}</span>;
}
export function PageMotion() {
  const path = usePathname();
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('nav a'),
    );
    const progress = document.querySelector<HTMLElement>('.page-signal');
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight;
      progress?.style.setProperty(
        '--progress',
        Math.min(100, Math.max(0, height > 0 ? (scrollY / height) * 100 : 0)) +
          '%',
      );
      let current =
        path === '/' ? '#about' : path === '/certificates' ? '' : '#work';
      if (path === '/') {
        for (const a of links) {
          const el = document.getElementById(a.hash.slice(1));
          if (el && el.getBoundingClientRect().top <= innerHeight * 0.28)
            current = a.hash;
        }
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
          current = '#contact';
      }
      for (const a of links)
        if (a.hash === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            for (const entry of entries)
              if (entry.isIntersecting) {
                entry.target.classList.add('entered');
                observer?.unobserve(entry.target);
              }
          });
    document
      .querySelectorAll('main section:not(.intro)')
      .forEach((el) => observer?.observe(el));
    return () => {
      resize.disconnect();
      observer?.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, [path]);
  return <div aria-hidden className="page-signal" />;
}
