const fs = require('node:fs');
const path = require('node:path');
const nodeCrypto = require('node:crypto');
const { downloadGitHubAsset, verifyFileHash } = require('./services/verified-download.cjs');

const ensureBinaryPromises = new Map();

const RELEASE_VERSION = '2026.12.12';
const RELEASE_BASE = `https://github.com/yt-dlp/yt-dlp/releases/download/${RELEASE_VERSION}`;
const BINARIES_BY_PLATFORM = {
  win32: {
    name: 'yt-dlp.exe',
    sha256: '4ecf269cf8d492df9a1e5c8b52658a2b531bb18cb7739045229707fa3d8c76b6'
  },
  darwin: {
    name: 'yt-dlp_macos',
    sha256: '1f5896e8d8f6a29c97ce1b9831923284cbe852d086a52b9d7286065e5bbed619'
  },
  linux: {
    name: 'yt-dlp',
    sha256: '64dc23fcd1838b1c085d20b4e60c63add7d8847f93348f58f28dc91ddf9a07cf'
  }
};

const BINARY_INFO = BINARIES_BY_PLATFORM[process.platform];
if (!BINARY_INFO) {
  throw new Error(`Plateforme non supportée pour yt-dlp: ${process.platform}`);
}

async function removeIfExists(filePath) {
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    if (error && error.code !== 'ENOENT') {
      throw error;
    }
  }
}

async function downloadAndVerifyBinary(binaryInfo, targetPath) {
  const tempPath = `${targetPath}.${process.pid}.${Date.now()}.${nodeCrypto.randomBytes(6).toString('hex')}.download`;

  try {
    await downloadGitHubAsset(`${RELEASE_BASE}/${binaryInfo.name}`, tempPath, 'yt-dlp');
    await verifyFileHash(tempPath, binaryInfo.sha256, 'yt-dlp');
    await fs.promises.rename(tempPath, targetPath);

    if (process.platform !== 'win32') {
      await fs.promises.chmod(targetPath, 0o755);
    }
  } finally {
    await removeIfExists(tempPath);
  }
}

async function ensureYtDlp(userDataPath) {
  const targetPath = path.join(userDataPath, 'bin', BINARY_INFO.name);
  const existingEnsurePromise = ensureBinaryPromises.get(targetPath);
  if (existingEnsurePromise) {
    return existingEnsurePromise;
  }

  const ensurePromise = (async () => {
    if (fs.existsSync(targetPath)) {
      try {
        await verifyFileHash(targetPath, BINARY_INFO.sha256, 'yt-dlp');
        return targetPath;
      } catch {
        await removeIfExists(targetPath);
      }
    }

    await downloadAndVerifyBinary(BINARY_INFO, targetPath);

    return targetPath;
  })();

  ensureBinaryPromises.set(targetPath, ensurePromise);

  try {
    return await ensurePromise;
  } finally {
    if (ensureBinaryPromises.get(targetPath) === ensurePromise) {
      ensureBinaryPromises.delete(targetPath);
    }
  }
}

module.exports = {
  ensureYtDlp,
  RELEASE_VERSION
};
