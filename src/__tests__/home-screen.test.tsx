import { render, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import HomeScreen from '@/app/index';
import { Colors } from '@/constants/theme';

jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { version: '9.8.7' } },
}));

describe('HomeScreen', () => {
  afterEach(() => jest.restoreAllMocks());

  it('shows the app name in English and Arabic, and the app version', async () => {
    await render(<HomeScreen />);

    expect(screen.getByRole('header', { name: 'Masroofy' })).toBeOnTheScreen();
    expect(screen.getByText('مصروفي')).toBeOnTheScreen();
    expect(screen.getByText('Version 9.8.7')).toBeOnTheScreen();
  });

  it.each(['light', 'dark'] as const)('uses the %s colors when the phone does', async (scheme) => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(scheme);
    await render(<HomeScreen />);

    expect(screen.getByText('Masroofy')).toHaveStyle({ color: Colors[scheme].textPrimary });
  });
});
