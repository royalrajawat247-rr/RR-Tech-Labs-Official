import { PhotoThumbIcon } from '../PhotoThumbIcon';

interface DockIconProps {
  active?: boolean;
}

/**
 * Crisp, high-contrast rounded photorealistic miniature photo-thumbnail icons
 * for the floating curved smoked-glass bottom navigation dock.
 */
export function Home3DIcon({ active }: DockIconProps) {
  return (
    <PhotoThumbIcon
      icon="home"
      size={26}
      rounded="lg"
      active={active}
      ringColor={active ? '#38BDF8' : undefined}
    />
  );
}

export function Apps3DIcon({ active }: DockIconProps) {
  return (
    <PhotoThumbIcon
      icon="apps"
      size={26}
      rounded="lg"
      active={active}
      ringColor={active ? '#C084FC' : undefined}
    />
  );
}

export function Studio3DIcon({ active }: DockIconProps) {
  return (
    <PhotoThumbIcon
      icon="studio"
      size={26}
      rounded="lg"
      active={active}
      ringColor={active ? '#38BDF8' : undefined}
    />
  );
}

export function About3DIcon({ active }: DockIconProps) {
  return (
    <PhotoThumbIcon
      icon="about"
      size={26}
      rounded="lg"
      active={active}
      ringColor={active ? '#FB923C' : undefined}
    />
  );
}

export function Settings3DIcon({ active }: DockIconProps) {
  return (
    <PhotoThumbIcon
      icon="settings"
      size={26}
      rounded="lg"
      active={active}
      ringColor={active ? '#34D399' : undefined}
    />
  );
}
