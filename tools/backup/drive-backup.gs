// The class database's weekly backup, for a private folder in Sam's own Google Drive (vault/how-to/back-up-the-database.md).
// This runs in Google Apps Script, in Sam's Google account, and nowhere else. The admin secret is a Script Property there
// (ADMIN_SECRET), never in this file: the repo is public. It only reads the database, through migration_v113's functions.
//   setup()   run once by hand: makes a first backup, then one every Sunday between 3 and 4 in the morning
//   backup()  one backup, now
// Each backup is a folder of .gz files with a manifest.json. The newest KEEP are kept. If one fails, Google emails the owner.
var URL_ = 'https://thytmzsgymydbzcqdnix.supabase.co/rest/v1/rpc/';
var KEY_ = 'sb_publishable_6s_2KEdBVkEfEZH3qn8ouw_w7b8WcMS';   // public, the same one every page uses
var HOME = 'Study Hubs backups (private)', KEEP = 8, PAGES = 150, FILE_CHARS = 20e6;

function setup() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'backup') ScriptApp.deleteTrigger(t); });
  backup();
  ScriptApp.newTrigger('backup').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(3).create();
  Logger.log('The weekly backup is on: every Sunday, between 3 and 4 am.');
}

function call_(name, args) {
  var secret = PropertiesService.getScriptProperties().getProperty('ADMIN_SECRET');
  if (!secret) throw new Error('Add the script property ADMIN_SECRET first (Project Settings, Script Properties).');
  args.p_secret = secret;
  for (var i = 0; ; i++) {
    var r = UrlFetchApp.fetch(URL_ + name, { method: 'post', contentType: 'application/json', headers: { apikey: KEY_ }, payload: JSON.stringify(args), muteHttpExceptions: true });
    var code = r.getResponseCode();
    if (code === 200) return r.getContentText('UTF-8');
    // never log the request: it holds the secret
    if (i >= 3 || (code >= 400 && code < 500 && code !== 429)) throw new Error(name + ' answered ' + code + (code === 401 || code === 403 ? ': is ADMIN_SECRET right?' : ''));
    Utilities.sleep(5000 * (i + 1));
  }
}

function home_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('FOLDER_ID'), f = null;
  if (id) { try { f = DriveApp.getFolderById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; } }
  if (!f) { f = DriveApp.createFolder(HOME); props.setProperty('FOLDER_ID', f.getId()); }
  // it holds what students answered and wrote: refuse a folder anyone else can open
  if (f.getSharingAccess() !== DriveApp.Access.PRIVATE || f.getEditors().length || f.getViewers().length)
    throw new Error('The folder "' + f.getName() + '" is shared. Stop sharing it, then run this again.');
  return f;
}

function backup() {
  var home = home_(), start = Date.now(), when = new Date().toISOString();
  var dir = home.createFolder('unfinished ' + when.slice(0, 16).replace('T', ' ').replace(':', '.'));
  var manifest = { format: 1, started: when, tables: {} };
  JSON.parse(call_('backup_tables', {})).forEach(function (t) {
    var part = [], size = 0, m = manifest.tables[t.t] = { rows: 0, files: [] };
    function flush() {
      if (!part.length) return;
      var name = t.t + '.' + (m.files.length + 1) + '.jsonl.gz';
      dir.createFile(Utilities.gzip(Utilities.newBlob(part.join('\n') + '\n', 'application/x-ndjson', name), name));
      m.files.push(name); part = []; size = 0;
    }
    // a few pages past the end catch rows added while this runs
    for (var at = 0; at < t.pages + 1; at += PAGES) {
      var text = call_('backup_page', { p_table: t.t, p_from: at, p_pages: PAGES }), n = /^\s*\{"n"\s*:\s*(\d+)/.exec(text);
      if (!n) throw new Error(t.t + ': an answer this script does not know');
      if (Number(n[1])) { m.rows += Number(n[1]); part.push(text); size += text.length; }
      if (size > FILE_CHARS) flush();
    }
    flush();
  });
  // read every file back and count its rows again before this copy counts as one
  var total = 0;
  Object.keys(manifest.tables).forEach(function (t) {
    var m = manifest.tables[t], n = 0;
    m.files.forEach(function (name) {
      var text = Utilities.ungzip(dir.getFilesByName(name).next().getBlob().setContentType('application/x-gzip')).getDataAsString('UTF-8');
      text.split('\n').forEach(function (line) { if (line) n += JSON.parse(line).rows.length; });
    });
    if (n !== m.rows) throw new Error(t + ': ' + n + ' rows in the files, ' + m.rows + ' read');
    total += n;
  });
  if (!total) throw new Error('The backup came out empty.');
  manifest.finished = new Date().toISOString(); manifest.rows = total;
  dir.createFile('manifest.json', JSON.stringify(manifest, null, 1), 'application/json');
  dir.setName(dir.getName().replace('unfinished ', 'backup '));
  tidy_(home);
  Logger.log('Backup done: ' + total + ' rows from ' + Object.keys(manifest.tables).length + ' tables in ' + Math.round((Date.now() - start) / 1000) + ' seconds, every file read back.');
}

// the newest KEEP finished backups stay; older ones, and unfinished ones from before the newest, go to Drive's trash
function tidy_(home) {
  var done = [], rest = [], it = home.getFolders();
  while (it.hasNext()) { var f = it.next(), n = f.getName(); if (/^backup \d{4}-/.test(n)) done.push(f); else if (/^unfinished \d{4}-/.test(n)) rest.push(f); }
  done.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
  done.slice(KEEP).concat(rest).forEach(function (f) { f.setTrashed(true); });
}
