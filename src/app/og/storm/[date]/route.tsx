import { ImageResponse } from 'next/og';
import { DESTINATIONS } from '@/data/destinations';
import { currentTime } from '@/lib/clock';
import { gScaleFor } from '@/lib/storm';
import { dayTense, parseStormDate, visibilityAt } from '@/lib/stormNights';
import { loadStormNight } from '@/features/storm/stormNightData';
import { dateLabel, formatKp } from '@/features/storm/format';
import { SITE_NAME } from '@/features/seo/jsonLd';
import { en } from '@/i18n/messages/en';

export const revalidate = 1800;

const WIDTH = 1200;
const HEIGHT = 630;
const MAX_NAMES = 6;
/** Seconds a settled (fully measured) day's image may be cached. */
const SETTLED_MAX_AGE_S = 604800;
const LIVE_MAX_AGE_S = 1800;

const TONES = { quiet: '#9fb0cc', aurora: '#5ef0a8', storm: '#ff7a8a' };

function toneFor(kp: number): string {
  if (kp >= 7) return TONES.storm;
  if (kp >= 5) return TONES.aurora;
  return TONES.quiet;
}

interface RouteContext {
  params: Promise<{ date: string }>;
}

/** 1200x630 share card for one storm night (English; the numbers carry it). */
export async function GET(_request: Request, { params }: RouteContext) {
  const now = currentTime();
  const date = parseStormDate((await params).date, now);
  const night = date ? await loadStormNight(date, now) : null;
  if (!date || !night) return new Response('Not found', { status: 404 });

  const g = gScaleFor(night.maxKp);
  const tone = toneFor(night.maxKp);
  const visible = visibilityAt(night.maxKp, DESTINATIONS)
    .filter((r) => r.reach === 'visible')
    .map((r) => r.place.name);
  const names =
    visible.length > MAX_NAMES ? `${visible.slice(0, MAX_NAMES).join(', ')} +${visible.length - MAX_NAMES}` : visible.join(', ');
  const tense = dayTense(date, now);
  const when = tense === 'today' ? 'Tonight' : dateLabel(date, 'en');
  const levelText = g.level === 'G0' ? en.storm.gNames.G0 : `${g.level} · ${en.storm.gNames[g.level]}`;
  const settled = tense === 'past' && !night.hasForecast;

  const image = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(160deg, #16203e 0%, #0f1426 55%, #0b0f1d 100%)',
          color: '#e9eef8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 36, color: '#9fb0cc' }}>{when}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 32, marginTop: 8 }}>
            <div style={{ display: 'flex', fontSize: 168, fontWeight: 700, color: tone, letterSpacing: -6 }}>
              {`Kp ${formatKp(night.maxKp)}`}
            </div>
            <div style={{ display: 'flex', fontSize: 44, color: '#e9eef8' }}>{levelText}</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', fontSize: 32, color: '#9fb0cc' }}>
            {visible.length > 0 ? 'Northern lights visible from' : 'Too quiet for our destinations'}
          </div>
          {visible.length > 0 && (
            <div style={{ display: 'flex', fontSize: 44, lineHeight: 1.2 }}>{names}</div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, color: '#9fb0cc' }}>
          <div style={{ display: 'flex', color: '#5ef0a8' }}>{SITE_NAME}</div>
          <div style={{ display: 'flex' }}>auroravisible.com</div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT },
  );
  image.headers.set(
    'Cache-Control',
    `public, max-age=${settled ? SETTLED_MAX_AGE_S : LIVE_MAX_AGE_S}`,
  );
  return image;
}
