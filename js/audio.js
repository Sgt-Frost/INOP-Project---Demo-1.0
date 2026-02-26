// audio.js — sin import/export (script global)

const Audio = {
    bgmElement: null,
    sfxElement: null,

    init() {
        this.bgmElement = document.getElementById('bgm-player');
        this.sfxElement = document.getElementById('sfx-player');
        this.updateVolume();
    },

    playBGM(trackPath) {
        if (!trackPath || !this.bgmElement) return;
        if (this.bgmElement.src.includes(trackPath) && !this.bgmElement.paused) return;
        this.bgmElement.src = trackPath;
        this.bgmElement.play().catch(() => { });
    },

    stopBGM() {
        if (!this.bgmElement) return;
        this.bgmElement.pause();
        this.bgmElement.currentTime = 0;
    },

    updateVolume() {
        if (this.bgmElement) this.bgmElement.volume = (State.getSetting && State.getSetting('volumeBgm')) || 0.5;
        if (this.sfxElement) this.sfxElement.volume = (State.getSetting && State.getSetting('volumeSfx')) || 0.7;
    }
};
