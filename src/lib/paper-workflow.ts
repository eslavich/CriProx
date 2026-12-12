import type { Settings } from './types';

export const PAPER_SIZES: Record<
  Settings['paper'],
  { width: number; height: number; name: string; shortName: string; filenameLabel: string }
> = {
  letter: {
    width: 215.9,
    height: 279.4,
    name: 'US Letter',
    shortName: 'Letter',
    filenameLabel: 'US-Letter',
  },
  a4: { width: 210, height: 297, name: 'A4', shortName: 'A4', filenameLabel: 'A4' },
  tabloid: {
    width: 279.4,
    height: 431.8,
    name: 'Tabloid (11 × 17 in)',
    shortName: 'Tabloid',
    filenameLabel: 'Tabloid',
  },
};

export function supportsRegisteredLayouts(machine: Settings['machine']) {
  return machine === 'maker' || machine === 'explore';
}

export function availableSheetProfiles(settings: Pick<Settings, 'paper' | 'machine'>) {
  const registered = supportsRegisteredLayouts(settings.machine);
  if (settings.paper === 'tabloid') return registered ? (['twelve'] as Settings['profile'][]) : [];
  const profiles: Settings['profile'][] = [];
  if (settings.machine !== 'manual') profiles.push('expanded');
  if (registered) {
    if (settings.paper === 'letter') profiles.push('seven');
    profiles.push('eight');
  }
  profiles.push('nine');
  return profiles;
}

export function paperWorkflow(settings: Pick<Settings, 'paper' | 'profile'>) {
  const outputPaper = PAPER_SIZES[settings.paper].name;
  if (settings.profile === 'twelve')
    return {
      outputPaper,
      designSpacePaper: outputPaper,
      systemPaper: outputPaper,
      usesTabloidSetup: false,
      capturesTabloid: false,
      printsOnTabloid: true,
    } as const;
  if (settings.profile === 'nine')
    return {
      outputPaper,
      designSpacePaper: outputPaper,
      systemPaper: outputPaper,
      usesTabloidSetup: false,
      capturesTabloid: false,
      printsOnTabloid: false,
    } as const;
  if (settings.profile === 'eight')
    return {
      outputPaper,
      designSpacePaper: 'Tabloid (11 × 17 in)',
      systemPaper: 'Tabloid (11 × 17 in)',
      usesTabloidSetup: true,
      capturesTabloid: true,
      printsOnTabloid: false,
    } as const;
  return {
    outputPaper,
    designSpacePaper: 'Tabloid (11 × 17 in)',
    systemPaper: outputPaper,
    usesTabloidSetup: true,
    capturesTabloid: false,
    printsOnTabloid: false,
  } as const;
}
