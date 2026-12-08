# 個人作品集網站（horowolf.github.io）

純靜態網站，不需要 build：`index.html`、`style.css`、`contact.js`、`img/`。放在 GitHub Pages，跟美甲網站的 repo、網域、Mac Mini 都無關。

## 本機預覽

```bash
cd ~/git/portfolio && python3 -m http.server 8791
```

打開 http://127.0.0.1:8791/ （8765 是 cai-web 在用）。

## 上線

repo `horowolf/horowolf.github.io` 的 `main` 分支根目錄就是網站，push 後約一分鐘生效。

## 聯絡方式

- **公開 Email**：`driver@harpsealnails.com`，是 Cloudflare Email Routing 的轉寄地址，轉到私人 Gmail。被廣告或釣魚信洗版時，到 Cloudflare 停用這條規則、另開新地址（例如 `hello@`），再改 `index.html` 的 `data-user`。卡片上不印 Email，換地址不用重印。地址由 `contact.js` 組合，不直接寫在 HTML 裡，以減少被爬蟲抓到。
  - 設定：Cloudflare → harpsealnails.com → Email → Email Routing → 啟用 → Destination 加 Gmail（會寄確認信）→ Custom address `driver` 轉到該 Gmail。
- **聯絡表單**：`contact.js` 的 `WEB3FORMS_KEY` 填入 Web3Forms 的 access key 後，乘客按 Send 就直接寄到你的信箱（主旨開頭為 `[Portfolio]`，回覆欄位是對方留的 Email 或手機）。key 空白時，表單會改成打開訪客自己的郵件 App。
  - 取得 key：https://web3forms.com → 輸入要收信的 Email → 信箱收到 key。這組 key 本來就是公開的，只能把信寄到那一個信箱。
- 不公開電話：網站寫明夜間開車、白天睡覺，請用 Email 或表單聯絡，不要打電話。

## 椅背卡片

`print/build-card.sh` 會重新產生下面這些檔案（產出檔不進 git）：

- `print/seat-sheet-bw-letter.pdf`：**黑白、Letter 紙**，家用印表機用。上方 2.2 吋留白，用來打兩個洞，讓副駕頭枕的兩根桿子穿過。
- `print/seat-card-4x6.pdf`／`.png`：彩色 4×6 吋（PNG 300 dpi），可以拿去沖洗相片。

QR Code 指向 `https://horowolf.github.io/`。換網址時執行 `print/build-card.sh <新網址>`，並修改兩個 HTML 裡顯示的網址文字。
