// Injects a release signingConfig into android/app/build.gradle on prebuild.
// Credentials are read from Gradle properties (put them in ~/.gradle/gradle.properties,
// never in the repo):
//   DOMPETKU_UPLOAD_STORE_FILE=/abs/path/dompetku-release.keystore
//   DOMPETKU_UPLOAD_STORE_PASSWORD=...
//   DOMPETKU_UPLOAD_KEY_ALIAS=dompetku
//   DOMPETKU_UPLOAD_KEY_PASSWORD=...
// If they are missing, release falls back to the debug keystore so local builds still work.
const { withAppBuildGradle } = require('expo/config-plugins');

const MARKER = '// @dompetku/release-signing';

const RELEASE_SIGNING = `
        ${MARKER}
        release {
            if (project.hasProperty('DOMPETKU_UPLOAD_STORE_FILE')) {
                storeFile file(DOMPETKU_UPLOAD_STORE_FILE)
                storePassword DOMPETKU_UPLOAD_STORE_PASSWORD
                keyAlias DOMPETKU_UPLOAD_KEY_ALIAS
                keyPassword DOMPETKU_UPLOAD_KEY_PASSWORD
            }
        }`;

function applyReleaseSigning(gradle) {
  if (gradle.includes(MARKER)) return gradle;

  const withConfig = gradle.replace(
    /(signingConfigs\s*\{\s*debug\s*\{[^}]*\})/,
    `$1${RELEASE_SIGNING}`
  );
  if (withConfig === gradle) {
    throw new Error('withReleaseSigning: signingConfigs.debug block not found in app/build.gradle');
  }

  const withBuildType = withConfig.replace(
    /(release\s*\{[^{}]*?)signingConfig signingConfigs\.debug/,
    "$1signingConfig project.hasProperty('DOMPETKU_UPLOAD_STORE_FILE') ? signingConfigs.release : signingConfigs.debug"
  );
  if (withBuildType === withConfig) {
    throw new Error('withReleaseSigning: buildTypes.release signingConfig not found in app/build.gradle');
  }
  return withBuildType;
}

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== 'groovy') {
      throw new Error('withReleaseSigning: only Groovy build.gradle is supported');
    }
    cfg.modResults.contents = applyReleaseSigning(cfg.modResults.contents);
    return cfg;
  });
};
