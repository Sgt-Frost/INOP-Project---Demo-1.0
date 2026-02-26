// state.js — sin import/export (script global)

const State = {
    data: {
        unlockedChapters: ['chapter-1'],
        completedChapters: [],
        currentChapterId: null,
        stats: { courage: 0, wisdom: 0, diplomacy: 0 },
        settings: { volumeBgm: 0.5, volumeSfx: 0.7 }
    },

    init() {
        const saved = localStorage.getItem('nicaraguaComicState');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                this.data = { ...this.data, ...parsed };
                this.data.stats = { ...{ courage: 0, wisdom: 0, diplomacy: 0 }, ...parsed.stats };
            } catch (e) { console.warn("Save data error:", e); }
        }
        console.log("State listo:", this.data);
    },

    save() { localStorage.setItem('nicaraguaComicState', JSON.stringify(this.data)); },

    isChapterUnlocked(id) { return this.data.unlockedChapters.includes(id); },

    unlockChapter(id) {
        if (!this.data.unlockedChapters.includes(id)) {
            this.data.unlockedChapters.push(id);
            this.save(); return true;
        } return false;
    },

    completeChapter(id) {
        if (!this.data.completedChapters.includes(id)) {
            this.data.completedChapters.push(id);
            this.save();
        }
    },

    updateStats(effects) {
        if (!effects) return;
        for (const [k, v] of Object.entries(effects)) {
            if (this.data.stats[k] !== undefined) this.data.stats[k] += v;
        }
        this.save();
    },

    getSetting(key) { return this.data.settings[key]; },

    getLatestUnlockedChapter() {
        const arr = this.data.unlockedChapters;
        return arr.length ? arr[arr.length - 1] : 'chapter-1';
    },

    resetProgress() { localStorage.removeItem('nicaraguaComicState'); location.reload(); }
};
