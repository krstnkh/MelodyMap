// Данные для страниц жанров
const genrePages = {
    'pop': {
        title: 'Поп-музыка',
        subtitle: 'Легкая, эмоциональная, с хуками, которые застревают в голове',
        icon: 'fa-star',
        color: '#5680E9',
        description: `
            <h2>Представьте, что вы включаете радио...</h2>
            <p>И мелодия моментально цепляет вас — это поп-музыка! Легкая, эмоциональная, с хуками, которые застревают в голове, она говорит о любви, мечтах и жизни.</p>
            
            <h3>2025 год: Микс ретро и футуризма</h3>
            <p>В 2025 году поп смешивает ретро-вайбы 2010-х с футуристическими битами, создавая идеальный саундтрек для вечеринок и размышлений. Billie Eilish шепчет о чувствах, Shawn Mendes покоряет подростков, а Ariana Grande задает моду на вокальные акробатики.</p>
            
            <h3>Поп-музыка в России</h3>
            <p>В России Мари Краймбрери и Анна Асти покоряют чарты лиричными хитами, а Дима Билан остается вечным романтиком. Хотите хит? Слушайте "Abracadabra" от Lady Gaga или "Царица" от Анна Асти.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-brain"></i>
                    <h4>Запоминаемость</h4>
                    <p>Простая структура и повторяющиеся припевы</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-heart"></i>
                    <h4>Эмоциональность</h4>
                    <p>Темы любви, отношений, мечтаний</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-chart-line"></i>
                    <h4>Коммерческий успех</h4>
                    <p>Ориентация на радиоформат и чарты</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-users"></i>
                    <h4>Массовость</h4>
                    <p>Доступность для широкой аудитории</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> В 2016 году Моцарт обогнал Адель по продажам CD благодаря переизданию — классика иногда "вторгается" в поп!</p>
            </div>
        `,
        videoId: '2JdkH9-Kn38',
        videoInfo: {
            title: 'Поп-музыка: От The Beatles до современности',
            duration: '18:45'
        }
    },
    
    'hiphop': {
        title: 'Хип-Хоп',
        subtitle: 'Ритм улиц, где каждый бит рассказывает историю',
        icon: 'fa-microphone-alt',
        color: '#84CEEB',
        description: `
            <h2>Голос улиц и поколений</h2>
            <p>Хип-хоп — это ритм улиц, где каждый бит рассказывает историю. От социальных протестов до историй успеха, рэперы рифмуют жизнь.</p>
            
            <h3>Глобальное доминирование</h3>
            <p>В 2025 году это самый популярный жанр в мире (30% стримов на Spotify!). Kendrick Lamar разрывает чарты с "Not Like Us", Doechii добавляет дерзости с "Denial", а Drake остается королем мелодий.</p>
            
            <h3>Российская сцена</h3>
            <p>В России Моргенштерн шокирует эпатажем, Oxxxymiron сражает интеллектуальными текстами, а Баста добавляет душевности. Хип-хоп — это голос, который не замолчит.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-drum"></i>
                    <h4>Бит</h4>
                    <p>Сложные ритмические паттерны</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-pen"></i>
                    <h4>Лирика</h4>
                    <p>Стихи о реальной жизни и социальных проблемах</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-record-vinyl"></i>
                    <h4>Сэмплинг</h4>
                    <p>Использование фрагментов других композиций</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-people-arrows"></i>
                    <h4>Флоу</h4>
                    <p>Уникальная манера чтения и подачи</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Термин "рэп" — от африканских традиций устного рассказа, а в 1970-х Бронкс сделал его глобальным.</p>
            </div>
        `,
        videoId: '_Yhyp-_hX2s',
        videoInfo: {
            title: 'Хип-хоп: От уличной культуры до мировых чартов',
            duration: '22:30'
        }
    },
    
    'rock': {
        title: 'Рок-музыка',
        subtitle: 'Адреналин в венах, гитарные риффы и сырые эмоции',
        icon: 'fa-guitar',
        color: '#5AB9EA',
        description: `
            <h2>Музыка бунтарей и мечтателей</h2>
            <p>Рок — это адреналин в венах, где гитарные риффы и сырые эмоции создают бурю. Это музыка бунтарей и мечтателей, от стадионных гимнов до интимных баллад.</p>
            
            <h3>Ренессанс рока</h3>
            <p>В 2025 году рок переживает ренессанс, смешивая ностальгию 90-х с современным вайбом, который цепляет молодежь. The Killers зажигают с эпическими мелодиями, Måneskin приносят дерзкий глэм-рок, а girl in red добавляет инди-рок с откровенными текстами.</p>
            
            <h3>Легенды русского рока</h3>
            <p>В России легендарное "Кино" Виктора Цоя вдохновляет поколения, Земфира ломает стереотипы своими поэтичными треками, а ДДТ Юрия Шевчука остается голосом протеста. Хотите зарядиться? Включите "Bright Lights" от The Killers или "ZITTI E BUONI" от Måneskin.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-fire"></i>
                    <h4>Энергия</h4>
                    <p>Мощные риффы и драйвовые ритмы</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-microphone-alt"></i>
                    <h4>Экспрессия</h4>
                    <p>Эмоциональный, часто хриплый вокал</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-guitar"></i>
                    <h4>Гитарное мастерство</h4>
                    <p>Сложные соло и уникальное звучание</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-comment"></i>
                    <h4>Социальный комментарий</h4>
                    <p>Тексты о проблемах общества</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> В 1969 году рок-фестиваль Вудсток собрал 400 тысяч человек, а его грязное поле стало символом свободы — рок до сих пор объединяет!</p>
            </div>
        `,
        videoId: 'fJ9rUzIMcZQ',
        videoInfo: {
            title: 'Рок-революция: От Элвиса до наших дней',
            duration: '25:15'
        }
    },
    
    'country': {
        title: 'Кантри',
        subtitle: 'Музыка души, что звучит словно теплый ветер над бескрайними полями',
        icon: 'fa-hat-cowboy',
        color: '#FF9A76',
        description: `
            <h2>Истории о любви и жизни</h2>
            <p>Кантри — это музыка души, что звучит так, словно теплый ветер над бескрайними полями сплетаются в историю о любви. Это мелодии, которые обнимают сердца.</p>
            
            <h3>Современное кантри</h3>
            <p>В 2025 году кантри расцветает, впитывая поп и хип-хоп, сохраняя свою душевную искренность и обнимая слушателя через текста. Taylor Swift, чьи ранние хиты вроде "You Belong With Me" покорили мир, и Miley Cyrus, добавляющая бунтарский дух в "Wrecking Ball".</p>
            
            <h3>Российское кантри</h3>
            <p>Шаман зажигает патриотическим огнем, Пелагея возвращает к корням через фольклор, а Полина Гагарина добавляет душевности с лиричными мотивами, близкими к поп-кантри. Включите "Я русский" от Шамана или "Обезоружена" от Полины Гагариной — эти песни, как объятия родной земли, тронут до слез. Кантри — это музыка, которая шепчет: ты не один.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-book-open"></i>
                    <h4>Сторителлинг</h4>
                    <p>Нарративные, часто сюжетные тексты</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-road"></i>
                    <h4>Тематика</h4>
                    <p>Сельская жизнь, любовь, семья, работа</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-guitar"></i>
                    <h4>Инструменты</h4>
                    <p>Акустические гитары, банджо, скрипки</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-accent"></i>
                    <h4>Вокал</h4>
                    <p>Теплый, часто с южным акцентом</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Долли Партон написала хит "Jolene" за 15 минут, вдохновившись телезвездой, и эта песня стала гимном сердец по всему миру!</p>
            </div>
        `,
        videoId: 'wfteL9FWM2o',
        videoInfo: {
            title: 'Кантри: Музыка американской души',
            duration: '24:15'
        }
    },
    
    'electronic': {
        title: 'EDM',
        subtitle: 'Пульс ночи, где синтезаторы и дропы заставляют танцевать до утра',
        icon: 'fa-headphones',
        color: '#8860D0',
        description: `
            <h2>Саундтрек фестивалей</h2>
            <p>EDM — это пульс ночи, где синтезаторы и дропы заставляют танцевать до утра. В 2025 году жанр фокусируется на гибридах с хип-хопом. Это саундтрек фестивалей и ночных танцев, объединяющий людей по всему миру.</p>
            
            <h3>Легенды EDM</h3>
            <p>Calvin Harris, чьи хиты вроде "This Is What You Came For" знают все, David Guetta и Tiësto — легенды, покорившие чарты и стадионы. В России ARTY покоряет сцены эпичными треками, DJ Smash добавляет поп-звучание.</p>
            
            <h3>Энергия для жизни</h3>
            <p>Включите песни из этого жанра и почувствуйте, как музыка поднимает настроение. EDM — это энергия, которая вдохновляет жить ярко.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-synth"></i>
                    <h4>Синтез</h4>
                    <p>Создание новых звуков с нуля</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-wave-square"></i>
                    <h4>Ритм</h4>
                    <p>Сложные, часто механические ритмы</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-sliders-h"></i>
                    <h4>Процессинг</h4>
                    <p>Глубокое редактирование и обработка</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-vr-cardboard"></i>
                    <h4>Иммерсивность</h4>
                    <p>Объемный звук и пространственные эффекты</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Чикаго назвал улицу в честь пионера EDM Фрэнки Наклза.</p>
            </div>
        `,
        videoId: 'FGBhQbmPwH8',
        videoInfo: {
            title: 'EDM: От диско до фестивалей',
            duration: '20:10'
        }
    },
    
    'rnb': {
        title: 'R&B',
        subtitle: 'Музыка, что течет как теплый мед, обволакивая душу',
        icon: 'fa-heart',
        color: '#E84A5F',
        description: `
            <h2>Песни о любви и страсти</h2>
            <p>R&B — это музыка, что течет как теплый мед, обволакивая душу мягкими вокальными переливами и ритмами, которые бьют прямо в сердце. Это песни о любви, страсти и боли, где каждый аккорд звучит как признание под звездным небом.</p>
            
            <h3>Современный R&B</h3>
            <p>В 2025 году R&B расцветает, смешивая соул с хип-хопом и электроникой, создавая магию, от которой невозможно оторваться. Rihanna завораживает своим мощным вокалом в "Umbrella", The Weeknd добавляет мрачной магии.</p>
            
            <h3>Российский R&B</h3>
            <p>В России Zivert добавляет электронные нотки, Елка дарит поп-душевность, а МакSим вплетает романтику в свои баллады. Включите "Umbrella" от Rihanna или "Танцуй" от Елки — эти треки унесут вас в мир, где чувства говорят громче слов. R&B — это музыка, которая обнимает и не отпускает.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-heartbeat"></i>
                    <h4>Эмоция</h4>
                    <p>Глубокий, выразительный вокал</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-waveform"></i>
                    <h4>Гладкость</h4>
                    <p>Плавные переходы и мягкие аранжировки</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-drum"></i>
                    <h4>Сложный ритм</h4>
                    <p>Софистицированные ритмические паттерны</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-user-friends"></i>
                    <h4>Интимность</h4>
                    <p>Личные, часто автобиографичные тексты</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> В 2025 году R&B доминирует в чартах Spotify благодаря хитам Rihanna и The Weeknd, а их треки собирают миллиарды стримов. Rihanna записала "Umbrella" за один вечер!</p>
            </div>
        `,
        videoId: '4NRXx6U8ABQ',
        videoInfo: {
            title: 'R&B: От соула до современных хитов',
            duration: '19:50'
        }
    },
    
    'latin': {
        title: 'Латино',
        subtitle: 'Жаркие ритмы сальсы, реггетона и кумбии',
        icon: 'fa-sun',
        color: '#FF6B6B',
        description: `
            <h2>Танец и страсть в каждом аккорде</h2>
            <p>Латино — это жаркие ритмы сальсы, реггетона и кумбии, которые заставляют двигаться.</p>
            
            <h3>Мировые звезды латино</h3>
            <p>Bad Bunny и Karol G доминируют с хитами вроде "Milagros", а Grupo Frontera добавляет романтики. В России жанр редок, но МакSим и Елка экспериментируют с латино-мотивами, добавляя русскую лирику.</p>
            
            <h3>Культура танца</h3>
            <p>Латино — это танец и страсть в каждом аккорде, музыка, которая заставляет сердце биться в ритме самбы и тело двигаться в такт сальсе.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-drum"></i>
                    <h4>Клаве</h4>
                    <p>Фундаментальный ритмический паттерн</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-fire"></i>
                    <h4>Энергия</h4>
                    <p>Высокий темп и танцевальность</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-language"></i>
                    <h4>Язык</h4>
                    <p>Испанский и португальский как основа</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-heart"></i>
                    <h4>Страсть</h4>
                    <p>Эмоциональная, часто драматичная подача</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Танго родилось на улицах Буэнос-Айреса в 1880-х, а "Despacito" стал первым испаноязычным хитом №1 в США за 20 лет.</p>
            </div>
        `,
        videoId: 'DpJhXvkR-7M',
        videoInfo: {
            title: 'Латино: От сальсы до реггетона',
            duration: '21:20'
        }
    },
    
    'kpop': {
        title: 'K-Pop',
        subtitle: 'Яркий вихрь мелодий, синхронные танцы и ослепительные костюмы',
        icon: 'fa-music',
        color: '#FF4081',
        description: `
            <h2>Вселенная поп-культуры</h2>
            <p>K-Pop — это яркий вихрь мелодий, где синхронные танцы, ослепительные костюмы и заразительные ритмы создают магию, что захватывает сердце с первого аккорда.</p>
            
            <h3>Мировое господство</h3>
            <p>В 2025 году K-Pop правит чартами, объединяя миллионы фанатов по всему миру своей энергией и искренностью. BTS, чьи "Dynamite" и "Butter" стали гимнами даже для тех, кто далек от жанра, BLACKPINK, покоряющие сцены с "How You Like That", и Stray Kids, зажигающие молодежь, — иконы, которых знает каждый.</p>
            
            <h3>Фан-культура в России</h3>
            <p>В России K-Pop вдохновляет фан-культуру. Включите "Dynamite" от BTS или "High Horse" от SEVENTEEN и позвольте этой энергии унести вас в мир, где возможно все. K-Pop — это музыка, которая заставляет сердце биться быстрее и мечтать о большем.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-users"></i>
                    <h4>Группы</h4>
                    <p>Структурированные коллективы с ролями</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-dance"></i>
                    <h4>Хореография</h4>
                    <p>Сложные синхронные танцы</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-palette"></i>
                    <h4>Концепты</h4>
                    <p>Единые визуальные и музыкальные темы</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-globe"></i>
                    <h4>Глобализация</h4>
                    <p>Мультиязычные релизы и мировые туры</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> BTS стали первой K-Pop группой, выступившей на шоу Saturday Night Live в 2019 году, а их "Dynamite" собрал 1 миллиард просмотров на YouTube быстрее, чем любой другой трек в истории жанра!</p>
            </div>
        `,
        videoId: 'Tgcc5V9Hu3g',
        videoInfo: {
            title: 'K-Pop: Корейская волна',
            duration: '23:45'
        }
    },
    
    'indie': {
        title: 'Инди',
        subtitle: 'Музыка свободы, где каждый аккорд — это письмо, написанное сердцем',
        icon: 'fa-compass',
        color: '#A5668B',
        description: `
            <h2>Мир искренности и тепла</h2>
            <p>Инди — это музыка свободы, где каждый аккорд — это письмо, написанное сердцем, это мир, где гитары, фолковые мотивы и искренние тексты создают мир, в котором хочется остаться навсегда.</p>
            
            <h3>Расцвет инди-музыки</h3>
            <p>В 2025 году инди расцветает, трогая молодежь своей честностью и теплом. Ed Sheeran, чьи баллады вроде "Perfect" покорили миллионы, Vance Joy с его гимном "Riptide" и The Lumineers, чья "Ophelia" стала саундтреком юности, — голоса поколения.</p>
            
            <h3>Философия независимости</h3>
            <p>Инди — это не столько жанр, сколько философия: создание музыки на своих условиях. Это музыка, что обнимает душу и шепчет: ты особенный.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-user"></i>
                    <h4>Аутентичность</h4>
                    <p>Честное самовыражение без коммерческого давления</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-flask"></i>
                    <h4>Эксперимент</h4>
                    <p>Поиск новых звуков и форм</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-users"></i>
                    <h4>Сообщество</h4>
                    <p>Тесная связь с фанатами и локальными сценами</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-paint-brush"></i>
                    <h4>Целостность</h4>
                    <p>Единство музыкального и визуального образа</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Ed Sheeran написал "Perfect" за 10 минут в гримерке, а теперь люди по всему миру снимают под нее романтичные видео с фонариками.</p>
            </div>
        `,
        videoId: 'xx7L2Q6wC8s',
        videoInfo: {
            title: 'Инди-музыка: Философия независимости',
            duration: '22:40'
        }
    },
    
    'jazz': {
        title: 'Джаз',
        subtitle: 'Импровизация и свобода, где саксофон и "синие ноты" рассказывают историю души',
        icon: 'fa-music',
        color: '#C1C8E4',
        description: `
            <h2>Разговор на языке музыки</h2>
            <p>Джаз — это импровизация и свобода, где саксофон и "синие ноты" рассказывают историю души вплетая в мелодии тоску, радость и надежду. Это словно разговор с ночным городом под мерцающими звёздами.</p>
            
            <h3>Современный джаз</h3>
            <p>В 2025 году джаз оживает, смешивая традиции с хип-хопом и электроникой, но сохраняя свою магию — ту, что заставляет сердце биться в ритме. Ambrose Akinmusire рисует звуковые пейзажи, Yazz Ahmed добавляет восточные мотивы, а Ron Carter ласкает струны басов, как старый поэт.</p>
            
            <h3>Джаз в России</h3>
            <p>В России Игорь Бутман создает джазовые симфонии, Владимир Чекасин экспериментирует с авангардом. Если вы хотите чтобы музыка унесла вас туда, где время останавливается, а душа говорит, то вам нужно слушать джаз. Джаз — это музыка, что раскрывает глубины вашей собственной истории, шепча о вечности.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-bolt"></i>
                    <h4>Импровизация</h4>
                    <p>Спонтанное музыкальное творчество</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-waveform"></i>
                    <h4>Свинг</h4>
                    <p>Характерная ритмическая пульсация</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-code-branch"></i>
                    <h4>Синкопа</h4>
                    <p>Смещение акцентов для создания напряжения</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-comments"></i>
                    <h4>Call and Response</h4>
                    <p>Музыкальный диалог между инструментами</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Джаз родился в Новом Орлеане, где уличные музыканты превратили африканские ритмы в гимн свободы, и к 1920-м он стал саундтреком эпохи, когда люди танцевали, чтобы забыть о тяготах жизни.</p>
            </div>
        `,
        videoId: 'vmDDOFXSgAs',
        videoInfo: {
            title: 'Джаз: Искусство спонтанной гармонии',
            duration: '28:45'
        }
    },
    
    'classical': {
        title: 'Классическая музыка',
        subtitle: 'Вечность, запечатленная в нотах, где оркестры и фортепиано рассказывают истории',
        icon: 'fa-violin',
        color: '#5D576B',
        description: `
            <h2>Мост через время</h2>
            <p>Классическая музыка — это вечность, запечатленная в нотах, где оркестры и фортепиано рассказывают истории, что переплетают века, словно шелковые нити, соединяющие сердца.</p>
            
            <h3>Эволюция классики</h3>
            <p>Зародившись в Средневековье, классика расцвела в барокко, когда Антонио Вивальди создал "Четыре сезона". В XIX веке романтизм Чайковского и Рахманинова подарил симфонии, что пели о любви и судьбе, а в XX веке Шостакович запечатлел в нотах трагедии эпохи.</p>
            
            <h3>Современная интерпретация</h3>
            <p>В 2025 году классика оживает в саундтреках и современных интерпретациях, трогая молодежь своей глубиной. Людовико Эйнауди, чьи фортепианные полотна стали новым мировым классическим эталоном, Jessie Montgomery переосмысливает традиции, а HAIM добавляют современный вайб.</p>
            
            <h3>Русская классика</h3>
            <p>В России Сергей Рахманинов, Пётр Чайковский и Дмитрий Шостакович остаются маяками вечности. Включите "Зиму" Вивальди в танго-аранжировке или "Nuvole Bianche" Людовико Эйнауди — и позвольте классике оживить ваши мечты. Классическая музыка — это мост через время, где каждая нота говорит о вашей душе.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-book"></i>
                    <h4>Нотная запись</h4>
                    <p>Точное фиксирование музыкальной мысли</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-users"></i>
                    <h4>Оркестровка</h4>
                    <p>Искусство сочетания инструментов</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-route"></i>
                    <h4>Форма</h4>
                    <p>Структура сонаты, симфонии, концерта</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-history"></i>
                    <h4>Традиция</h4>
                    <p>Связь поколений музыкантов</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Исследования подтвердили, что классическая музыка стимулирует дофамин и активирует области мозга, связанные с памятью и вниманием. Также классика снижает стресс у коров, увеличивая надои молока на 3–7%!</p>
            </div>
        `,
        videoId: 'oy2zDJPIgwc',
        videoInfo: {
            title: 'Классическая музыка: От барокко до современности',
            duration: '35:20'
        }
    },
    
    'metal': {
        title: 'Метал',
        subtitle: 'Яростная буря гитар, где скоростные риффы и грохот барабанов сливаются в крик души',
        icon: 'fa-volume-up',
        color: '#1A1A1A',
        description: `
            <h2>Музыка, что пылает огнем свободы</h2>
            <p>Метал — это яростная буря гитар, где скоростные риффы и грохот барабанов сливаются в крик души, что разрывает небеса, как молния в ночи.</p>
            
            <h3>История метала</h3>
            <p>Зародившись в конце 1960-х в Бирмингеме с Black Sabbath, чьи мрачные аккорды стали революцией, метал вырос из хард-рока в 1970-х, когда Judas Priest и Iron Maiden добавили скорости и эпичности, а в 1980-х Metallica и Slayer сделали его гимном бунтарей.</p>
            
            <h3>Современный метал</h3>
            <p>В 2025 году метал полыхает ярче, чем когда-либо, от трэш-метала до дэткора, вдохновляя молодежь своей мощью. Machine Head сотрясают сцены эпическими риффами, Lorna Shore разжигают адский огонь дэткора, а Lamb of God с их гимном "Sepsis" — это пламя 2025 года.</p>
            
            <h3>Русский метал</h3>
            <p>В России Ария и Кипелов — легенды, чьи баллады и риффы стали саундтреком поколений, а Эпидемия добавляет эпичности с фэнтезийными историями. Включите "Кровь за кровь" от Арии — и ощутите, как метал разжигает в вас неукротимый огонь. Метал — это музыка, что бьется в груди, как сердце воина, и зовет к битве за свою правду.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-bolt"></i>
                    <h4>Мощь</h4>
                    <p>Высокая громкость и плотность звука</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-cog"></i>
                    <h4>Техника</h4>
                    <p>Виртуозная игра и сложные аранжировки</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-book"></i>
                    <h4>Темы</h4>
                    <p>Философия, мифология, социальная критика</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-users"></i>
                    <h4>Субкультура</h4>
                    <p>Сильное сообщество и концертная культура</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> В 1981 году Metallica записала свой первый демо-трек в гараже, а сегодня их "Enter Sandman" звучит на стадионах, доказывая, что метал — это голос, который не замолчит.</p>
            </div>
        `,
        videoId: '6N9XxcHbzHM',
        videoInfo: {
            title: 'Метал: От Black Sabbath до наших дней',
            duration: '27:30'
        }
    },
    
    'reggae': {
        title: 'Регги',
        subtitle: 'Ямайский вайб, где "off-beat" гитары и тексты о мире создают релакс',
        icon: 'fa-sun',
        color: '#FFD166',
        description: `
            <h2>Музыка свободы и единства</h2>
            <p>Регги — это ямайский вайб, где "off-beat" гитары и тексты о мире создают релакс. Это музыка свободы, рожденная в 1960-х в трущобах Кингстона, где Боб Марли превратил протест в гимны единства, вдохновляя миллионы бороться за любовь и справедливость.</p>
            
            <h3>Современное регги</h3>
            <p>В 2025 году регги пылает, смешивая рэп и соул, но храня свой вайб. Protoje и Chronixx несут факел Марли.</p>
            
            <h3>Регги в России</h3>
            <p>В России Jah Division и Don Diego вдыхают ямайский дух, РСП добавляя иронию. Включите "Now That We've Found Love" от Third World — и позвольте ритму унести вас к солнцу. Регги — это огонь души, зовущий к миру.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-drum"></i>
                    <h4>Риддим</h4>
                    <p>Характерный ритмический паттерн</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-hand-peace"></i>
                    <h4>Сообщение</h4>
                    <p>Тексты о мире, любви и справедливости</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-bass"></i>
                    <h4>Басс-линии</h4>
                    <p>Мелодичные, часто ведущие бас-партии</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-spa"></i>
                    <h4>Дыхание</h4>
                    <p>Расслабленный, медитативный темп</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> Регги родилось из ска и рокстеди в 1960-х, а слово "reggae" от ямайского сленга "rasta road" стало символом свободы благодаря Бобу Марли.</p>
            </div>
        `,
        videoId: 'CHekYTnyyJ0',
        videoInfo: {
            title: 'Регги: От Боба Марли до современности',
            duration: '26:40'
        }
    },
    
    'blues': {
        title: 'Блюз',
        subtitle: 'Музыка сердца, где "синие ноты" рассказывают о боли и радости',
        icon: 'fa-guitar',
        color: '#3A506B',
        description: `
            <h2>Музыка, что исцеляет раны и дарит надежду</h2>
            <p>Блюз — это музыка сердца, где "синие ноты" рассказывают о боли и радости, сплетают боль и радость, словно ветер над Миссисипи, шепчущий о жизни.</p>
            
            <h3>Корни блюза</h3>
            <p>Рожденный в конце XIX века в афроамериканских общинах Юга США, блюз вырос из духовных песен и рабочих гимнов, став криком души рабов и их потомков.</p>
            
            <h3>Современный блюз</h3>
            <p>В 2025 году он горит, смешивая рок и соул, но храня свою правду. Christone "Kingfish" Ingram и Shemekia Copeland задают тон, а "Bad Like Me" — хит жанра.</p>
            
            <h3>Блюз в России</h3>
            <p>В России Юрий Наумов и Алексей Белов несут блюзовую традицию. Включите блюз и ощутите, как он касается вашей души. Блюз — это музыка, что исцеляет раны и дарит надежду.</p>
            
            <div class="characteristics-grid">
                <div class="characteristic">
                    <i class="fas fa-heart-broken"></i>
                    <h4>Эмоция</h4>
                    <p>Выражение печали, тоски, надежды</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-code"></i>
                    <h4>12-тактовый блюз</h4>
                    <p>Классическая аккордовая прогрессия</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-slide"></i>
                    <h4>Блюзовые ноты</h4>
                    <p>Пониженные III, V и VII ступени</p>
                </div>
                <div class="characteristic">
                    <i class="fas fa-comment"></i>
                    <h4>Call and Response</h4>
                    <p>Диалог между голосом и инструментом</p>
                </div>
            </div>
            
            <div class="fun-fact">
                <i class="fas fa-lightbulb"></i>
                <p><strong>Забавный факт:</strong> "Blue notes" — от термина "blue devils" (депрессия), а W.C. Handy назван "отцом блюза".</p>
            </div>
        `,
        videoId: 'YCSX6N7UZZ0',
        videoInfo: {
            title: 'Блюз: Музыка, изменившая мир',
            duration: '30:15'
        }
    }
};

// Функция для загрузки страницы жанра
function loadGenrePage() {
    // Получаем жанр из URL
    const urlParams = new URLSearchParams(window.location.search);
    const genre = urlParams.get('genre') || 'pop';
    
    // Получаем данные жанра
    const genreData = genrePages[genre] || genrePages['pop'];
    
    // Обновляем заголовок страницы
    document.title = `${genreData.title} | MelodyMap`;
    
    // Обновляем шапку
    const genreIcon = document.getElementById('genreIcon');
    const genreTitle = document.getElementById('genreTitle');
    const genreSubtitle = document.getElementById('genreSubtitle');
    const genreDescription = document.getElementById('genreDescription');
    
    if (genreIcon) {
        genreIcon.innerHTML = `<i class="fas ${genreData.icon}"></i>`;
        genreIcon.style.backgroundColor = genreData.color;
    }
    
    if (genreTitle) genreTitle.textContent = genreData.title;
    if (genreSubtitle) genreSubtitle.textContent = genreData.subtitle;
    if (genreDescription) genreDescription.innerHTML = genreData.description;
    
    // Добавляем видео
    const videoContainer = document.getElementById('videoContainer');
    if (videoContainer) {
        videoContainer.innerHTML = `
            <div class="video-info">
                <h3>${genreData.videoInfo.title}</h3>
                <span class="video-duration">${genreData.videoInfo.duration}</span>
            </div>
            <div class="video-wrapper">
                <iframe 
                    width="100%" 
                    height="500" 
                    src="https://www.youtube.com/embed/${genreData.videoId}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        `;
    }
    
    // Загружаем сообщения чата
    loadChatMessages(genre);
    
    // Загружаем активные батлы
    loadActiveBattles(genre);
    
    // Обновляем баланс валюты
    updateCurrencyDisplay();
    
    // Загружаем достижения
    loadUserAchievements();
    
    // Загружаем магазин
    loadShopItems();
}

// Вспомогательная функция для осветления цвета
function lightenColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    
    return '#' + (
        0x1000000 +
        (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1);
}

// Загружаем страницу при загрузке DOM
document.addEventListener('DOMContentLoaded', loadGenrePage);

// ===== ФУНКЦИИ ДЛЯ СИСТЕМЫ СООБЩЕСТВА =====

// Получить текущий жанр из URL
function getCurrentGenre() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('genre') || 'pop';
}

// Получить ID пользователя
function getUserId() {
    const user = JSON.parse(localStorage.getItem('melodymap_user') || '{}');
    return user.id || 'user_' + Date.now();
}

// ===== ЧАТ =====
function loadChatMessages(genre) {
    const messages = GenreChat.getMessages(genre);
    const chatContainer = document.getElementById('chatMessages');
    
    if (!chatContainer) return;
    
    if (messages.length === 0) {
        // Примерные начальные сообщения
        const initialMessages = [
            {
                id: 1,
                userId: 'system',
                username: 'MelodyMap',
                message: `Добро пожаловать в обсуждение ${genrePages[genre]?.title || 'жанра'}! Здесь вы можете делиться интересными фактами, задавать вопросы и общаться с другими любителями музыки.`,
                timestamp: new Date().toISOString(),
                likes: 15
            },
            {
                id: 2,
                userId: 'expert',
                username: 'Музыкальный эксперт',
                message: getGenreFunQuestion(genre),
                timestamp: new Date(Date.now() - 3600000).toISOString(),
                likes: 8
            }
        ];
        
        chatContainer.innerHTML = initialMessages.map(msg => createMessageElement(msg, genre)).join('');
    } else {
        chatContainer.innerHTML = messages.map(msg => createMessageElement(msg, genre)).join('');
    }
    
    // Прокрутить вниз
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function getGenreFunQuestion(genre) {
    const questions = {
        'pop': 'Знаете ли вы, что первая поп-песня, попавшая в чарты, была записана в 1890-х годах?',
        'rock': 'Интересный факт: термин "рок-н-ролл" изначально был сленговым выражением для обозначения секса!',
        'hiphop': 'А вы знали, что первый рэп-сингл "Rapper\'s Delight" был записан за один дубль в 1979 году?',
        'jazz': 'Джазовый стандарт "Take Five" необычен тем, что написан в размере 5/4, что редко для джаза.',
        'classical': 'Знаете ли вы, что Бетховен продолжал сочинять музыку, даже будучи полностью глухим?',
        'metal': 'Металлисты придумали жест "коза" еще в 1960-х годах, а теперь он известен во всем мире!',
        'reggae': 'Боб Марли однажды сказал: "Когда музыка попадает в тебя, ты не чувствуешь боли".',
        'blues': 'Блюзовые гитаристы часто играют "перебором", имитируя плач человека.',
        'country': 'Кантри-песни часто рассказывают реальные истории из жизни простых людей.',
        'electronic': 'Первый электронный синтезатор был изобретен в 1876 году!',
        'rnb': 'R&B оказал огромное влияние на развитие поп-музыки 2000-х годов.',
        'latin': 'Латиноамериканская музыка часто использует сложные полиритмические паттерны.',
        'kpop': 'K-pop группы проходят годы тренировок перед дебютом.',
        'indie': 'Инди-музыканты часто сами продюсируют и записывают свою музыку.'
    };
    
    return questions[genre] || 'Поделитесь интересным фактом об этом жанре!';
}

function createMessageElement(message, genre) {
    const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userId = getUserId();
    const isLiked = message.likedBy?.includes(userId) || false;
    
    return `
        <div class="chat-message" data-id="${message.id}">
            <div class="message-header">
                <span class="message-user">${message.username}</span>
                <span class="message-time">${time}</span>
            </div>
            <div class="message-content">${message.message}</div>
            <div class="message-actions">
                <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="likeMessage('${genre}', ${message.id})">
                    <i class="fas fa-heart"></i>
                    <span class="like-count">${message.likes || 0}</span>
                </button>
            </div>
        </div>
    `;
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const genre = getCurrentGenre();
    const userId = getUserId();
    
    // Отправляем сообщение
    const newMessage = GenreChat.sendMessage(genre, message, userId);
    
    // Добавляем в чат
    const chatContainer = document.getElementById('chatMessages');
    chatContainer.innerHTML += createMessageElement(newMessage, genre);
    
    // Очищаем поле ввода
    input.value = '';
    
    // Прокручиваем вниз
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Показываем уведомление о награде
    showNotification('+3 ♫ за комментарий в обсуждении');
}

function likeMessage(genre, messageId) {
    const userId = getUserId();
    const likes = GenreChat.likeMessage(genre, messageId, userId);
    
    if (likes !== false) {
        // Обновляем кнопку лайка
        const likeBtn = document.querySelector(`.chat-message[data-id="${messageId}"] .like-btn`);
        const likeCount = likeBtn.querySelector('.like-count');
        
        likeBtn.classList.add('liked');
        likeCount.textContent = likes;
        
        // Показываем уведомление
        showNotification('+1 ♫ за лайк');
    }
}

// ===== БАТЛЫ =====
function loadActiveBattles(genre) {
    const battles = MusicBattles.getGenreBattles(genre);
    const battlesContainer = document.getElementById('battleCards');
    
    if (!battlesContainer) return;
    
    if (battles.length === 0) {
        // Создаем примерные батлы
        const exampleBattles = [
            {
                id: 'battle_' + Date.now(),
                genre: genre,
                title: getBattleTitle(genre, 1),
                description: getBattleDescription(genre, 1),
                participants: Math.floor(Math.random() * 50) + 10,
                endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
                reward: 100
            },
            {
                id: 'battle_' + (Date.now() + 1),
                genre: genre,
                title: getBattleTitle(genre, 2),
                description: getBattleDescription(genre, 2),
                participants: Math.floor(Math.random() * 30) + 5,
                endTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
                reward: 150
            }
        ];
        
        battlesContainer.innerHTML = exampleBattles.map(battle => createBattleCard(battle)).join('');
    } else {
        battlesContainer.innerHTML = battles.map(battle => createBattleCard(battle)).join('');
    }
}

function getBattleTitle(genre, type) {
    const titles = {
        'pop': type === 1 ? 'Лучший поп-сингл 2024' : 'Король/Королева поп-музыки',
        'rock': type === 1 ? 'Величайший гитарный рифф' : 'Лучшая рок-группа всех времен',
        'hiphop': type === 1 ? 'Самый влиятельный рэп-альбом' : 'Величайший МС',
        'jazz': type === 1 ? 'Лучшая джазовая импровизация' : 'Величайший джазмен',
        'classical': type === 1 ? 'Лучшая классическая композиция' : 'Величайший композитор',
        'metal': type === 1 ? 'Самый тяжелый метал-рифи' : 'Легенда метала',
        'reggae': type === 1 ? 'Лучшая регги-песня о мире' : 'Наследник Боба Марли',
        'blues': type === 1 ? 'Самая душевная блюзовая баллада' : 'Король блюза',
        'country': type === 1 ? 'Лучшая кантри-история' : 'Звезда кантри',
        'electronic': type === 1 ? 'Лучший EDM-дроп' : 'Король танцпола',
        'rnb': type === 1 ? 'Самая чувственная R&B баллада' : 'Король/Королева R&B',
        'latin': type === 1 ? 'Лучшая латино-песня для танцев' : 'Король/Королева латино',
        'kpop': type === 1 ? 'Лучший K-pop танец' : 'Лучшая K-pop группа',
        'indie': type === 1 ? 'Самая искренняя инди-песня' : 'Икона инди-сцены'
    };
    
    return titles[genre] || 'Лучший трек в жанре';
}

function getBattleDescription(genre, type) {
    const desc = type === 1 
        ? 'Голосуйте за самый запоминающийся трек этого года!' 
        : 'Выберите лучшего исполнителя в этом жанре!';
    
    return desc;
}

function createBattleCard(battle) {
    const timeLeft = getTimeLeft(battle.endTime);
    const genreData = genrePages[battle.genre] || genrePages['pop'];
    
    return `
        <div class="battle-card" onclick="openBattleModal('${battle.id}')">
            <div class="battle-header">
                <div class="battle-title">${battle.title}</div>
                <div class="battle-status active">Активен</div>
            </div>
            <div class="battle-info">${battle.description}</div>
            <div class="battle-details">
                <div class="detail">
                    <i class="fas fa-users"></i>
                    <span>${battle.participants} участников</span>
                </div>
                <div class="detail">
                    <i class="fas fa-clock"></i>
                    <span>Осталось: ${timeLeft}</span>
                </div>
                <div class="detail">
                    <i class="fas fa-coins"></i>
                    <span>Награда: ${battle.reward} ♫</span>
                </div>
            </div>
            <button class="btn btn-primary battle-join-btn" onclick="joinBattle('${battle.id}', event)">
                <i class="fas fa-sign-in-alt"></i> Присоединиться
            </button>
        </div>
    `;
}

function getTimeLeft(endTime) {
    const end = new Date(endTime);
    const now = new Date();
    const diff = end - now;
    
    if (diff <= 0) return 'Завершен';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}ч ${minutes}м`;
}

function joinBattle(battleId, event) {
    event.stopPropagation();
    
    const userId = getUserId();
    const success = MusicBattles.joinBattle(battleId, userId);
    
    if (success) {
        showNotification('Вы присоединились к батлу! +10 ♫');
        
        // Обновляем кнопку
        const btn = event.target.closest('.battle-join-btn');
        btn.innerHTML = '<i class="fas fa-check"></i> Вы участвуете';
        btn.classList.add('joined');
        btn.disabled = true;
    }
}

function createNewBattle() {
    const genre = getCurrentGenre();
    const battle = MusicBattles.createBattle(genre);
    
    showNotification('Новый батл создан! Вы получаете +25 ♫ за инициативу');
    
    // Перезагружаем список батлов
    loadActiveBattles(genre);
}

function openBattleModal(battleId) {
    const modal = document.getElementById('battleModal');
    const content = document.getElementById('battleModalContent');
    const genre = getCurrentGenre();
    const genreName = genrePages[genre]?.title || 'жанра';
    
    // Заполняем контент модального окна
    content.innerHTML = `
        <h2>Участие в музыкальном батле</h2>
        <p>Батл в жанре: <strong>${genreName}</strong></p>
        <div class="battle-instructions">
            <h3>Как участвовать:</h3>
            <ol>
                <li><strong>Предложите трек</strong> — добавьте свою любимую песню в этом жанре</li>
                <li><strong>Пригласите друзей</strong> — поделитесь ссылкой в соцсетях</li>
                <li><strong>Собирайте голоса</strong> — в течение 24 часов</li>
                <li><strong>Победите!</strong> — получите награду и достижение</li>
            </ol>
        </div>
        <div class="battle-rewards-modal">
            <h3>Награды за участие:</h3>
            <div class="reward-item">
                <i class="fas fa-medal gold"></i>
                <div>
                    <strong>1 место:</strong> 100 ♫ + значок эксперта
                </div>
            </div>
            <div class="reward-item">
                <i class="fas fa-medal silver"></i>
                <div>
                    <strong>2 место:</strong> 50 ♫
                </div>
            </div>
            <div class="reward-item">
                <i class="fas fa-medal bronze"></i>
                <div>
                    <strong>3 место:</strong> 25 ♫
                </div>
            </div>
            <div class="reward-item">
                <i class="fas fa-vote-yea"></i>
                <div>
                    <strong>За каждый голос:</strong> +5 ♫
                </div>
            </div>
        </div>
        <button class="btn btn-primary btn-large" onclick="startBattleSubmission('${battleId}')">
            <i class="fas fa-plus-circle"></i> Предложить свой трек
        </button>
    `;
    
    modal.style.display = 'flex';
}

function closeBattleModal() {
    document.getElementById('battleModal').style.display = 'none';
}

function startBattleSubmission(battleId) {
    const genre = getCurrentGenre();
    const genreName = genrePages[genre]?.title || 'жанра';
    const userId = getUserId();
    const trackName = prompt(`Введите название трека в жанре ${genreName}, который вы хотите предложить:`);
    
    if (trackName) {
        showNotification(`Трек "${trackName}" добавлен в батл! Теперь приглашайте друзей голосовать.`);
        closeBattleModal();
        
        // Награда за добавление трека
        MusicCurrency.addCoins(15, 'Добавление трека в батл');
        
        // Обновляем кнопку
        const joinBtn = document.querySelector(`[onclick*="${battleId}"]`);
        if (joinBtn) {
            joinBtn.innerHTML = '<i class="fas fa-check"></i> Вы участвуете';
            joinBtn.classList.add('joined');
            joinBtn.disabled = true;
        }
    }
}

// ===== МАГАЗИН =====
function showShop() {
    const shopSection = document.getElementById('shopSection');
    const battlesSection = document.querySelector('.battles-section');
    const discussionSection = document.querySelector('.discussion-section');
    
    if (shopSection) shopSection.style.display = 'block';
    if (battlesSection) battlesSection.style.display = 'none';
    if (discussionSection) discussionSection.style.display = 'none';
    
    // Прокручиваем к магазину
    if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function loadShopItems() {
    const shopContainer = document.getElementById('shopItems');
    
    if (!shopContainer) return;
    
    const items = MusicShop.items;
    const balance = MusicCurrency.getUserBalance();
    
    shopContainer.innerHTML = items.map(item => `
        <div class="shop-item">
            <div class="item-icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <h3 class="item-name">${item.name}</h3>
            <p class="item-description">${item.description}</p>
            <div class="item-price">${item.price} ♫</div>
            <button class="btn ${balance >= item.price ? 'btn-primary' : 'btn-disabled'}" 
                    onclick="buyItem('${item.id}')" 
                    ${balance < item.price ? 'disabled' : ''}>
                <i class="fas fa-shopping-cart"></i> ${balance >= item.price ? 'Купить' : 'Недостаточно'}
            </button>
        </div>
    `).join('');
}

function buyItem(itemId) {
    const userId = getUserId();
    const success = MusicShop.buyItem(itemId, userId);
    
    if (success) {
        showNotification('Покупка успешна! Предмет добавлен в ваш инвентарь.');
        updateCurrencyDisplay();
        loadShopItems(); // Обновляем кнопки покупки
    } else {
        alert('Недостаточно мелодикоинов для покупки!');
    }
}

// ===== ДОСТИЖЕНИЯ =====
function showAchievements() {
    const achievements = MusicAchievements.loadAchievements();
    const genre = getCurrentGenre();
    const genreAchievements = achievements.filter(a => a.includes(genre));
    const genreName = genrePages[genre]?.title || 'жанра';
    
    let message = `🎖️ Ваши достижения в жанре ${genreName}:\n\n`;
    
    if (genreAchievements.length > 0) {
        genreAchievements.forEach((achievement, index) => {
            const type = achievement.split('_')[0];
            const name = MusicAchievements.getAchievementName(type);
            message += `${index + 1}. 🏆 ${name}\n`;
        });
    } else {
        message += 'Пока нет достижений в этом жанре.\n';
    }
    
    message += `\nВсего достижений: ${achievements.length}`;
    message += '\n\n🎯 Как получить достижения:\n';
    message += '• Участвуйте в обсуждениях (+3 ♫ за сообщение)\n';
    message += '• Участвуйте в батлах (+10 ♫ за участие)\n';
    message += '• Побеждайте в батлах (+100 ♫ за победу)\n';
    message += '• Собирайте лайки (+1 ♫ за лайк)\n';
    
    alert(message);
}

function loadUserAchievements() {
    // Можно добавить отображение достижений на странице
}

// ===== ВАЛЮТА =====
function updateCurrencyDisplay() {
    const balance = MusicCurrency.getUserBalance();
    const balanceElements = document.querySelectorAll('.currency-balance');
    
    balanceElements.forEach(el => {
        el.textContent = `${balance} ♫`;
    });
}

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'currency-notification';
    notification.innerHTML = `
        <i class="fas fa-coins"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function showBattleRules() {
    const genre = getCurrentGenre();
    const genreName = genrePages[genre]?.title || 'жанра';
    
    alert(`
🎵 Правила музыкальных батлов в жанре ${genreName}:

1. УЧАСТИЕ:
   • Любой пользователь может создать батл
   • Добавляйте свои треки для голосования
   • Приглашайте друзей поддержать вас

2. ГОЛОСОВАНИЕ:
   • Голосовать могут все зарегистрированные пользователи
   • 1 голос = 5 ♫ для голосующего
   • Можно голосовать за несколько участников

3. НАГРАДЫ:
   • Участие: +10 ♫
   • За каждый голос: +5 ♫
   • 1 место: 100 ♫ + достижение "Победитель батла"
   • 2 место: 50 ♫
   • 3 место: 25 ♫

4. ПРОДОЛЖИТЕЛЬНОСТЬ:
   • Батл длится 24 часа
   • Результаты объявляются автоматически
   • Награды начисляются сразу

🎯 Стратегия:
   Собирайте голоса, делясь своими треками в социальных сетях
   и приглашая друзей на MelodyMap!

💡 Совет:
   Чем интереснее описание трека и чем больше вы взаимодействуете
   с сообществом, тем выше шансы на победу!
    `);
}

// Возврат к обсуждениям
function showDiscussion() {
    const shopSection = document.getElementById('shopSection');
    const battlesSection = document.querySelector('.battles-section');
    const discussionSection = document.querySelector('.discussion-section');
    
    if (shopSection) shopSection.style.display = 'none';
    if (battlesSection) battlesSection.style.display = 'block';
    if (discussionSection) discussionSection.style.display = 'block';
    
    // Прокручиваем к обсуждениям
    if (discussionSection) {
        discussionSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Обработка нажатия Enter в чате
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    // Закрытие модального окна при клике вне его
    window.onclick = function(event) {
        const modal = document.getElementById('battleModal');
        if (event.target === modal) {
            closeBattleModal();
        }
    }
    
    // Кнопка возврата к обсуждениям
    const backToDiscussion = document.getElementById('backToDiscussion');
    if (backToDiscussion) {
        backToDiscussion.addEventListener('click', showDiscussion);
    }
});