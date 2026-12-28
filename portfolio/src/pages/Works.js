import { worksData } from '../datas/worksData.js';
import { initScrollAnimation } from '../utils/ScrollAnimation.js';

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

                animation-name: works-marquee;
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

                gap: 12px;
                padding-right: 12px;
            }

            /* ========================================
               画像サイズ
            ======================================== */

            .works-marquee-image {
                /* スマホ：1.7枚程度 */
                flex: 0 0 calc(58.8235vw - 1.1765rem);

                aspect-ratio: 16 / 9;
                min-width: 0;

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

    // ========================================
    // iPhone実機調査用デバッグ表示
    // ========================================

    const debugPanel = document.createElement('div');

    debugPanel.style.cssText = `
        position: relative;
        z-index: 10;
        margin: 4px 12px;
        padding: 8px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        font-size: 11px;
        font-family: monospace;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    `;

    debugPanel.textContent = `${work.title}: 読み込み確認中`;

    row.appendChild(debugPanel);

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
                loadedCount++;
                updateDebug();
            });

            image.addEventListener('error', () => {
                console.error(`[Works] 読み込み失敗: ${imageUrl}`);
                errorCount++;
                updateDebug();
            });

            imageFrame.appendChild(image);
            group.appendChild(imageFrame);

        });

        return group;
    }

    let loadedCount = 0;
    let errorCount = 0;
    let totalCount = loopImages.length * 2;

    function updateDebug() {

        // 現在のレイアウト情報を取得
        const frames = [...firstGroup.children];
        const groupStyle = getComputedStyle(firstGroup);

        const frameInfo = frames.map((frame, index) => {
            return (
                `${index + 1}枚目:` +
                ` left=${frame.offsetLeft}` +
                ` width=${frame.offsetWidth}`
            );
        }).join('\n');

        debugPanel.textContent =
            `作品: ${work.title}\n` +
            `Group rect: ${firstGroup.getBoundingClientRect().width}\n` +
            `Group offsetWidth: ${firstGroup.offsetWidth}\n` +
            `Group scrollWidth: ${firstGroup.scrollWidth}\n` +
            `Group childElementCount: ${firstGroup.childElementCount}\n` +
            `Group gap: ${groupStyle.gap}\n` +
            `Group paddingRight: ${groupStyle.paddingRight}\n` +
            `\n--- 各Frameの配置 ---\n` +
            frameInfo;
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

    // ----------------------------------------
    // スクロール速度と方向
    // ----------------------------------------

    // 画像1枚あたり約4秒で流れるように設定
    // 画像枚数が多い作品ほど1周の時間を長くする
    const secondsPerImage = 4;

    track.style.animationDuration = '40s';

    // 作品ごとにスクロール方向を交互にする
    track.style.animationDirection = 
        workIndex % 2 === 0 ? 'normal' : 'reverse';;

    viewport.appendChild(track);
    row.appendChild(viewport);

    // HTMLへの配置が完了してからGroup幅を計算
    requestAnimationFrame(() => {

        const firstFrame = firstGroup.querySelector('.works-marquee-image');

        if (!firstFrame) return;

        const frameWidth = firstFrame.getBoundingClientRect().width;

        const groupStyle = getComputedStyle(firstGroup);

        const gap = parseFloat(groupStyle.gap) || 0;
        const paddingRight = parseFloat(groupStyle.paddingRight) || 0;

        const groupWidth =
            frameWidth * loopImages.length +
            gap * (loopImages.length - 1) +
            paddingRight;

        // 2つのGroupに同じ幅を指定
        firstGroup.style.width = `${groupWidth}px`;
        secondGroup.style.width = `${groupWidth}px`;

        // Trackの移動距離をGroup幅と一致させる
        track.style.setProperty('--marquee-distance', `-${groupWidth}px`);

        // デバッグ情報を一度だけ更新
        updateDebug();

    });

    return row;
}
