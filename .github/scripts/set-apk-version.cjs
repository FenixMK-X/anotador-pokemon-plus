const fs = require('fs');

// 1. Read version from src/lib/version.ts
const vContent = fs.readFileSync('src/lib/version.ts', 'utf8');
const match = vContent.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
const webVer = match ? match[1] : '50.3';

// 2. Compute APK version and versionCode
const parts = webVer.split('.');
const major = parts[0] || '50';
const minor = parts[1] || '0';
const m1 = major.length > 1 ? major[0] : '0';
const m2 = major.length > 1 ? major[1] : major[0];
const apkVer = `${m1}.${m2}.${minor}`;
const vCode = parseInt(m1, 10) * 10000 + parseInt(m2, 10) * 1000 + parseInt(minor, 10);
const apkName = `Megalocker-Tracker-v${apkVer}.apk`;

console.log(`Web Version: ${webVer}`);
console.log(`APK Version: ${apkVer}`);
console.log(`Version Code: ${vCode}`);
console.log(`APK Filename: ${apkName}`);

// 3. Update android/app/build.gradle if it exists
const gradlePath = 'android/app/build.gradle';
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${vCode}`);
  gradle = gradle.replace(/versionName\s+['"][^'"]+['"]/, `versionName "${apkVer}"`);
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated ${gradlePath} with versionCode ${vCode} and versionName "${apkVer}"`);
}

// 4. Export to GITHUB_OUTPUT and GITHUB_ENV if in GitHub Actions
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `apk_version=${apkVer}\nversion_code=${vCode}\napk_name=${apkName}\nweb_version=${webVer}\n`
  );
}
if (process.env.GITHUB_ENV) {
  fs.appendFileSync(
    process.env.GITHUB_ENV,
    `APK_VERSION=${apkVer}\nVERSION_CODE=${vCode}\nAPK_NAME=${apkName}\nWEB_VERSION=${webVer}\n`
  );
}
