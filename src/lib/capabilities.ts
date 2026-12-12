export interface Capabilities {
  reducedMotion: boolean;
  webgl: boolean;
  lowPower: boolean;
  use3D: boolean;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Reads device hints once; the interactive scene only runs where motion and GPU support allow it. */
export function detectCapabilities(): Capabilities {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const lowPower = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || Boolean(nav.connection?.saveData);
  const webgl = hasWebGL();
  const preference = new URLSearchParams(window.location.search).get('3d');
  const use3D = preference === 'off' ? false : preference === 'on' ? webgl : webgl && !lowPower && !reducedMotion;
  return { reducedMotion, webgl, lowPower, use3D };
}
