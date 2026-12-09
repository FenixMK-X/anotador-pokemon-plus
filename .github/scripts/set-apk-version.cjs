const fs = require('fs');

// 1. Leer la versión web desde src/lib/version.ts (fuente única de verdad).
//    Si no se puede leer, el build falla: nunca se publica un APK con versión inventada.
const vContent = fs.readFileSync('src/lib/version.ts', 'utf8');
const match = vContent.match(/APP_VERSION\s*=\s*['"](\d{2})\.(\d{1,2})['"]/);
if (!match) {
  console.error('ERROR: no se pudo leer APP_VERSION con formato "XY.Z" en src/lib/version.ts');
  process.exit(1);
}
const webVer = `${match[1]}.${match[2]}`;

// 2. Mapeo documentado en AGENTS.md: web XY.Z -> APK X.Y.Z, versionCode = X*10000 + Y*100 + Z.
//    Ejemplos: 50.9 -> 5.0.9 (50009) | 51.0 -> 5.1.0 (50100).
const x = parseInt(match[1][0], 10);
const y = parseInt(match[1][1], 10);
const z = parseInt(match[2], 10);
const apkVer = `${x}.${y}.${z}`;
const vCode = x * 10000 + y * 100 + z;
const apkName = `Megalocker-Tracker-v${apkVer}.apk`;

console.log(`Web Version: ${webVer}`);
console.log(`APK Version: ${apkVer}`);
console.log(`Version Code: ${vCode}`);
console.log(`APK Filename: ${apkName}`);

// 3. Actualizar android/app/build.gradle si existe (falla si no encuentra ambas propiedades).
const gradlePath = 'android/app/build.gradle';
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+['"][^'"]+['"]/.test(gradle)) {
    console.error(`ERROR: ${gradlePath} no contiene versionCode y versionName para reemplazar`);
    process.exit(1);
  }
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${vCode}`);
  gradle = gradle.replace(/versionName\s+['"][^'"]+['"]/, `versionName "${apkVer}"`);
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated ${gradlePath} with versionCode ${vCode} and versionName "${apkVer}"`);
}

// 4. Exportar a GITHUB_OUTPUT y GITHUB_ENV si corre en GitHub Actions.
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
