/*
 * LINE 頁面的設定檔：只要填這一次。
 * 跟 index.html（LINE 打卡）、overtime.html（加班申請）放在 GitHub 的同一個資料夾。
 * 之後換新版的 index.html 或 overtime.html，這個檔案不用動。
 * 引號要保留，只換引號裡面的文字。
 */
window.APP_CONFIG = {
  API: 'https://script.google.com/macros/s/AKfycby5HBTqICTnC67FkYqGi2gGRIQ7H_UAFavtOkGRt_PBCAUH4xMpZq-1cu0c_mwtHk6H/exec',   // 後台「設定」→「API 網址」，結尾是 /exec
  LIFF_CLOCK: '2012602172-nLyUZ89B',         // LINE 打卡的 LIFF ID（LINE Developers → LIFF 分頁）
  LIFF_OT: '2012602172-V4rTHlyf'             // 加班申請的 LIFF ID（跟打卡的不一樣）
  LIFF_LV: '2012602172-6JubOHWX'             // 請假申請的 LIFF ID（跟打卡的不一樣）
};
