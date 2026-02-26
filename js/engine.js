// engine.js — sin import/export (script global)

const Engine = {
    currentChapter: null,
    currentScene: null,

    loadChapter(chapterId) {
        console.log("Intentando cargar capítulo:", chapterId);
        UI.showLoading(true);
        try {
            const data = CHAPTERS_DATA[chapterId];
            if (!data) {
                console.error("Datos del capítulo no encontrados:", chapterId);
                throw new Error('Capítulo no encontrado: ' + chapterId);
            }

            console.log("Datos cargados correctamente para:", chapterId);
            this.currentChapter = data;
            State.data.currentChapterId = chapterId;
            State.save();

            if (!data.scenes || data.scenes.length === 0) {
                throw new Error('El capítulo no tiene escenas.');
            }

            this.renderScene(data.scenes[0].id);
            UI.showView('comic-view');

        } catch (err) {
            console.error("Error en Engine.loadChapter:", err);
            alert("Error cargando el capítulo: " + err.message);
            UI.showView('home-view');
        } finally {
            UI.showLoading(false);
        }
    },

    renderScene(sceneId) {
        if (sceneId === 'END_CHAPTER') { this.endChapter(); return; }

        const scene = this.currentChapter.scenes.find(s => s.id === sceneId);
        if (!scene) { console.error("Escena no encontrada:", sceneId); return; }

        this.currentScene = scene;
        UI.updateSceneBackground(scene.background, scene.mood || 'neutral');
        UI.startDialogue(scene, () => {
            UI.showChoices(scene.choices, choice => this.handleChoice(choice));
        });
    },

    handleChoice(choice) {
        if (choice.effect) State.updateStats(choice.effect);
        this.renderScene(choice.nextSceneId);
    },

    endChapter() {
        const id = this.currentChapter.id;
        console.log("Finalizando capítulo:", id);

        State.completeChapter(id);

        const nextMap = {
            'chapter-1': 'chapter-2',
            'chapter-2': 'chapter-3',
            'chapter-3': 'chapter-4',
            'chapter-4': 'chapter-5'
        };

        const nextId = nextMap[id];
        if (nextId) {
            console.log("Desbloqueando siguiente capítulo:", nextId);
            State.unlockChapter(nextId);
        } else {
            console.log("No hay más capítulos después de:", id);
        }

        UI.showView('home-view');
        this.currentChapter = null;
        this.currentScene = null;
    }
};
