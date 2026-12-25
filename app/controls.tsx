'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { profile } from './content';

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
  const [days, setDays] = useState<Day[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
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
        setDays(contributions.slice(-365));
      })
      .catch(() => setDays([]))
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
      <div className="calendar">
        <div
          className="weeks"
          style={{
            gridTemplateColumns:
              'repeat(' + Math.ceil((offset + days.length) / 7) + ',1fr)',
          }}
        >
          {days.map((d, i) => (
            <span
              key={d.date}
              data-level={d.level}
              title={d.date + ' · ' + d.count + ' contributions'}
              style={{
                gridRow: ((i + offset) % 7) + 1,
                gridColumn: Math.floor((i + offset) / 7) + 1,
              }}
            />
          ))}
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
