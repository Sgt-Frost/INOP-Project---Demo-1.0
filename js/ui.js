// ui.js — sin import/export (script global)
// Depende de: State, CHAPTERS_INDEX, Engine (globals)

const UI = {

    init() {
        this.cacheDOM();
        this.chapters = CHAPTERS_INDEX;
        this.bindEvents();
        this.renderChapterGrid();
    },

    cacheDOM() {
        this.views = {
            loading: document.getElementById('loading-view'),
            home: document.getElementById('home-view'),
            comic: document.getElementById('comic-view')
        };
        this.comic = {
            background: document.getElementById('scene-background'),
            dialogueBox: document.getElementById('dialogue-box'),
            charName: document.getElementById('char-name'),
            dialogueText: document.getElementById('dialogue-text'),
            nextBtn: document.getElementById('btn-next-dialogue'),
            choicesOverlay: document.getElementById('choices-overlay'),
            choicesList: document.getElementById('choices-list'),
            charPortrait: document.getElementById('char-portrait-square'),
            fileInput: document.getElementById('story-file-input')
        };
    },

    bindEvents() {
        // Botón principal: Iniciar Historia (SIEMPRE Capítulo 1)
        const startBtn = document.getElementById('btn-start-story');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                Engine.loadChapter('chapter-1');
            });
        }

        // Botón de Menú (Hamburguesa)
        const menuBtn = document.getElementById('btn-menu');
        const sideMenu = document.getElementById('side-menu');
        const closeMenuBtn = document.getElementById('btn-close-menu');

        if (menuBtn && sideMenu) {
            menuBtn.addEventListener('click', () => {
                sideMenu.classList.add('active');
            });
        }

        if (closeMenuBtn && sideMenu) {
            closeMenuBtn.addEventListener('click', () => {
                sideMenu.classList.remove('active');
            });
        }

        // Botón ← Inicio
        const backBtn = document.getElementById('btn-back-home');
        if (backBtn) backBtn.addEventListener('click', () => this.showView('home-view'));

        // Subida de imagen personalizada
        if (this.comic.fileInput) {
            this.comic.fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                    this.comic.charPortrait.innerHTML = `<img src="${ev.target.result}" alt="retrato">`;
                };
                reader.readAsDataURL(file);
            });

            // Clic en retrato para subir personaje
            this.comic.charPortrait.addEventListener('click', () => {
                this._uploadTarget = 'character';
                this.comic.fileInput.click();
            });
        }
    },

    showView(viewId) {
        Object.values(this.views).forEach(el => { if (el) el.classList.add('hidden'); });
        const key = viewId.replace('-view', '');
        const target = this.views[key] || document.getElementById(viewId);
        if (target) {
            target.classList.remove('hidden');
            if (viewId === 'home-view') this.renderChapterGrid();
        }
    },

    showLoading(on) {
        const el = this.views.loading;
        if (!el) return;
        on ? el.classList.remove('hidden') : el.classList.add('hidden');
    },

    renderChapterGrid() {
        const grid = document.getElementById('chapter-grid');
        const sideMenu = document.getElementById('side-menu');
        if (!grid) return;

        console.log("Actualizando lista de capítulos en el menú...");
        grid.innerHTML = '';

        this.chapters.forEach(chapter => {
            const unlocked = State.isChapterUnlocked(chapter.id);
            const completed = State.data.completedChapters.includes(chapter.id);
            const num = chapter.id.split('-')[1];

            const item = document.createElement('div');
            item.className = `chapter-item ${unlocked ? 'unlocked' : 'locked'} ${completed ? 'completed' : ''}`;
            item.innerHTML = `
                <h4>Capítulo ${num}: ${chapter.title}</h4>
                <p>${unlocked ? (completed ? '✨ Completado' : '🔓 Disponible') : '🔒 Bloqueado'}</p>
            `;

            if (unlocked) {
                item.onclick = () => {
                    console.log("Cargando capítulo desde menú:", chapter.id);
                    if (sideMenu) sideMenu.classList.remove('active');
                    Engine.loadChapter(chapter.id);
                };
            }
            grid.appendChild(item);
        });
    },

    updateSceneBackground(imageUrl, mood) {
        const bg = this.comic.background;
        bg.className = 'full-bg';
        if (mood && mood !== 'neutral') bg.classList.add('comic-mood-' + mood);
        bg.style.backgroundImage = (imageUrl && !imageUrl.startsWith('none')) ? `url('${imageUrl}')` : 'none';
    },


    startDialogue(scene, onComplete) {
        const lines = scene.dialogue;
        let i = 0;
        const showLine = () => {
            if (i >= lines.length) { onComplete(); return; }
            const line = lines[i];
            this.comic.charName.textContent = line.speaker;
            this.comic.dialogueText.textContent = line.text;

            const bg = line.background || scene.background;
            if (bg) this.comic.background.style.backgroundImage = `url('${bg}')`;

            if (line.speaker === 'Narrador' || line.speaker === 'Sistema') {
                this.comic.charPortrait.classList.add('hidden');
            } else {
                this.comic.charPortrait.classList.remove('hidden');
                const imgSrc = line.portrait;
                this.comic.charPortrait.innerHTML = imgSrc
                    ? `<img src="${imgSrc}" alt="${line.speaker}">`
                    : `<div class="placeholder">${line.speaker.charAt(0)}</div>`;
            }

            const box = this.comic.dialogueBox;
            box.className = 'ui-panel';
            if (line.speaker.includes('Sandino')) box.classList.add('bubble-sandino');
            else if (line.speaker === 'Narrador') box.classList.add('bubble-narrator');
            else if (line.speaker === 'Sistema') box.classList.add('bubble-narrator');
            else if (line.speaker.includes('Moncada') || line.speaker.includes('Yanqui') || line.speaker.includes('Somoza'))
                box.classList.add('bubble-enemy');
            else box.classList.add('bubble-neutral');

            this.comic.nextBtn.textContent = (i === lines.length - 1) ? 'Continuar' : 'Siguiente';
            this.comic.nextBtn.onclick = (e) => { e.preventDefault(); i++; showLine(); };
        };
        showLine();
    },

    showChoices(choices, onChoice) {
        const list = this.comic.choicesList;
        list.innerHTML = '';
        this.comic.choicesOverlay.classList.remove('hidden');
        this.comic.choicesOverlay.style.display = 'flex';
        choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn'; btn.textContent = choice.text;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.comic.choicesOverlay.classList.add('hidden');
                this.comic.choicesOverlay.style.display = 'none';
                onChoice(choice);
            });
            list.appendChild(btn);
        });
    }
};
