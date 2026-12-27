import { OFFICIAL_APPS } from '../data/catalog';
import type { SiteDictionary } from '../data/i18n';
import type { AppAnchorId } from './router';
import type { AppAnalyticsMap } from './appAnalytics';

export interface AppChartDatum {
  appId: string;
  shortName: string;
  fullName: string;
  downloads: number;
  views: number;
  shares: number;
  slideInteractions: number;
  activeInteractions: number;
  status: 'Live' | 'Soon';
}

const COMPACT_LABELS: Record<AppAnchorId, string> = {
  app1: 'JobReady',
  app2: 'Pure PDF',
  app3: 'Passport ID',
  app4: 'Calc Vault',
  app5: 'Digital Seva',
  app6: 'AstroVani',
  app7: 'Live Sky 3D',
  app8: 'UPI Soundbox',
  app9: 'GST Khata',
  app10: 'Block Blast',
  app11: 'MusiAmp',
  app12: 'Command OS',
};

export function buildAppChartData(
  metrics: AppAnalyticsMap,
  copy: SiteDictionary
): AppChartDatum[] {
  return OFFICIAL_APPS.map((app) => {
    const rec = metrics[app.id];
    const fullName = copy.apps.items[app.id].name;
    const activeInteractions =
      rec.downloads + rec.views + rec.shares + rec.slideInteractions;

    return {
      appId: app.id,
      shortName: COMPACT_LABELS[app.id],
      fullName,
      downloads: rec.downloads,
      views: rec.views,
      shares: rec.shares,
      slideInteractions: rec.slideInteractions,
      activeInteractions,
      status: app.comingSoon ? 'Soon' : 'Live',
    };
  });
}
