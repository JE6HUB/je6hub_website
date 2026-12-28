// Liquid Glass: ボタン・ナビ・タブ・スイッチを WebGL のガラスにする。
// 描画と動き (屈折・縁の光・ばね・滑るレンズ) は static/vendor/glass-controls が受け持ち、
// ここではサイトの部品に data-glass 属性を付けて初期化するだけ。使い分けは docs/liquid-glass.md。
// 読み込めないときや WebGL2 がないときは、style.css の CSS のガラスのまま普通に使える。
(() => {
    const engineUrl = document.currentScript.dataset.engine;

    // テンプレートに直接 data-glass を書いた部品のほかに、クラスで一括してガラスにするもの。
    // 1 つごとに canvas を持つので、一覧の中で何十個も並ぶ小さなアイコンボタンは入れない。
    const PARTS = {
        button: '.jh-btn, .lounge-btn, .liquid-glass-btn, .blog-carousel-play',
        surface: '.liquid-glass-panel',
    };
    // 地図 (WebGL の canvas) は画素を読み取れない。上に重なったガラスは backdrop-filter に任せる
    const UNREADABLE = '.wl-map, .journey-map, .mapboxgl-map';

    let init = null;
    const mark = (root) => {
        for (const [kind, selector] of Object.entries(PARTS)) {
            root.querySelectorAll(selector).forEach((el) => {
                if (!el.dataset.glass) el.dataset.glass = kind;
            });
        }
        root.querySelectorAll(UNREADABLE).forEach((el) => { el.dataset.glassBackdrop = 'css'; });
    };

    // あとから追加した部品もガラスにする: window.jhGlass.scan(要素)
    const scan = (root = document) => {
        mark(root);
        if (init) init(root);
    };
    window.jhGlass = { scan };

    // ボタングループの言葉 (.jh-glass-word) は指すとのびる。のびる先の幅を測っておき、
    // のびて位置がずれた隣のグループは、動き終わったあとに背後の景色を読み直させる
    const measureWords = () => document.querySelectorAll('.jh-glass-word:not(.is-open)').forEach((word) => {
        const width = word.firstElementChild.offsetWidth;
        if (width) word.style.setProperty('--jh-word-w', `${width}px`);
    });
    measureWords();
    document.fonts?.ready.then(measureWords);
    window.addEventListener('resize', measureWords, { passive: true });
    document.addEventListener('transitionend', (event) => {
        if (event.propertyName !== 'width' || !event.target.classList.contains('jh-glass-word')) return;
        // エンジンはガラスの class が変わると描き直す
        document.querySelectorAll('.jh-globalnav .jh-glass-group').forEach((group) => group.classList.toggle('is-moved'));
    });

    mark(document);
    import(engineUrl).then((engine) => {
        init = engine.init;
        init(document);
    }).catch((err) => console.warn('Liquid Glass を読み込めませんでした。CSS の表示を使います。', err));
})();
