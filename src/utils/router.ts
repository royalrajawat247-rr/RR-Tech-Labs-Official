export type PageRoute = 'home' | 'apps' | '3d-lab' | 'about' | 'legal' | 'not-found';

export type AppAnchorId =
  | 'app1'
  | 'app2'
  | 'app3'
  | 'app4'
  | 'app5'
  | 'app6'
  | 'app7'
  | 'app8'
  | 'app9'
  | 'app10'
  | 'app11'
  | 'app12';

const VALID_ROUTES: readonly Exclude<PageRoute, 'not-found'>[] = [
  'home',
  'apps',
  '3d-lab',
  'about',
  'legal',
];

const APP_ANCHORS: readonly AppAnchorId[] = [
  'app1',
  'app2',
  'app3',
  'app4',
  'app5',
  'app6',
  'app7',
  'app8',
  'app9',
  'app10',
  'app11',
  'app12',
];

const HOME_SECTION_ANCHORS: readonly string[] = [
  'service-packages-section',
  'project-inquiry-card',
  'benchmark-section',
];

export function parseHashRoute(rawHash: string): PageRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) {
    return 'home';
  }
  if ((APP_ANCHORS as readonly string[]).includes(cleaned)) {
    return 'apps';
  }
  if ((HOME_SECTION_ANCHORS as readonly string[]).includes(cleaned)) {
    return 'home';
  }
  if ((VALID_ROUTES as readonly string[]).includes(cleaned)) {
    return cleaned as PageRoute;
  }
  return 'not-found';
}

export function extractAppAnchor(rawHash: string): AppAnchorId | null {
  const cleaned = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((APP_ANCHORS as readonly string[]).includes(cleaned)) {
    return cleaned as AppAnchorId;
  }
  return null;
}

export function formatRouteHash(route: PageRoute): string {
  return route === 'not-found' ? '#home' : `#${route}`;
}
