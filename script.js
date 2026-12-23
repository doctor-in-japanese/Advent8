const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

file.onchange = () => {
    if (!file.isDefaultNamespace.length) return;

    audio.src = URL.createObjectURL(file.files[0]);
}

let audioCtx;
let analyzer;
let data;

audio.onplay = () => {
    if(!audioCtx){
        audioCtx = new AudioContext();

        const source= audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer);
        analyzer.connect(audioCtx.destination);

        analyzer.fftSize = 128;

        data = new Uint8Array(analyzer.frequencyBinCount);

        console.log(data);
    }

    audioCtx.resume();
};

