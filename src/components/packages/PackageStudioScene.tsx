import type { ServicePackageItem } from '../../utils/servicePackages';
import { ScaledMockupStage } from './MockupDevicePrimitives';
import { PackageSlidesCatalogApp } from './PackageSlidesCatalogApp';
import { PackageSlidesDigitalCard } from './PackageSlidesDigitalCard';
import { PackageSlidesPortfolio } from './PackageSlidesPortfolio';

interface PackageStudioSceneProps {
  packageId: ServicePackageItem['id'];
  slideIndex: number;
  expanded?: boolean;
}

/**
 * Renders 15 photorealistic, razor-sharp 1280×720 HD studio mockups
 * (5 slides per package × 3 packages) proving each checkmark feature directly.
 */
export function PackageStudioScene({
  packageId,
  slideIndex,
}: PackageStudioSceneProps) {
  const safeIndex = ((slideIndex % 5) + 5) % 5;

  return (
    <ScaledMockupStage>
      {packageId === 'digital-card' && <PackageSlidesDigitalCard slideIndex={safeIndex} />}
      {packageId === 'catalog-webapp' && <PackageSlidesCatalogApp slideIndex={safeIndex} />}
      {packageId === 'custom-portfolio' && <PackageSlidesPortfolio slideIndex={safeIndex} />}
    </ScaledMockupStage>
  );
}
