/**
 * 護石スナイプナビ (同じ GitHub Pages の別のパス) の調合タイマーに、調合開始時のフレームを渡す。
 *
 * 2 つは同じオリジン (<ユーザー>.github.io) なので localStorage を共有する。スナイプナビが読む場所に
 * { frame, at } を書くと、スナイプナビは開いたときと、ほかのタブで書かれたとき (storage イベント) に読んで、
 * 調合タイマーの「調合開始時のフレーム」の欄に入れる (スナイプナビ側は src/lib/scan.ts)。
 * 渡すのは数字だけで、動画や解析の結果はどこにも送らない
 */

/** スナイプナビのページ (このサイトの別のパス) */
export const NAVI_URL = "/mhxx-snipe-navi/";

/** スナイプナビが読む場所 (スナイプナビの保存の名前 mhxx-snipe-navigator: が付く) */
const KEY = "mhxx-snipe-navigator:combo-scan";

/** frame をスナイプナビに渡す。書き込めなければ false (プライベートウィンドウなど) */
export function sendToNavi(frame: number): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify({ frame, at: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

/** このページを、スナイプナビの「調合スキャンを開く」から開いたか (そのタブが残っていれば、そこへ戻れる) */
function openedFromNavi(): boolean {
  try {
    return window.opener !== null && window.opener.location.pathname.startsWith(NAVI_URL);
  } catch {
    // ほかのサイトから開いたときは、開いたページの場所を読めない
    return false;
  }
}

/**
 * スナイプナビへ移る。スナイプナビから開いたタブなら、閉じて元のタブに戻る (値はそちらに届いている)。
 * そうでなければ (閉じられなかったときも)、このタブでスナイプナビを開く (開いたときに値を読む)
 */
export function goToNavi(): void {
  if (openedFromNavi()) {
    window.close();
    setTimeout(() => window.location.assign(NAVI_URL), 500);
    return;
  }
  window.location.assign(NAVI_URL);
}
