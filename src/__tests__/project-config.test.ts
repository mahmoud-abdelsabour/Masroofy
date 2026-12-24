import appConfig from '../../app.json';
import packageJson from '../../package.json';

describe('project config', () => {
  it('keeps the app and package versions equal, because releases are tagged from them', () => {
    expect(appConfig.expo.version).toBe(packageJson.version);
  });

  it('keeps the app IDs, because changing them would install a second app without the old data', () => {
    expect(appConfig.expo.ios.bundleIdentifier).toBe('com.mahmoudabdelsabour.masroofy');
    expect(appConfig.expo.android.package).toBe('com.mahmoudabdelsabour.masroofy');
  });
});
