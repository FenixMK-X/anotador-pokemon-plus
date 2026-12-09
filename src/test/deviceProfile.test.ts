import { describe, it, expect } from 'vitest';
import { computeDeviceProfile } from '@/hooks/useDeviceProfile';

describe('computeDeviceProfile', () => {
  it('celular en vertical (navegador o APK) es phone', () => {
    expect(computeDeviceProfile(375, 812, true, false).kind).toBe('phone');
    expect(computeDeviceProfile(412, 915, true, true).kind).toBe('phone');
  });

  it('el APK en un celular girado sigue siendo phone', () => {
    expect(computeDeviceProfile(915, 412, true, true).kind).toBe('phone');
  });

  it('tablet en vertical es tablet', () => {
    expect(computeDeviceProfile(768, 1024, true, false).kind).toBe('tablet');
    expect(computeDeviceProfile(1024, 1366, true, false).kind).toBe('tablet');
  });

  it('PC con mouse es desktop', () => {
    const p = computeDeviceProfile(1366, 768, false, false);
    expect(p.kind).toBe('desktop');
    expect(p.isTouch).toBe(false);
    expect(p.isLandscape).toBe(true);
  });

  it('una tablet grande en horizontal se trata como PC', () => {
    expect(computeDeviceProfile(1366, 1024, true, false).kind).toBe('desktop');
  });
});
