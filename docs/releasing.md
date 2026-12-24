# Releasing a version

## Android signing key (once)

Android only installs an update over an existing app when both are signed with the same key. Create one key, keep it forever, and never commit it. If it is lost, users have to uninstall the app, which deletes its data.

1. Create the key, using `keytool` from Java. Choose a strong password when asked:

   ```powershell
   keytool -genkeypair -v -storetype PKCS12 -keystore "$HOME\masroofy.jks" -alias masroofy -keyalg RSA -keysize 4096 -validity 10000
   ```

2. Save the file **and** its password somewhere safe outside this computer, such as a password manager.
3. Copy the key as text:

   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("$HOME\masroofy.jks")) | Set-Clipboard
   ```

4. On GitHub, open **Settings > Secrets and variables > Actions** and add two secrets:
   - `ANDROID_KEYSTORE_BASE64`: paste the copied text
   - `ANDROID_KEYSTORE_PASSWORD`: the password

## Test a build without releasing

On GitHub, open **Actions > Build and release > Run workflow**. The APK and IPA appear at the bottom of the finished run. Without the signing key, the APK uses a public test key, so do not keep real data in it.

## Publish a release

1. Set the same new version in `app.json` and `package.json`, and update `CHANGELOG.md`.
2. Merge to `main` and wait for the tests to pass.
3. Create and push the matching tag, for example:

   ```powershell
   git tag v0.1.0
   ```

   ```powershell
   git push origin v0.1.0
   ```

GitHub Actions runs the tests, builds both apps and publishes the release.
