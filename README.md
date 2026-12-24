# Masroofy · مصروفي

[![Tests](https://github.com/mahmoud-abdelsabour/Masroofy/actions/workflows/ci.yml/badge.svg)](https://github.com/mahmoud-abdelsabour/Masroofy/actions/workflows/ci.yml)

A private, offline money tracker for iPhone and Android, in Arabic and English. It shows where every pound goes, what you own in total (cash, bank, currencies and gold), and how close you are to your savings goals.

**Status:** project setup. The current app is a placeholder used to test builds and installation. See the [roadmap](docs/roadmap.md).

## Built with

React Native, Expo SDK 58, Expo Router and TypeScript. Tests use Jest and React Native Testing Library. GitHub Actions builds the APK and IPA.

## Run it

You need Node.js 22.13 or newer, and the Expo Go app on your phone.

```sh
npm install
npx expo start
```

Scan the QR code with your phone, on the same Wi-Fi as your computer. If it cannot connect, use `npx expo start --tunnel`.

| Command | What it does |
|---|---|
| `npm test` | Runs the tests |
| `npm run check` | Runs types, lint and tests, as GitHub Actions does |
| `npm run web` | Opens a quick preview in the browser |

## Documentation

- [Roadmap](docs/roadmap.md)
- [Decisions](docs/decisions.md): what was chosen and why
- [Installing on a phone](docs/installing.md): AltStore on iPhone, APK on Android
- [Releasing a version](docs/releasing.md)
- [Design prompt](docs/design/claude-design-prompt.md)
- [Changelog](CHANGELOG.md)
