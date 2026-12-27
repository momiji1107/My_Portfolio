import './style.css'
import { initHeader } from './components/Header.js'

// 各セクションの初期化関数をインポート
import { initTop } from './pages/Top.js'
import { initProfile } from './pages/Profile.js'
import { initNews } from './pages/News.js'
import { initWorks } from './pages/Works.js'
// import { initSkillLevel } from './pages/SkillLevel.js'
import { initSkillSet } from './pages/SkillSet.js'
import { initMindSet } from './pages/MindSet.js'
import { initContact } from './pages/Contact.js'

// PawStampの初期化関数をインポート
import { initPawStamp } from './utils/PawStamp.js';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.querySelector('#app');
  if (!app) return;

  // メインコンテナ（<main>）を生成して配置
  const main = document.createElement('main');
  main.className = 'flex-grow relative isolate';

  // Profile以降で共有する固定背景
  main.style.setProperty(
    '--section-background',
    `url('${import.meta.env.BASE_URL}img/background/momiji_BackGround.webp')`
  );

app.appendChild(main);

  // 各ページ・セクションの中身をDOMに挿入
  initTop(main);
  initProfile(main);
  initNews(main);
  initWorks(main);
  // initSkillLevel(main);
  initSkillSet(main);
  initMindSet(main);
  initContact(main);

  // 共通ヘッダーの挿入
  initHeader();

  // PawStampの初期化
  initPawStamp();
});