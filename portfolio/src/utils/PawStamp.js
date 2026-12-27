
export function initPawStamp() {
    document.addEventListener('click', (event) => {
        const stamp = document.createElement('img');

        const maxSize = 75;
        const minSize = 40;

        stamp.src = `${import.meta.env.BASE_URL}img/icon/pawpad.png`;
        stamp.alt = '';
        stamp.draggable = false;
        stamp.className = 'paw-stamp';

        // ランダムな回転角度（-30度 ～ 30度）
        const rotation = Math.random() * 60 - 30;

        // ランダムなサイズ（maxSize ～ minSize）
        const size = Math.random() * (maxSize - minSize) + minSize;

        // クリック位置に配置
        stamp.style.left = `${event.pageX}px`;
        stamp.style.top = `${event.pageY}px`;

        // ランダムなサイズと角度を設定
        stamp.style.width = `${size}px`;
        stamp.style.height = `${size}px`;
        stamp.style.setProperty('--rotation', `${rotation}deg`);

        document.body.appendChild(stamp);

        // アニメーション終了後に削除
        stamp.addEventListener('animationend', () => {
            stamp.remove();
        }, { once: true });
    });
}
