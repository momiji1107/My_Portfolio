// スクロールアクションに合わせて要素を表示するためのユーティリティ関数

let observer = null;

export function initScrollAnimation(root = document) {
  // IntersectionObserverを共通で使用
  if (!observer) {
    observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });
  }

  // アニメーション対象を取得
  const elements = root.querySelectorAll(
    '.scroll-animate:not([data-scroll-observed])'
  );

  elements.forEach(element => {
    element.dataset.scrollObserved = 'true';
    observer.observe(element);
  });
}