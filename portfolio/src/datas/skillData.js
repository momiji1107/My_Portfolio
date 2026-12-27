export const skillCategories = [
    {
        id: 'programming',
        name: 'プログラミング言語',
        icon: '💻',
        skills: [
            {
                name: 'C#(Unity)',
                icon: `${import.meta.env.BASE_URL}img/icon/csharp.png`,
                level: 5,
                description: 'Unityでのゲーム制作に使用しています。'
            },
            {
                name: 'Java',
                icon: `${import.meta.env.BASE_URL}img/icon/java.png`,
                level: 4,
                description: '授業でのJavaの学習を通して、オブジェクト指向の基礎を学びました。'
            },
            {
                name: 'C',
                icon: `${import.meta.env.BASE_URL}img/icon/c.png`,
                level: 4,
                description: '授業でのC言語の学習を通して、プログラミングの基礎を学びました。'
            },
            {
                name: 'C++',
                icon: `${import.meta.env.BASE_URL}img/icon/c++.jpeg`,
                level: 4,
                description: '授業を通して、C++の基礎を学んでいます。'
            },
            {
                name: 'Assembly',
                icon: `${import.meta.env.BASE_URL}img/icon/assembly.jpg`,
                level: 3,
                description: '授業での学習を通じて、アセンブリ言語の基礎を学びました。'
            },
            {
                name: 'HTML',
                icon: `${import.meta.env.BASE_URL}img/icon/html.png`,
                level: 2,
                description: 'ポートフォリオサイトなどのWebページや、授業でのシステム画面制作に使用しています。'
            },
            {
                name: 'CSS',
                icon: `${import.meta.env.BASE_URL}img/icon/css.png`,
                level: 2,
                description: 'Tailwind CSSなどを使用して、Webページのデザインを制作しています。'
            },
            {
                name: 'JavaScript',
                icon: `${import.meta.env.BASE_URL}img/icon/javascript.png`,
                level: 1,
                description: 'Webページのインタラクティブな機能を実装するために使用しています。'
            }
        ]
    },

    {
        id: 'tools',
        name: '開発ツール',
        icon: '🛠️',
        skills: [
            {
                name: 'Unity',
                icon: `${import.meta.env.BASE_URL}img/icon/unity.png`,
                level: 5,
                description: 'ゲーム制作サークルでのチーム開発を中心に使用しています。'
            },
            {
                name: 'ibis Paint',
                icon: `${import.meta.env.BASE_URL}img/icon/ibispaint.png`,
                level: 5,
                description: 'イラスト制作や画像処理に使用しています。'
            },
            {
                name: 'Canva',
                icon: `${import.meta.env.BASE_URL}img/icon/canva.png`,
                level: 4,
                description: 'UIデザインや企画書の作成に使用しています。'
            },
            {
                name: 'Blender',
                icon: `${import.meta.env.BASE_URL}img/icon/blender.png`,
                level: 3,
                description: 'ゲーム制作に必要な3Dモデルや素材の制作に使用しています。'
            }
        ]
    },

    {
        id: 'environment',
        name: 'IDE',
        icon: '🖋️',
        skills: [
            {
                name: 'Rider',
                icon: `${import.meta.env.BASE_URL}img/icon/rider.png`,
                level: 4,
                description: 'Unityでのゲーム開発を中心に使用しています。'
            },
            {
                name: 'VS Code',
                icon: `${import.meta.env.BASE_URL}img/icon/vscode.png`,
                level: 4,
                description: 'ポートフォリオサイトやシステム開発に使用しています。'
            },
            {
                name: 'Visual Studio',
                icon: `${import.meta.env.BASE_URL}img/icon/visualstudio.png`,
                level: 2,
                description: 'C/C++などのプログラム開発に使用しています。'
            },
            {
                name: 'XCode',
                icon: `${import.meta.env.BASE_URL}img/icon/xcode.png`,
                level: 1,
                description: 'Siv3Dを用いたプログラム開発に使用しています。'
            }
        ]
    },

    {
        id: 'management',
        name: '管理ツール',
        icon: '⚙️',
        skills: [
            {
                name: 'GitHub',
                icon: `${import.meta.env.BASE_URL}img/icon/github.png`,
                level: 4,
                description: 'チーム開発でのバージョン管理や、プログラミング課題のソースコード管理に使用しています。'
            },
            {
                name: 'Notion',
                icon: `${import.meta.env.BASE_URL}img/icon/notion.png`,
                level: 4,
                description: 'プログラミング知識のまとめや、制作のタスク管理などに使用しています。'
            },
            {
                name: 'HackMD',
                icon: `${import.meta.env.BASE_URL}img/icon/hackmd.png`,
                level: 4,
                description: 'チーム開発での議事録制作などに使用しています。'
            },
            {
                name: 'Google Sheets',
                icon: `${import.meta.env.BASE_URL}img/icon/googlesheets.png`,
                level: 4,
                description: 'パラメータやデータの整理、タスクの管理などに使用しています。'
            }
        ]
    }
];