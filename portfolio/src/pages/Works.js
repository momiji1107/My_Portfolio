import { worksData } from '../datas/worksData.js';
import { initScrollAnimation } from '../utils/ScrollAnimation.js';

const imagegap = 3; // 画像間の余白（px）
const imagegapMax = 5; // 画像間の余白の最大値（px）

export function initWorks(container) {

    // ========================================
    // CSSアニメーションの登録
    // ========================================

    if (!document.getElementById('works-marquee-style')) {
        const style = document.createElement('style');
        style.id = 'works-marquee-style';

        style.textContent = `
            @keyframes works-marquee {
                from {
                    transform: translateX(0);
                }
                to {
                    transform: translateX(var(--marquee-distance));
                }
            }

            .works-marquee-track {
                display: flex;
                width: max-content;
                flex-wrap: nowrap;

                animation-name: none;
                animation-timing-function: linear;
                animation-iteration-count: infinite;

                will-change: transform;
                backface-visibility: hidden;
            }

            .works-marquee-group {
                display: flex;
                flex: 0 0 auto;
                flex-wrap: nowrap;
                width: auto;
            }

            /* ========================================
            画像サイズ
            ======================================== */

            .works-marquee-image {
                /* スマホ：1.7枚程度 */
                flex: 0 0 calc(58.8235vw - 1.1765rem);

                aspect-ratio: 16 / 9;
                min-width: 0;

                /* 左右2pxずつ余白を確保 */
                margin: 0 ${imagegap}px;

                overflow: hidden;
                border-radius: 10px;
                border: 2px solid rgba(255, 255, 255, 0.9);
                box-shadow: 0 5px 14px rgba(100, 50, 10, 0.18);
                box-sizing: border-box;
            }

            /* タブレット：2.5枚程度 */
            @media (min-width: 768px) {
                .works-marquee-image {
                    flex-basis: calc(40vw - 1.2rem);
                    margin: 0 ${imagegapMax}px;
                }
            }

            /* PC：3枚程度 */
            @media (min-width: 1280px) {
                .works-marquee-image {
                    flex-basis: calc(33.3333vw - 1rem);
                }
            }

            /* ========================================
               画像表示
            ======================================== */

            .works-marquee-image img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
            }

            /* 動きを減らす設定 */
            @media (prefers-reduced-motion: reduce) {
                .works-marquee-track {
                    animation: none;
                }
            }
        `;

        document.head.appendChild(style);
    }

    // ========================================
    // セクション
    // ========================================

    const section = document.createElement('section');

    section.id = 'works';

    section.className = `
        relative w-full min-h-screen
        flex flex-col items-center
        overflow-x-hidden
        pb-20
    `;

    // ========================================
    // Worksタイトル
    // ========================================

    const titleArea = document.createElement('div');

    titleArea.className = `
        w-full text-center
        pt-0 pb-0
    `;

    titleArea.innerHTML = `
        <div id="works-paper" class="relative w-full max-w-7xl mx-auto overflow-visible rounded-sm px-6 pt-10 sm:px-12 md:px-20 lg:px-28">
            <div class="relative scroll-animate w-full max-w-3xl mx-auto text-center px-4 mb-12">

                <h2 class="text-center text-5xl sm:text-6xl font-serif italic font-bold text-[#8b4b20] drop-shadow-sm">
                    Works
                </h2>

                <p class="font-serif mt-2 text-center text-lg font-bold text-[#704522]">
                    - 作品一覧 -
                </p>

                <img
                    src="${import.meta.env.BASE_URL}img/profile/koma_mechanic.webp"
                    alt=""
                    class="absolute top-5 -right-5 w-55 h-55
                      sm:top-15 sm:-right-5 sm:w-70 sm:h-70
                      md:top-15 md:right-0 md:w-70 md:h-70
                      lg:-top-10 lg:-right-20 lg:w-80 lg:h-80
                      object-contain"
                >

            </div>
        </div>
    `;

    section.appendChild(titleArea);

    // ========================================
    // 作品一覧
    // ========================================

    const worksList = document.createElement('div');

    worksList.className = `
        w-full flex flex-col
        gap-8 md:gap-10
    `;

    worksData.forEach((work, index) => {

        const workRow = createWorkRow(work, index);

        worksList.appendChild(workRow);

    });

    section.appendChild(worksList);

    container.appendChild(section);

    initScrollAnimation(section);
}


// ======================================================
// 作品1行分の生成
// ======================================================

function createWorkRow(work, workIndex) {

    const row = document.createElement('article');

    row.className = `
        relative w-full
        flex flex-col
        gap-3
    `;

    // ========================================
    // 作品ヘッダー
    // ========================================

    const header = document.createElement('div');

    header.className = `
        scroll-animate
        w-full
        px-5 md:px-8
        flex flex-col lg:flex-row
        items-start lg:items-center
        gap-x-3 gap-y-2
    `;

    // ----------------------------------------
    // もみじアイコンと作品タイトルの背景
    // ----------------------------------------

    const titleBackground = document.createElement('div');

    titleBackground.className = `
        relative
        flex items-center
        gap-3
        px-3 py-2
        shrink-0
        rounded-l-lg
    `;

    // 左側は白く、右側に向かって透明になる
    titleBackground.style.background = `
        linear-gradient(
            to right,
            rgba(255, 255, 255, 0.82) 0%,
            rgba(255, 255, 255, 0.82) 65%,
            rgba(255, 255, 255, 0) 100%
        )
    `;

    // ----------------------------------------
    // もみじアイコン
    // ----------------------------------------

    const maple = document.createElement('img');

    maple.src = `${import.meta.env.BASE_URL}img/icon/momiji.png`;

    maple.alt = '';

    maple.className = `
        w-9 h-9 sm:w-11 sm:h-11
        object-contain
        shrink-0
    `;

    titleBackground.appendChild(maple);

    // ----------------------------------------
    // 作品タイトル
    // ----------------------------------------

    const title = document.createElement('h3');

    title.className = `
        text-2xl sm:text-3xl lg:text-4xl
        font-bold
        text-[#75401f]
        whitespace-nowrap
    `;

    title.textContent = work.title;

    titleBackground.appendChild(title);

    // ヘッダーにタイトルグループを追加
    header.appendChild(titleBackground);

    // ----------------------------------------
    // ジャンルタグ
    // ----------------------------------------

    const tagsArea = document.createElement('div');

    tagsArea.className = `
        flex flex-wrap
        items-center
        gap-1 sm:gap-2
        ml-0 lg:ml-1
    `;

    (work.tags || []).forEach(tag => {

        const tagElement = document.createElement('span');

        tagElement.className = `
            px-3 py-1
            rounded-full
            bg-[#ffffff]
            text-[#a65a26]
            text-sm sm:text-lg
            font-bold
            whitespace-nowrap
        `;

        tagElement.textContent = tag;

        tagsArea.appendChild(tagElement);

    });

    header.appendChild(tagsArea);

    // ----------------------------------------
    // タイトルとボタンの間の余白
    // ----------------------------------------

    const spacer = document.createElement('div');

    spacer.className = 'hidden lg:block flex-1';

    header.appendChild(spacer);

    // ----------------------------------------
    // 詳しく見るボタン
    // ----------------------------------------

    const detailButton = document.createElement('a');

    detailButton.className = `
        shrink-0
        px-4 py-2
        rounded-full
        bg-[#ed7935]
        hover:bg-[#d96120]
        text-white
        text-sm sm:text-lg
        font-bold
        shadow-md
        transition-all duration-300
        hover:-translate-y-0.5
    `;

    detailButton.textContent = '詳しく見る →';

    if (work.detailUrl) {

      // GitHub Pagesでも正しく動作するようにBASE_URLを付ける
      detailButton.href = `${import.meta.env.BASE_URL}${work.detailUrl}`;

      // 新しいタブで開く
      detailButton.target = '_blank';

      // セキュリティ対策
      detailButton.rel = 'noopener noreferrer';

    } else {

      detailButton.href = '#';

      detailButton.addEventListener('click', event => {
          event.preventDefault();
          console.warn(`${work.title}: detailUrl が設定されていません。`);
      });

    }

    header.appendChild(detailButton);

    row.appendChild(header);

    // ========================================
    // 画像カルーセル
    // ========================================

    const viewport = document.createElement('div');

    viewport.className = `
        works-marquee
        relative w-full
        overflow-hidden
    `;

    // ----------------------------------------
    // 画像トラック
    // ----------------------------------------

    const track = document.createElement('div');

    track.className = 'works-marquee-track';

    // 画像が少ない作品でも画面を埋められるようにする
    const loopImages = [...(work.images || [])];

    if (loopImages.length === 0) {
        row.appendChild(viewport);
        return row;
    }

    while (loopImages.length < 10) {
        loopImages.push(...work.images);
    }

    // ----------------------------------------
    // 画像グループ生成
    // ----------------------------------------

    function createImageGroup(isDuplicate = false) {

        const group = document.createElement('div');

        group.className = 'works-marquee-group';

        if (isDuplicate) {
            group.setAttribute('aria-hidden', 'true');
        }

        loopImages.forEach((imagePath, index) => {

            const imageFrame = document.createElement('div');
            imageFrame.className = 'works-marquee-image';

            const image = document.createElement('img');

            const imageUrl = `${import.meta.env.BASE_URL}${imagePath}`;

            image.src = imageUrl;

            image.alt = isDuplicate
                ? ''
                : `${work.title} の作品画像 ${index + 1}`;

            image.loading = 'eager';
            image.draggable = false;

            image.addEventListener('load', () => {
                console.log(`[Works] 読み込み成功: ${imageUrl}`);
            });

            image.addEventListener('error', () => {
                console.error(`[Works] 読み込み失敗: ${imageUrl}`);
            });

            imageFrame.appendChild(image);
            group.appendChild(imageFrame);

        });

        return group;
    }
    
    // ----------------------------------------
    // 同じ画像グループを2つ配置
    // ----------------------------------------

    const firstGroup = createImageGroup();

    // 1つ目のグループをそのまま複製する
    // これにより2つのグループの幅を完全に一致させる
    const secondGroup = firstGroup.cloneNode(true);

    secondGroup.setAttribute('aria-hidden', 'true');

    // 画像グループを配置
    track.appendChild(firstGroup);
    track.appendChild(secondGroup);

    viewport.appendChild(track);
    row.appendChild(viewport);

    // ========================================
    // Group幅・アニメーションの設定
    // ========================================

    let resizeRequestId = null;

    function updateMarquee() {

        if (resizeRequestId !== null) {
            cancelAnimationFrame(resizeRequestId);
        }

        resizeRequestId = requestAnimationFrame(() => {

            const lastFrame = firstGroup.lastElementChild;

            if (!lastFrame) return;

            // ========================================
            // Groupの実際の幅を取得
            // ========================================

            const groupLeft =
                firstGroup.getBoundingClientRect().left;

            const lastFrameRight =
                lastFrame.getBoundingClientRect().right;

            // 画面幅に応じて最後の画像の右側に余白を追加
            const currentImageGap =
                window.innerWidth >= 768 ? imagegapMax : imagegap;
            const groupWidth =
                lastFrameRight - groupLeft + currentImageGap;

            // 2つのGroupに同じ幅を設定
            firstGroup.style.width = `${groupWidth}px`;
            secondGroup.style.width = `${groupWidth}px`;

            // ========================================
            // 移動距離
            // ========================================

            track.style.setProperty(
                '--marquee-distance',
                `-${groupWidth}px`
            );

            // ========================================
            // 移動速度
            // ========================================

            const speed = 55.65;
            const duration = groupWidth / speed;

            track.style.animationDuration = `${duration}s`;

            // ========================================
            // 移動方向
            // ========================================

            track.style.animationDirection =
                workIndex % 2 === 0 ? 'normal' : 'reverse';

            // ========================================
            // アニメーション開始
            // ========================================

            track.style.animationName = 'none';

            void track.offsetWidth;

            track.style.animationName = 'works-marquee';

        });

    }

    // 初回設定
    updateMarquee();

    // 画面幅の変更にも対応
    const resizeObserver = new ResizeObserver(() => {
        updateMarquee();
    });

    resizeObserver.observe(viewport);

    return row;
}
