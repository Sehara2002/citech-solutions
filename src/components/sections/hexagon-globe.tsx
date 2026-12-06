"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GlobeMethods } from "react-globe.gl";

const SITE_BLUE = "#1766e8";
const SRI_LANKA_AMBER = "#FFB020";
const SRI_LANKA = { lat: 7.87, lng: 80.77 };
const COUNTRY_CONNECTION_COUNT = 10;
const COUNTRY_CONNECTION_INTERVAL = 4800;
const EXCLUDED_COUNTRY_CODES = new Set(["ATA", "CYN", "ESH", "KOS", "SOL", "TWN"]);
const COUNTRY_CODE_PROPERTIES = [
  "ISO_A3_EH",
  "ISO_A3",
  "ADM0_A3",
  "ADM0_A3_IS",
  "ADM0_A3_UN",
  "ADM0_A3_WB",
];

const INDUSTRY_CONNECTIONS = [
  { id: "healthcare", label: "Health care", lat: 51.5074, lng: -0.1278 },
  { id: "education", label: "Education", lat: 1.3521, lng: 103.8198 },
  { id: "fitness", label: "Fitness", lat: 25.2048, lng: 55.2708 },
  { id: "migration", label: "Visa & Migration", lat: -37.8136, lng: 144.9631 },
];

const getSignalArcColor = () => [SRI_LANKA_AMBER, SITE_BLUE];

type CountryPosition = [number, number];
type CountryPolygonCoordinates = CountryPosition[][];
type CountryGeometry =
  | { type: "Polygon"; coordinates: CountryPolygonCoordinates }
  | { type: "MultiPolygon"; coordinates: CountryPolygonCoordinates[] };
type CountryFeature = {
  properties: Record<string, unknown>;
  geometry: CountryGeometry;
};
type CountryCollection = { features: unknown[] };
type CountryTarget = { code: string; name: string; lat: number; lng: number };

const Globe = dynamic(() => import("react-globe.gl"), {
  ssr: false,
  loading: () => <div className="hex-globe__loading" aria-hidden="true" />,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCountryPosition(value: unknown): value is CountryPosition {
  return (
    Array.isArray(value) &&
    value.length >= 2 &&
    typeof value[0] === "number" &&
    typeof value[1] === "number"
  );
}

function isCountryRing(value: unknown): value is CountryPosition[] {
  return Array.isArray(value) && value.length >= 3 && value.every(isCountryPosition);
}

function isCountryPolygon(value: unknown): value is CountryPolygonCoordinates {
  return Array.isArray(value) && value.length > 0 && value.every(isCountryRing);
}

function isCountryFeature(value: unknown): value is CountryFeature {
  if (!isRecord(value) || !isRecord(value.properties) || !isRecord(value.geometry)) {
    return false;
  }

  if (value.geometry.type === "Polygon") {
    return isCountryPolygon(value.geometry.coordinates);
  }

  return (
    value.geometry.type === "MultiPolygon" &&
    Array.isArray(value.geometry.coordinates) &&
    value.geometry.coordinates.every(isCountryPolygon)
  );
}

function getCountryCode(properties: Record<string, unknown>) {
  for (const property of COUNTRY_CODE_PROPERTIES) {
    const code = properties[property];
    if (typeof code === "string" && /^[A-Z]{3}$/.test(code)) return code;
  }

  return null;
}

function getRingCenter(ring: CountryPosition[]) {
  const points: CountryPosition[] = [];
  let previousLongitude = ring[0][0];

  for (const [longitude, latitude] of ring) {
    let adjustedLongitude = longitude;
    while (adjustedLongitude - previousLongitude > 180) adjustedLongitude -= 360;
    while (adjustedLongitude - previousLongitude < -180) adjustedLongitude += 360;
    points.push([adjustedLongitude, latitude]);
    previousLongitude = adjustedLongitude;
  }

  let doubleArea = 0;
  let centroidLongitude = 0;
  let centroidLatitude = 0;

  for (let index = 0; index < points.length; index += 1) {
    const current = points[index];
    const next = points[(index + 1) % points.length];
    const cross = current[0] * next[1] - next[0] * current[1];
    doubleArea += cross;
    centroidLongitude += (current[0] + next[0]) * cross;
    centroidLatitude += (current[1] + next[1]) * cross;
  }

  if (Math.abs(doubleArea) < 1e-8) {
    const average = points.reduce(
      (center, point) => ({
        lat: center.lat + point[1] / points.length,
        lng: center.lng + point[0] / points.length,
      }),
      { lat: 0, lng: 0 },
    );
    return { ...average, area: 0 };
  }

  const longitude = centroidLongitude / (3 * doubleArea);
  return {
    lat: centroidLatitude / (3 * doubleArea),
    lng: ((longitude + 180) % 360 + 360) % 360 - 180,
    area: Math.abs(doubleArea),
  };
}

function getCountryCenter(feature: CountryFeature) {
  const polygons =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
  let largestCenter: ReturnType<typeof getRingCenter> | null = null;

  for (const polygon of polygons) {
    const outerRing = polygon[0];
    if (!outerRing) continue;

    const center = getRingCenter(outerRing);
    if (!largestCenter || center.area > largestCenter.area) {
      largestCenter = center;
    }
  }

  return largestCenter;
}

function getCountryTargets(features: CountryFeature[]) {
  const targets = new Map<string, CountryTarget>();

  for (const feature of features) {
    const code = getCountryCode(feature.properties);
    const admin = feature.properties.ADMIN;
    const sovereign = feature.properties.SOVEREIGNT;

    if (
      !code ||
      EXCLUDED_COUNTRY_CODES.has(code) ||
      (admin !== sovereign && code !== "PSE")
    ) {
      continue;
    }

    const center = getCountryCenter(feature);
    if (!center) continue;

    targets.set(code, {
      code,
      name: typeof admin === "string" ? admin : code,
      lat: center.lat,
      lng: center.lng,
    });
  }

  if (!targets.has("TUV")) {
    targets.set("TUV", {
      code: "TUV",
      name: "Tuvalu",
      lat: -8.5211,
      lng: 179.1962,
    });
  }

  if (targets.size !== 195) {
    throw new Error(`Expected 195 country targets but found ${targets.size}.`);
  }

  return Array.from(targets.values());
}

function selectRandomCountries(
  countries: CountryTarget[],
  previousCodes: Set<string>,
) {
  const shuffled = [...countries];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  const selected = shuffled.slice(0, COUNTRY_CONNECTION_COUNT);
  if (selected.every((country) => previousCodes.has(country.code))) {
    const replacement = shuffled.find(
      (country) => !previousCodes.has(country.code),
    );
    if (replacement) selected[selected.length - 1] = replacement;
  }

  return selected;
}

function getHexPolygonColor(feature: object, activeCountryCodes: Set<string>) {
  if (!isRecord(feature) || !isRecord(feature.properties)) return SITE_BLUE;

  const code = getCountryCode(feature.properties);
  return code === "LKA" || (code !== null && activeCountryCodes.has(code))
    ? SRI_LANKA_AMBER
    : SITE_BLUE;
}

function getAngularDistance(
  first: { lat: number; lng: number },
  second: { lat: number; lng: number },
) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const firstLat = toRadians(first.lat);
  const secondLat = toRadians(second.lat);
  const latitudeDelta = secondLat - firstLat;
  const longitudeDelta = toRadians(second.lng - first.lng);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLat) *
      Math.cos(secondLat) *
      Math.sin(longitudeDelta / 2) ** 2;

  return 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function getFacingIndustry(view: { lat: number; lng: number }) {
  const closest = INDUSTRY_CONNECTIONS.reduce((nearest, connection) => {
    const distance = getAngularDistance(view, connection);
    return distance < nearest.distance
      ? { id: connection.id, distance }
      : nearest;
  }, { id: "", distance: Number.POSITIVE_INFINITY });

  return closest.distance < (65 * Math.PI) / 180 ? closest.id : null;
}

function isCountryCollection(value: unknown): value is CountryCollection {
  return isRecord(value) && Array.isArray(value.features);
}

export function HexagonGlobe() {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [countries, setCountries] = useState<CountryFeature[]>([]);
  const [countryTargets, setCountryTargets] = useState<CountryTarget[]>([]);
  const [activeCountries, setActiveCountries] = useState<CountryTarget[]>([]);
  const [dataError, setDataError] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      fetch("/geo/ne_110m_admin_0_countries.geojson", {
        signal: controller.signal,
      }),
      fetch("/geo/ne_50m_country_supplement.geojson", {
        signal: controller.signal,
      }),
    ])
      .then(async ([baseResponse, supplementResponse]) => {
        if (!baseResponse.ok || !supplementResponse.ok) {
          throw new Error(
            `Failed to load globe country data (${baseResponse.status}/${supplementResponse.status}).`,
          );
        }

        const [baseData, supplementData] = await Promise.all([
          baseResponse.json() as Promise<unknown>,
          supplementResponse.json() as Promise<unknown>,
        ]);

        if (
          !isCountryCollection(baseData) ||
          !isCountryCollection(supplementData)
        ) {
          throw new Error("The globe country data has an invalid format.");
        }

        const rawFeatures = [...baseData.features, ...supplementData.features];
        const features = rawFeatures.filter(isCountryFeature);
        if (features.length !== rawFeatures.length) {
          throw new Error("The globe country data contains invalid polygons.");
        }

        setCountries(features);
        setCountryTargets(getCountryTargets(features));
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;

        console.error("Could not load globe country data.", error);
        setDataError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (countryTargets.length !== 195) return;

    let previousCodes = new Set<string>();
    const updateActiveCountries = () => {
      const selected = selectRandomCountries(countryTargets, previousCodes);
      previousCodes = new Set(selected.map((country) => country.code));
      setActiveCountries(selected);
    };

    updateActiveCountries();
    const intervalId = window.setInterval(
      updateActiveCountries,
      COUNTRY_CONNECTION_INTERVAL,
    );

    return () => window.clearInterval(intervalId);
  }, [countryTargets]);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateRotation = () => {
      setReduceMotion(motionPreference.matches);
      const globe = globeRef.current;
      if (globe) globe.controls().autoRotate = !motionPreference.matches;
    };

    updateRotation();
    motionPreference.addEventListener("change", updateRotation);
    return () => motionPreference.removeEventListener("change", updateRotation);
  }, []);

  const enableRotation = () => {
    const globe = globeRef.current;
    if (globe) {
      globe.pointOfView({ ...SRI_LANKA, altitude: 2.5 }, 0);
      globe.controls().autoRotate = !window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
    }
  };

  const handleViewChange = (view: { lat: number; lng: number }) => {
    const nextIndustry = getFacingIndustry(view);
    setActiveIndustry((current) =>
      current === nextIndustry ? current : nextIndustry,
    );
  };

  const activeCountryCodes = useMemo(
    () => new Set(activeCountries.map((country) => country.code)),
    [activeCountries],
  );
  const getCountryColor = useCallback(
    (feature: object) => getHexPolygonColor(feature, activeCountryCodes),
    [activeCountryCodes],
  );

  return (
    <div
      className="hex-globe"
      role="group"
      aria-label="Global service coverage across 195 countries, with ten destinations connected at a time"
    >
      {dataError ? (
        <span className="hex-globe__error" role="alert">
          Globe visualization unavailable
        </span>
      ) : (
        <>
          <div className="hex-globe__renderer">
            <Globe
              ref={globeRef}
              width={560}
              height={560}
              backgroundColor="rgba(0, 0, 0, 0)"
              globeImageUrl="/geo/earth-surface.png"
              atmosphereColor={SITE_BLUE}
              hexPolygonsData={countries}
              hexPolygonResolution={3}
              hexPolygonAltitude={0.008}
              hexPolygonMargin={0.18}
              hexPolygonUseDots={false}
              hexPolygonColor={getCountryColor}
              hexPolygonsTransitionDuration={0}
              arcsData={activeCountries}
              arcStartLat={SRI_LANKA.lat}
              arcStartLng={SRI_LANKA.lng}
              arcStartAltitude={0.015}
              arcEndLat="lat"
              arcEndLng="lng"
              arcEndAltitude={0.015}
              arcColor={getSignalArcColor}
              arcAltitude={0.2}
              arcDashLength={0.22}
              arcDashGap={0.15}
              arcDashAnimateTime={reduceMotion ? 0 : 2400}
              arcsTransitionDuration={0}
              pointsData={activeCountries}
              pointColor={SRI_LANKA_AMBER}
              pointAltitude={0.018}
              pointRadius={0.42}
              pointsTransitionDuration={0}
              animateIn={false}
              onZoom={handleViewChange}
              onGlobeReady={enableRotation}
            />
          </div>
          <ul
            className="hex-globe__cards"
            aria-label="Services available worldwide"
          >
            {INDUSTRY_CONNECTIONS.map((industry) => (
              <li
                key={industry.id}
                className={`hex-globe__card hex-globe__card--${industry.id}`}
                data-active={activeIndustry === industry.id}
              >
                <span className="hex-globe__card-dot" aria-hidden="true" />
                <span className="hex-globe__card-title">{industry.label}</span>
                <span className="hex-globe__card-caption">Available worldwide</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
