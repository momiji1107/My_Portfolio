import './style.css'
import { worksData } from './datas/worksData.js'
import { initPawStamp } from './utils/PawStamp.js'

document.addEventListener('DOMContentLoaded', () => {

    initPawStamp()

    // 現在のHTMLファイル名から作品IDを取得
    const fileName = window.location.pathname.split('/').pop()
    const workId = fileName.replace('.html', '')

    // 該当する作品データを取得
    const work = worksData.find(item => item.id === workId)

    const app = document.querySelector('#app')

    if (!app || !work) {
        if (app) {
            app.textContent = '作品が見つかりませんでした。'
        }
        return
    }

    // 詳細ページの表示
    initWorkDetail(app, work)
})

function initWorkDetail(container, work) {

    const main = document.createElement('main')

    main.className = `
        relative isolate
        min-h-screen
        w-full
        px-5 py-10
    `

    // 共通背景画像を設定
    main.style.setProperty(
        '--section-background',
        `url('${import.meta.env.BASE_URL}img/background/momiji_BackGround.webp')`
    )

    // 作品タイトル
    const title = document.createElement('h1')

    title.className = `
        text-4xl font-bold
        text-[#75401f]
        text-center
        mb-8
    `

    title.textContent = work.title

    main.appendChild(title)

    // 作品紹介
    const description = document.createElement('p')

    description.className = `
        max-w-4xl mx-auto
        text-[#704522]
        text-lg
        leading-relaxed
        mb-10
    `

    description.textContent = work.description

    main.appendChild(description)

    // 作品画像
    const imageArea = document.createElement('div')

    imageArea.className = `
        max-w-5xl mx-auto
        grid grid-cols-1 md:grid-cols-2
        gap-4
    `

    work.images.forEach(imagePath => {

        const image = document.createElement('img')

        image.src = `${import.meta.env.BASE_URL}${imagePath}`

        image.alt = `${work.title} の作品画像`

        image.className = `
            w-full
            rounded-xl
            shadow-md
        `

        imageArea.appendChild(image)

    })

    main.appendChild(imageArea)

    // 作品情報
    const info = document.createElement('div')

    info.className = `
        max-w-4xl mx-auto
        mt-12 p-6
        rounded-xl
        bg-white/80
        shadow-md
    `

    info.innerHTML = `
        <h2 class="text-2xl font-bold text-[#75401f] mb-5">
            作品情報
        </h2>

        <p class="mb-3">
            <strong>制作期間：</strong>${work.period}
        </p>

        <p class="mb-3">
            <strong>制作人数：</strong>${work.members}
        </p>

        <p>
            <strong>担当：</strong>${work.roles}
        </p>
    `

    main.appendChild(info)

    // GitHubリンク
    if (work.github) {

        const github = document.createElement('a')

        github.href = work.github
        github.target = '_blank'
        github.rel = 'noopener noreferrer'

        github.textContent = 'GitHubを見る →'

        github.className = `
            block w-fit mx-auto mt-10
            px-6 py-3
            rounded-full
            bg-[#ed7935]
            hover:bg-[#d96120]
            text-white font-bold
            transition-all
        `

        main.appendChild(github)

    }

    container.appendChild(main)
}
