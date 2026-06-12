function createHearts() {
    const container = document.getElementById('hearts-container');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerText = ['💖', '🌸', '✨', '💕'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 7000);
    }, 400);
}
createHearts();

function checkDate() {
    const inputDate = document.getElementById('birthdate').value;
    const errorMsg = document.getElementById('error-msg');
    
    if (!inputDate) {
        errorMsg.innerText = "Алдымен күнді таңдаңыз! 🗓️";
        errorMsg.style.display = 'block';
        return;
    }

    const dateObj = new Date(inputDate);
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth() + 1; 
    const day = dateObj.getDate();

    if (year === 2008 && month === 2 && day === 16) {
        errorMsg.style.display = 'none';
        
        const music = document.getElementById('bg-music');
        music.play().catch(e => console.log("Music error"));

        document.getElementById('page1').classList.add('hidden');
        document.getElementById('page2').classList.remove('hidden');
    } else {
        const randomPhrases = [
            "Ей, бұл сенің туған күнің емес қой! 🕵️‍♂️",
            "Басқа біреудің сыйлығын ұрламақшымысың? 😂"
        ];
        errorMsg.innerText = randomPhrases[Math.floor(Math.random() * randomPhrases.length)];
        errorMsg.style.display = 'block';
    }
}

function goToCakePage() {
    document.getElementById('page2').classList.add('hidden');
    document.getElementById('page3').classList.remove('hidden');
    initMicrophone();
}

function initMicrophone() {
    const statusText = document.getElementById('mic-status');
    
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
        .then(function(stream) {
            statusText.innerText = "🎤 Микрофон қосылды. Қатты үрлеңіз!";
            
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(stream);
            const javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

            analyser.smoothingTimeConstant = 0.8;
            analyser.fftSize = 1024;

            microphone.connect(analyser);
            analyser.connect(javascriptNode);
            javascriptNode.connect(audioContext.destination);

            javascriptNode.onaudioprocess = function() {
                const array = new Uint8Array(analyser.frequencyBinCount);
                analyser.getByteFrequencyData(array);
                let values = 0;

                for (let i = 0; i < array.length; i++) { values += array[i]; }
                const average = values / array.length;
                
                if (average > 45) {
                    javascriptNode.onaudioprocess = null;
                    stream.getTracks().forEach(track => track.stop());
                    triggerCakeSurprise();
                }
            };
        })
        .catch(function() {
            statusText.innerText = "❌ Микрофон өшірулі. (Тортты басыңыз)";
            document.getElementById('main-cake').style.cursor = 'pointer';
            document.getElementById('main-cake').onclick = triggerCakeSurprise;
        });
    } else {
        statusText.innerText = "Браузер микрофонды қолдамайды. (Тортты басыңыз)";
        document.getElementById('main-cake').style.cursor = 'pointer';
        document.getElementById('main-cake').onclick = triggerCakeSurprise;
    }
}

// 🎬 КИНО СЕКІЛДІ ЖАҢА КАДРЛАР ЖҮЙЕСІ
function triggerCakeSurprise() {
    document.getElementById('mic-status').innerText = "🎉 ҮРЛЕНДІ!";
    document.getElementById('main-cake').onclick = null; // Қайта басылудан қорғау
    
    // 1. Шамдар өшіп, түтін шығады
    document.querySelectorAll('.flame').forEach(f => f.style.display = 'none');
    document.querySelectorAll('.smoke').forEach(s => {
        s.style.opacity = '1';
        s.style.animation = 'smokeRise 1.2s ease-out forwards';
    });

    const cakeVisual = document.querySelector('.cake-pic-style');
    const candleGroup = document.getElementById('candles-pack');

    // 2. Арада 1 секунд өткенде Шамдар жоғары ұшып жоғалады
    setTimeout(() => {
        candleGroup.classList.add('candles-fly-away');

        // 3. КАДР 1: Торт үстінен көрініп, жақындай түседі (1.2 секунд тұрады)
        setTimeout(() => {
            cakeVisual.classList.add('cake-view-top');

            // 4. КАДР 2: Торт экранға қарай үлкейіп зымырайды (бірақ әлі жабыспайды, 0.8 секунд ұшады)
            setTimeout(() => {
                cakeVisual.classList.remove('cake-view-top');
                cakeVisual.classList.add('cake-flying-close');

                // 5. КАДР 3: Торт экранға бырт етіп соғылып, жоғалады және кремді финал ашылады
                setTimeout(() => {
                    cakeVisual.classList.add('cake-splat-final');
                    
                    const creamScreen = document.getElementById('cream-screen');
                    creamScreen.style.opacity = '1';
                    creamScreen.style.pointerEvents = 'all';

                    // 📸 Соңғы крем бетіне фото мен мәтінді динамикалық түрде қосу
                    // Сурет сілтемесін өзгерту үшін төмендегі src-ді өзгертсеңіз болады
                    creamScreen.innerHTML = `
                        <div class="splat splat-center"></div>
                        <div class="splat splat-1"></div>
                        <div class="splat splat-2"></div>
                        <div class="splat splat-3"></div>
                        <div class="final-text">Туған күніңмен құттықтаймын! 🎉🎂</div>
                        <div class="final-photo-card">
                            <img src="https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&auto=format&fit=crop" alt="Финалдық фото">
                            <div class="final-photo-text">Әрқашан күліп жүр! ✨</div>
                        </div>
                    `;

                }, 800); // Ұшу уақыты

            }, 1200); // Үстінен көріну уақыты

        }, 500);

    }, 1000);
}