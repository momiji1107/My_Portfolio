
const mindsetList = [
    {
        number: '01',
        title: '現実にはない世界を創る',
        text: 'プレイヤーがまだ見たことのない世界や仕組みを考え、ワクワクする初めての体験を生み出します。その期待と驚きが、ゲームの「楽しさ」になると信じています。'
    },
    {
        number: '02',
        title: '想い出に残る体験を届ける',
        text: 'ゲーム自体だけでなく、ゲームをプレイした時の環境や一緒に遊んだ人のことなど、数年後もふとした瞬間に思い出して心癒されるような、思い出と結びつくゲームを目指します。'
    },
    {
        number: '03',
        title: 'プレイヤーを想うサービス精神',
        text: 'プレイヤーの笑顔や楽しむ姿が、一番のものづくりへのモチベーションです。「もっと楽しく、もっと遊びやすくするには」とプレイヤー目線で考え、試行錯誤と改善を重ねながら、楽しさを追求します。'
    },
    {
        number: '04',
        title: '好奇心とチャレンジ精神',
        text: '新しい技術や経験に対する好奇心が強く、興味を持ったことに積極的に挑戦します。学びと成長への貪欲さと、フットワークの軽さに自信があります。'
    },
    {
        number: '05',
        title: 'チームで最高をつくる',
        text: '仲間との信頼や対話を大切にし、それぞれの強みを活かし合うことで、一人ではつくれない最高のゲームを生み出します。積極的なアイデアの発信とお互いの意見の尊重を大切にしています。'
    }
];

import { initScrollAnimation } from '../utils/scrollAnimation.js';

export function initMindSet(container) {
  const section = document.createElement('section');
  section.id = 'mindset';
  section.className = 'relative w-full min-h-screen flex items-center justify-center py-30 pb-40 bg-cover bg-center bg-no-repeat';

  // 背景を少し白くするオーバーレイ
  const overlay = document.createElement('div');
  overlay.className = `absolute inset-0 pointer-events-none`;
  overlay.style.background = `
    linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.20) 5%,
      rgba(255, 255, 255, 0.50) 15%,
      rgba(255, 255, 255, 0.50) 85%,
      rgba(255, 255, 255, 0.20) 95%,
      rgba(255, 255, 255, 0) 100%
    )
  `;

  // メインコンテンツ
  const content = document.createElement('div');
  content.className = 'relative z-10 w-full max-w-6xl mx-auto';

  // タイトル
  const header = document.createElement('div');
  header.className = 'text-center mb-10';

  header.innerHTML = `
    <div class="max-w-3xl mx-auto text-center px-4">
      <h2 class="scroll-animate text-center text-5xl sm:text-6xl font-serif italic font-bold text-[#8b4b20] drop-shadow-sm">
        Mind Set
      </h2>

      <p class="scroll-animate scroll-delay-1 font-serif mt-2 text-center text-lg font-bold text-[#704522]">
        - 価値観・個人理念 -
      </p>
    </div>
  `;

  content.appendChild(header);

  // 理念一覧
  const mindsetContainer = document.createElement('div');
  mindsetContainer.className = 'flex flex-col gap-10';

  mindsetList.forEach((mindset, index) => {
    const item = document.createElement('div');

    const isRight = index % 2 === 1;

    item.className = `
      scroll-animate
      w-full px-10 max-w-[800px] mx-auto flex
      ${isRight ? 'justify-end' : 'justify-start'}
      lg:max-w-full
    `;

    const inner = document.createElement('div');

    inner.className = `
      w-full sm:w-4/5 lg:w-3/5
      ${isRight ? 'lg:mr-10' : 'lg:ml-40'}
    `;

    inner.innerHTML = `
      <div class="flex items-center gap-4 mb-3">
        <span class="text-orange-500 text-2xl">✦</span>

        <span class="text-orange-500 text-lg sm:text-xl tracking-[0.2em] font-serif">
          ${mindset.number}
        </span>

        <span class="h-px flex-1 max-w-20 bg-orange-400"></span>
      </div>

      <h3 class="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-wider text-orange-700 mb-5">
        ${mindset.title}
      </h3>

      <p class="text-base font-bold sm:text-lg leading-8 sm:leading-9 tracking-wide text-neutral-800">
        ${mindset.text}
      </p>
    `;

    item.appendChild(inner);
    mindsetContainer.appendChild(item);
  });

  content.appendChild(mindsetContainer);

  section.appendChild(overlay);
  section.appendChild(content);

  container.appendChild(section);

  // スクロールアニメーションを初期化
  initScrollAnimation(section);
}
