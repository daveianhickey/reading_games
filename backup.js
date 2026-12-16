// Backup and restore of everything the app saves in this browser (localStorage), so progress
// survives cleared site data, Safari's 7-day clean-up or a move to a new device.
// A backup is a small JSON file a grown-up saves from the hub and can load back later.

export const BACKUP_APP = 'reading-games';
export const BACKUP_VERSION = 1;
// When the last backup was made on this device. Not itself backed up.
export const LAST_BACKUP_KEY = 'rgLastBackup';

// Every key the app saves: Year 1 games, Torch Quest, Robot Stories and stickers all use a `y1`
// prefix; the word games use `readingWords`. New `y1…` keys are included automatically.
export function isBackupKey(key) {
    return key === 'readingWords' || /^y1[A-Z]/.test(key);
}

function backupKeys(storage) {
    const keys = [];
    for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i);
        if (isBackupKey(k)) keys.push(k);
    }
    return keys.sort();
}

function isJSON(text) {
    try { JSON.parse(text); return true; } catch (e) { return false; }
}

export function makeBackup(storage = localStorage, now = Date.now()) {
    const data = {};
    for (const k of backupKeys(storage)) data[k] = storage.getItem(k);
    return { app: BACKUP_APP, version: BACKUP_VERSION, saved: new Date(now).toISOString(), data };
}

export function backupFileName(now = Date.now()) {
    const d = new Date(now);
    const pad = n => String(n).padStart(2, '0');
    return `reading-games-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
}

// Parses and checks a backup file's text. Throws an Error with a grown-up-friendly message.
export function readBackup(text) {
    const NOT_BACKUP = "This file isn't a Reading Games backup.";
    let b;
    try { b = JSON.parse(text); } catch (e) { throw new Error(NOT_BACKUP); }
    if (!b || typeof b !== 'object' || b.app !== BACKUP_APP || !b.data || typeof b.data !== 'object') {
        throw new Error(NOT_BACKUP);
    }
    if (typeof b.version !== 'number' || b.version > BACKUP_VERSION) {
        throw new Error('This backup was made by a newer version of the app. Reload the page and try again.');
    }
    for (const [k, v] of Object.entries(b.data)) {
        if (!isBackupKey(k) || typeof v !== 'string' || !isJSON(v)) throw new Error('This backup file is damaged.');
    }
    return b;
}

// Replaces this device's saved progress with the backup's. All or nothing: if the browser
// refuses to save part of it, the progress that was there before is put back.
export function restoreBackup(backup, storage = localStorage) {
    const before = makeBackup(storage).data;
    const put = data => {
        for (const k of backupKeys(storage)) storage.removeItem(k);
        for (const [k, v] of Object.entries(data)) storage.setItem(k, v);
    };
    try {
        put(backup.data);
    } catch (e) {
        try { put(before); } catch (e2) { /* nothing more we can do */ }
        throw new Error("The browser wouldn't save the backup. Your progress hasn't changed.");
    }
}

export function noteBackupMade(storage = localStorage, now = Date.now()) {
    try { storage.setItem(LAST_BACKUP_KEY, String(now)); } catch (e) { /* ignore */ }
}

export function lastBackupAt(storage = localStorage) {
    const t = Number(storage.getItem(LAST_BACKUP_KEY));
    return t > 0 ? t : null;
}

// Starts a download of the backup file.
export function downloadBackup(doc = document, now = Date.now()) {
    const blob = new Blob([JSON.stringify(makeBackup(localStorage, now), null, 1)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = doc.createElement('a');
    a.href = url;
    a.download = backupFileName(now);
    doc.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    noteBackupMade(localStorage, now);
}

// Asks the browser not to clear this site's data when space runs low (or, in Safari, after a
// week without a visit). The browser may say no; the backup file is the real safety net.
export async function requestPersistentStorage(nav = typeof navigator !== 'undefined' ? navigator : null) {
    try {
        if (!nav?.storage?.persist) return false;
        if (await nav.storage.persisted?.()) return true;
        return await nav.storage.persist();
    } catch (e) {
        return false;
    }
}
