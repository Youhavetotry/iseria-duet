# iseria-duet

伊瑟利亞跑團每輪回合頁共用的樣式和腳本。

- `ys-turn.css`：回合頁的版面樣式（狀態列、正文、立繪、檢定、選項按鈕、角色面板按鈕）。
- `ys-turn.js`：選項按鈕的行為（送出選項，不行時改為複製到剪貼簿）。

## 用法

用 jsDelivr 載入，建議釘在 commit 雜湊或版本標籤上：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Youhavetotry/iseria-duet@<commit 或標籤>/ys-turn.css">
<!-- 回合內容 -->
<script src="https://cdn.jsdelivr.net/gh/Youhavetotry/iseria-duet@<commit 或標籤>/ys-turn.js"></script>
```

用 `@main` 也可以，但 jsDelivr 會快取 `@main` 最多約 12 小時，改了檔案不會馬上生效。
