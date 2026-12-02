import type { CloudHour, Destination, NightScore } from '@/lib/types';
import { DESTINATIONS } from '@/data/destinations';
import { computeNights } from '@/lib/score/nights';
import { extendWithOutlook } from '@/lib/sources/extend';
import { getKpForecast, getOpenMeteo, getOpenMeteoAll, getOutlook } from '@/lib/sources/fetchers';
import type { OpenMeteoParsed, WeatherHour } from '@/lib/sources/openMeteo';
import { localDateKey } from '@/lib/time';
import { currentTime } from '@/lib/clock';

const FORECAST_HORIZON_DAYS = 7;

export interface SourceHealth {
  kp: boolean;
  cloud: boolean;
  outlook: boolean;
}

export interface DestinationForecast {
  /** Tonight first, up to 7 nights */
  nights: NightScore[];
  tonight: NightScore | null;
  weatherHours: WeatherHour[];
  cloudHours: CloudHour[];
  /** When this forecast was assembled, UTC ISO */
  updatedUtc: string;
  sources: SourceHealth;
}

/**
 * Cloud/weather for one destination out of a single site-wide Open-Meteo
 * batch request. Every known destination shares one URL and therefore one
 * fetch-cache entry; per-destination fetches once pushed a Worker
 * invocation past Cloudflare's subrequest cap. Destinations outside the
 * registry (unit-test synthetics) fall back to a single-location call.
 */
function getMeteoFor(destination: Destination): Promise<OpenMeteoParsed | null> {
  const index = DESTINATIONS.findIndex((d) => d.slug === destination.slug);
  if (index === -1) return getOpenMeteo(destination.coords);
  return getOpenMeteoAll(DESTINATIONS.map((d) => d.coords)).then((all) => all[index] ?? null);
}

/**
 * Assemble the full visibility forecast for one destination.
 * Feed failures degrade (missing cloud -> neutral sky; missing Kp -> no
 * nights + health flag) instead of throwing.
 */
export async function getDestinationForecast(
  destination: Destination,
  now: Date = currentTime(),
): Promise<DestinationForecast> {
  const [kp, outlook, meteo] = await Promise.all([
    getKpForecast(),
    getOutlook(),
    getMeteoFor(destination),
  ]);

  const sources: SourceHealth = { kp: kp !== null, cloud: meteo !== null, outlook: outlook !== null };
  const today = localDateKey(now, destination.timezone);

  const nights =
    kp === null
      ? []
      : computeNights({
          destination,
          kpEntries: extendWithOutlook(kp, outlook, now, FORECAST_HORIZON_DAYS),
          cloudHours: meteo?.cloudHours ?? [],
        })
          .filter((n) => n.dateLocal >= today)
          .slice(0, FORECAST_HORIZON_DAYS);

  return {
    nights,
    tonight: nights.find((n) => n.dateLocal === today) ?? null,
    weatherHours: meteo?.weatherHours ?? [],
    cloudHours: meteo?.cloudHours ?? [],
    updatedUtc: now.toISOString(),
    sources,
  };
}
