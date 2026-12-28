# Liquid Glass デザイン

サイト全体の見た目は [Liquid Glass UI](https://liquidglass.onemorethink.dev) に合わせています。
描画には、同じ WebGL2 エンジンを素の JavaScript で使える [glass-controls](https://www.npmjs.com/package/glass-controls) (MIT) を `static/vendor/glass-controls/` に置いて使います。外部の CDN は使いません。

## 素材は 3 種類

| 素材 | 使う場所 | 書き方 |
| --- | --- | --- |
| panel | ページに置くカード | `background: var(--jh-panel); box-shadow: var(--jh-panel-rim);` |
| float | 内容の上に浮くもの (メニュー、ダイアログ、ツールバー) | `background: var(--jh-float); backdrop-filter: var(--jh-frost); box-shadow: var(--jh-float-rim);` |
| control | ボタン、ボタングループ (ヘッダー)、タブ、スイッチ | `data-glass` 属性 (WebGL) |

入力欄は `background: var(--jh-field)`。背後の光は `base.html` の `.jh-ambient` が描き、色は配色ごとの `--jh-accent-rgb` / `--jh-glow-b` / `--jh-glow-c` で決まります。

カードを control にしないこと。ガラス 1 つにつき canvas が 1 枚必要で、数が多いと重くなります。

## 部品を足す

- ボタン: `.jh-btn` などのクラスを付けるだけ。`static/js/liquid-glass.js` が `data-glass="button"` を付けます
- タブ: 親に `data-glass="segmented"`、選択中の項目に `aria-current="page"`
- ボタングループ: 関係のあるボタン 2〜5 個を `<div class="jh-glass-group" data-glass="button" data-glass-peak="1.03">` で囲み、中のボタンやリンクに `.jh-glass-item` を付けます。中のボタンに `data-glass` は付けません。役割の違うものは別のグループに分けます
- 指すと言葉が出るアイコン: `.jh-glass-item` の中に `<span class="jh-glass-icon">アイコン</span><span class="jh-glass-word"><span>言葉</span></span>`。ヘッダー以外でも使えますが、のびる分の余白を横に残してください
- スイッチ: `<button role="switch" aria-checked="…" data-glass="switch">`
- あとから追加した要素: `window.jhGlass.scan(追加した要素の親)`
- 色: `--gc-tint` (ガラスの色)、`--gc-tint-amount` (濃さ)、`--gc-blur`、`--gc-ink` (文字)

固定ヘッダーの高さは `--jh-nav-h`。上に貼り付く要素や、画面の一番上から始まるページの余白に使います。

## 注意点

- **ガラスの下に敷く半透明の面は `background-color` ではなく `linear-gradient()` で書く。** エンジンは、色の付いた `background-color` を持つ最初の祖先を不透明な下地とみなすため、上のボタンが白く浮きます
- エンジンには `::before` / `::after`、円錐グラデーション、マスク、地図の canvas が見えません。地図の上のガラスは `data-glass-backdrop="css"` にします (`liquid-glass.js` が自動で付けます)
- 写真に暗い幕を重ねるときは、ガラスの z-index を幕より上にします
- 文字色 `--jh-text-muted` と `--jh-accent-text` は、背後の光が一番強い場所でも読める濃さ (コントラスト比 4.5 以上) に計算してあります。`--jh-glow-*` を変えるときは確かめ直してください

## 使えない環境

WebGL2 がないブラウザ (`html.gc-plain`) では CSS のすりガラスになります。端末で「透明度を下げる」や「コントラストを上げる」を設定していると、不透明な面になります。どちらも指定は `style.css` にあります。

## ライブラリの更新

`static/vendor/glass-controls/README.md` の手順で差し替えます。中のファイルは編集しません。
