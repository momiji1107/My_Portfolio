
export function initTop(container) {
  const section = document.createElement('section');
  section.id = 'top';

  section.className = `
    relative w-full
    flex flex-col items-start justify-center
    pt-32 px-4 text-center pl-10 md:pl-40 md:pt-0
  `;

  section.innerHTML = `
    <!-- 背景画像 -->
    <img
      src="${import.meta.env.BASE_URL}img/profile/koma_top2.webp"
      alt=""
      class="absolute inset-0 w-full h-auto object-contain object-top z-0"
    />

    <!-- バージョン表記 -->
    <p class="absolute top-1 left-6 text-lg font-serif font-bold text-white z-10"
    style="text-shadow: 2px 2px 4px rgba(0,0,0,1);">
      ver. 2.0.0
    </p>

    <!-- タイトル・キャッチコピー -->
    <div class="relative z-10 flex flex-col items-center text-center">

      <h2 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl
      font-serif font-bold tracking-tight mb-0 md:mb-1 text-white"
      style="text-shadow: 3px 3px 6px rgba(0,0,0,1);">
        もみじ
      </h2>

      <p class="text-md sm:text-lg md:text-2xl font-serif font-bold text-white"
      style="text-shadow: 3px 3px 6px rgba(0,0,0,1);">
        Game Creater
      </p>
    </div>
  `;

  container.appendChild(section);

  const img = section.querySelector('img');

  const setSectionHeight = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;

    const aspectRatio = img.naturalWidth / img.naturalHeight;
    section.style.height = `${section.clientWidth / aspectRatio}px`;
  };

  if (img.complete && img.naturalWidth > 0) {
    setSectionHeight();
  } else {
    img.addEventListener('load', setSectionHeight);
  }

  window.addEventListener('resize', setSectionHeight);
}
