
export function initProfile(container) {
  const section = document.createElement('section');
  section.id = 'profile';
  section.className = `
    relative w-full min-h-[500px]
    flex items-center justify-center
    px-6 py-12
  `;

  section.innerHTML = `
    <!-- プロフィール全体 -->
    <div class="relative w-full max-w-[1100px]
    flex flex-col items-center gap-6
    lg:flex-row lg:items-center lg:justify-center lg:gap-16">

      <!-- タイトル・本文 -->
      <div class="relative z-20 flex flex-col items-center text-center
      w-full lg:w-auto lg:max-w-[450px]">

        <!-- タイトルとサブタイトル -->
        <div class="flex flex-col items-center text-center">
          <h2 class="tracking-wide text-6xl font-serif italic font-bold text-[#8b4b20] drop-shadow-sm">
            Profile
          </h2>

          <p class="font-serif mt-2 text-lg font-bold text-[#704522]">
            - 自己紹介 -
          </p>
        </div>

        <!-- 本文 -->
        <p class="mt-8 text-lg text-neutral-950 font-bold font-mono leading-relaxed"
        style="text-shadow: 0px 0px 10px rgb(255, 239, 210);">
          ゲームクリエイターになるため日々勉強中。<br/>
          幼い頃から"ものづくり"が大好きで、<br/>
          現在はその情熱をゲーム制作に注いでいる。<br/>
          新しい体験への期待と心に残る想い出を届けたい。<br/>
          好きな食べ物はお寿司とパスタ。<br/>
          #GameDesign #Unity #Programming
        </p>

      </div>

      <!-- キャラクター画像 -->
      <img
        src="${import.meta.env.BASE_URL}img/profile/koma_desk.webp"
        alt="koma立ち絵"
        class="relative z-10 w-full max-w-sm h-auto
        lg:w-auto lg:max-w-[400px]"
      >

    </div>
  `;

  container.appendChild(section);
}
