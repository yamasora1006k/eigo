// ページとチャンクのマッピング（各ページに含まれるチャンクを定義）
const pages = [
    {
        page: 1,
        image: 'assets/1.png',
        chunks: [
            { en: "I guess", ja: "私は〜だと思う" },
            { en: "I'm unbalanced.", ja: "自分はアンバランスだ。" }
        ]
    },
    {
        page: 2,
        image: 'assets/2.png',
        chunks: [
            { en: "I get bored", ja: "私は飽きてしまう" },
            { en: "very easily.", ja: "とても簡単に。" },
            { en: "I'm interested in", ja: "私は興味がある" },
            { en: "many things—", ja: "多くのことに―" },
            { en: "technology, design, business, learning, and creating.", ja: "テクノロジー、デザイン、ビジネス、学ぶこと、創ることに。" }
        ]
    },
    {
        page: 3,
        image: 'assets/3.png',
        chunks: [
            { en: "Some people think", ja: "ある人たちは考える" },
            { en: "this is a problem.", ja: "これは問題だと。" },
            { en: "They say,", ja: "彼らは言う、" },
            { en: '"You should focus on', ja: "「あなたは集中すべきだ" },
            { en: 'just one thing."', ja: "たった一つのことに。」" },
            { en: "But once I decide", ja: "しかし一度決めると" },
            { en: "to do something,", ja: "何かをやろうと" },
            { en: "stopping halfway", ja: "途中でやめることは" },
            { en: "feels wrong", ja: "間違っているように感じる" },
            { en: "to me.", ja: "私には。" }
        ]
    },
    {
        page: 4,
        image: 'assets/4.png',
        chunks: [
            { en: "For a long time,", ja: "長い間" },
            { en: "I thought", ja: "私は思っていた" },
            { en: "this was a weakness.", ja: "これは弱点だと。" },
            { en: "I am curious,", ja: "私は好奇心旺盛だが" },
            { en: "but I am also moody.", ja: "気分屋でもある。" },
            { en: "Sometimes I feel lazy.", ja: "時々怠けたくなる。" },
            { en: "Sometimes my motivation", ja: "時々やる気が" },
            { en: "suddenly disappears.", ja: "突然消えてしまう。" },
            { en: "I thought", ja: "私は思っていた" },
            { en: "I wasn't serious enough.", ja: "自分は本気さが足りないと。" }
        ]
    },
    {
        page: 5,
        image: 'assets/5.png',
        chunks: [
            { en: "Then one day,", ja: "そんなある日" },
            { en: "Hirose Tomoko", ja: "広瀬智子さんが" },
            { en: "said to me,", ja: "私に言った" },
            { en: '"Sora,', ja: "「ソラ、" },
            { en: 'you\'re kind of unbalanced."', ja: "あなたはちょっとアンバランスね。」" }
        ]
    },
    {
        page: 6,
        image: 'assets/6.png',
        chunks: [
            { en: "That comment", ja: "その一言が" },
            { en: "made me look back", ja: "私に振り返らせた" },
            { en: "at my life.", ja: "自分の人生を。" },
            { en: "I asked myself", ja: "私は自分に問いかけた" },
            { en: "some questions.", ja: "いくつかの質問を。" },
            { en: "What have I learned", ja: "私は何を学んできたのか？" },
            { en: "so far?", ja: "これまでに？" },
            { en: "How long", ja: "どれくらい" },
            { en: "did it take?", ja: "時間がかかったのか？" },
            { en: "What kind of learning", ja: "どんな学び方が" },
            { en: "actually works for me?", ja: "実際に私に合うのか？" }
        ]
    },
    {
        page: 7,
        image: 'assets/7.png',
        chunks: [
            { en: "For example,", ja: "例えば" },
            { en: "after entering this school,", ja: "この学校に入ってから" },
            { en: "I learned Blender", ja: "私はBlenderを学んだ" },
            { en: "in about one month.", ja: "約1か月で。" },
            { en: "I didn't study", ja: "私は勉強しなかった" },
            { en: "a little every day.", ja: "毎日少しずつは。" },
            { en: "I focused deeply", ja: "私は深く集中し" },
            { en: "for a short time", ja: "短い時間で" },
            { en: "and learned", ja: "学んだ" },
            { en: "by making things.", ja: "作りながら。" }
        ]
    },
    {
        page: 8,
        image: 'assets/8.png',
        chunks: [
            { en: "I also learned HTML", ja: "私はHTMLも学んだ" },
            { en: "by working on it", ja: "それに取り組むことで" },
            { en: "for 27 hours straight.", ja: "27時間ぶっ通しで。" },
            { en: "When I noticed the time,", ja: "時間に気づいたとき" },
            { en: "it was already morning.", ja: "もう朝だった。" },
            { en: "But by then,", ja: "でもその頃には" },
            { en: "I could write", ja: "私は書けるようになっていた" },
            { en: "the basic structure", ja: "基本構造を" },
            { en: "by myself.", ja: "自分一人で。" }
        ]
    },
    {
        page: 9,
        image: 'assets/9.png',
        chunks: [
            { en: "Then I noticed", ja: "そして私は気づいた" },
            { en: "a clear pattern.", ja: "明確なパターンに。" },
            { en: "When I try", ja: "私がやろうとすると" },
            { en: "to do one thing", ja: "一つのことを" },
            { en: "for a long time,", ja: "長い時間" },
            { en: "I get bored", ja: "私は飽きて" },
            { en: "and stop.", ja: "やめてしまう。" },
            { en: "But when I focus deeply", ja: "でも深く集中すると" },
            { en: "for a short time,", ja: "短い時間で" },
            { en: "I learn very fast.", ja: "とても速く学べる。" }
        ]
    },
    {
        page: 10,
        image: 'assets/10.png',
        chunks: [
            { en: "Before I get bored,", ja: "飽きる前に" },
            { en: "I add", ja: "私は加える" },
            { en: "a new task", ja: "新しい課題や" },
            { en: "or challenge.", ja: "チャレンジを。" },
            { en: "This gives me", ja: "これは私に" },
            { en: "confidence.", ja: "自信を与える。" },
            { en: "I start thinking,", ja: "私は考え始める" },
            { en: '"I can do this,"', ja: "「これはできる」" },
            { en: "and then,", ja: "そして" },
            { en: '"I can do the next thing too."', ja: "「次もできる」。" }
        ]
    },
    {
        page: 11,
        image: 'assets/11.png',
        chunks: [
            { en: "I realized.", ja: "私は気づいた。" },
            { en: "I don't have to choose", ja: "私は選ばなくていい" },
            { en: "between speed and depth.", ja: "スピードと深さのどちらかを。" },
            { en: "I can have both.", ja: "両方持てる。" }
        ]
    },
    {
        page: 12,
        image: 'assets/12.png',
        chunks: [
            { en: "My curiosity", ja: "私の好奇心は" },
            { en: "is not my enemy.", ja: "敵ではない。" },
            { en: "It is my engine.", ja: "原動力だ。" },
            { en: "Being unbalanced", ja: "アンバランスであることは" },
            { en: "helps me connect", ja: "私が結びつけるのを助ける" },
            { en: "different skills and ideas.", ja: "異なるスキルや考えを。" }
        ]
    },
    {
        page: 13,
        image: 'assets/13.png',
        chunks: [
            { en: "You don't have to learn", ja: "あなたは学ぶ必要はない" },
            { en: "the same way", ja: "同じやり方で" },
            { en: "as everyone else.", ja: "みんなと。" },
            { en: "You don't have to be", ja: "あなたはなる必要はない" },
            { en: "perfectly balanced", ja: "完璧にバランスが取れて" },
            { en: "to be serious.", ja: "真剣であるために。" }
        ]
    },
    {
        page: 14,
        image: 'assets/14.png',
        chunks: [
            { en: "When you understand yourself,", ja: "自分を理解したとき" },
            { en: "you can design", ja: "あなたは設計できる" },
            { en: "your own way", ja: "自分自身のやり方を" },
            { en: "of growing.", ja: "成長の。" }
        ]
    },
    {
        page: 15,
        image: 'assets/15.png',
        chunks: [
            { en: "I guess", ja: "私は思う" },
            { en: "I'm unbalanced.", ja: "自分はアンバランスだと。" },
            { en: "And now,", ja: "そして今" },
            { en: "I believe", ja: "私は信じている" },
            { en: "that this is my strength.", ja: "これが私の強さだと。" }
        ]
    }
];

// フラットなチャンク配列を作成（後方互換性のため）
const allChunks = pages.flatMap((page, pageIndex) =>
    page.chunks.map((chunk, chunkIndex) => ({
        ...chunk,
        pageIndex,
        page: page.page,
        image: page.image,
        chunkIndexInPage: chunkIndex,
        isLastInPage: chunkIndex === page.chunks.length - 1,
        isFirstInPage: chunkIndex === 0
    }))
);

// State
let currentIndex = 0;
let autoPlay = false;

// DOM Elements
const chunkEnglish = document.getElementById('chunkEnglish');
const chunkJapanese = document.getElementById('chunkJapanese');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const chunkMode = document.getElementById('chunkMode');
const fullMode = document.getElementById('fullMode');
const fullTextContainer = document.getElementById('fullTextContainer');
const chunkCard = document.getElementById('chunkCard');
const speakBtn = document.getElementById('speakBtn');
const pageImage = document.getElementById('pageImage');
const pageIndicator = document.getElementById('pageIndicator');
const autoPlayBtn = document.getElementById('autoPlayBtn');
const speedSelect = document.getElementById('speedSelect');

// Speech synthesis
let speechSynthesis = window.speechSynthesis;
let isSpeaking = false;

// Speak the current chunk
function speakCurrentChunk(autoAdvance = false) {
    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const chunk = allChunks[currentIndex];
    const utterance = new SpeechSynthesisUtterance(chunk.en);

    // Set English voice
    utterance.lang = 'en-US';
    // Get speed from select or default to 1.0
    const speed = speedSelect ? parseFloat(speedSelect.value) : 1.0;
    utterance.rate = speed;
    utterance.pitch = 1;

    // Try to find an English voice
    const voices = speechSynthesis.getVoices();
    const englishVoice = voices.find(voice =>
        voice.lang.startsWith('en') && voice.name.includes('English')
    ) || voices.find(voice => voice.lang.startsWith('en'));

    if (englishVoice) {
        utterance.voice = englishVoice;
    }

    // Events
    utterance.onstart = () => {
        isSpeaking = true;
        speakBtn.classList.add('speaking');
        speakBtn.querySelector('.speak-text').textContent = '再生中...';
    };

    utterance.onend = () => {
        isSpeaking = false;
        speakBtn.classList.remove('speaking');
        speakBtn.querySelector('.speak-text').textContent = '読み上げる';

        // Auto advance if enabled or called with autoAdvance
        if (autoAdvance || autoPlay) {
            setTimeout(() => {
                if (currentIndex < allChunks.length - 1) {
                    goNext();
                    if (autoPlay) {
                        speakCurrentChunk(true);
                    }
                } else if (autoPlay) {
                    // Loop back to start
                    currentIndex = 0;
                    updateDisplay();
                    speakCurrentChunk(true);
                } else {
                    // End of all chunks (manual mode)
                    stopAutoPlay();
                }
            }, 300); // Small delay before next chunk
        }
    };

    utterance.onerror = () => {
        isSpeaking = false;
        speakBtn.classList.remove('speaking');
        speakBtn.querySelector('.speak-text').textContent = '読み上げる';
        if (autoPlay) {
            stopAutoPlay();
        }
    };

    speechSynthesis.speak(utterance);
}

// Stop speaking
function stopSpeaking() {
    speechSynthesis.cancel();
    isSpeaking = false;
    speakBtn.classList.remove('speaking');
    speakBtn.querySelector('.speak-text').textContent = '読み上げる';
}

// Auto play controls
function startAutoPlay() {
    autoPlay = true;
    autoPlayBtn.classList.add('active');
    autoPlayBtn.innerHTML = `
        <svg class="auto-icon" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16"/>
            <rect x="14" y="4" width="4" height="16"/>
        </svg>
        <span>停止</span>
    `;
    speakCurrentChunk(true);
}

function stopAutoPlay() {
    autoPlay = false;
    stopSpeaking();
    autoPlayBtn.classList.remove('active');
    autoPlayBtn.innerHTML = `
        <svg class="auto-icon" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5,3 19,12 5,21"/>
        </svg>
        <span>自動再生</span>
    `;
}

// Initialize
function init() {
    updateDisplay();
    renderFullText();
    setupEventListeners();

    // Load voices
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => { };
    }
}

// Update the chunk display
function updateDisplay() {
    const chunk = allChunks[currentIndex];

    // Animate out
    chunkEnglish.style.animation = 'none';
    chunkJapanese.style.animation = 'none';

    // Force reflow
    void chunkEnglish.offsetWidth;

    // Update content
    chunkEnglish.textContent = chunk.en;
    chunkJapanese.textContent = chunk.ja;

    // Update page image
    if (pageImage) {
        pageImage.src = chunk.image;
        pageImage.alt = `Page ${chunk.page}`;
    }

    // Update page indicator
    if (pageIndicator) {
        const chunkInPage = chunk.chunkIndexInPage + 1;
        const totalInPage = pages[chunk.pageIndex].chunks.length;
        pageIndicator.textContent = `P${chunk.page} - チャンク ${chunkInPage}/${totalInPage}`;
    }

    // Animate in
    chunkEnglish.style.animation = 'fadeInUp 0.4s ease';
    chunkJapanese.style.animation = 'fadeInUp 0.4s ease 0.1s both';

    // Update progress
    const progress = ((currentIndex + 1) / allChunks.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${currentIndex + 1} / ${allChunks.length}`;

    // Update buttons
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === allChunks.length - 1;

    // Update full text highlight
    updateFullTextHighlight();
}

// Render full text view
function renderFullText() {
    let html = '';
    pages.forEach((page, pageIndex) => {
        html += `<div class="full-text-page" data-page="${page.page}">
            <div class="full-text-page-header">Page ${page.page}</div>`;

        page.chunks.forEach((chunk, chunkIndex) => {
            const globalIndex = allChunks.findIndex(c =>
                c.pageIndex === pageIndex && c.chunkIndexInPage === chunkIndex
            );
            html += `
                <div class="full-text-row${globalIndex === currentIndex ? ' current' : ''}" data-index="${globalIndex}">
                    <div class="full-text-english">${chunk.en}</div>
                    <div class="full-text-japanese">${chunk.ja}</div>
                </div>
            `;
        });

        html += '</div>';
    });

    fullTextContainer.innerHTML = html;

    // Add click handlers
    fullTextContainer.querySelectorAll('.full-text-row').forEach(row => {
        row.addEventListener('click', () => {
            currentIndex = parseInt(row.dataset.index);
            updateDisplay();
            // Switch to chunk mode
            chunkMode.click();
        });
    });
}

// Update full text highlight
function updateFullTextHighlight() {
    fullTextContainer.querySelectorAll('.full-text-row').forEach((row) => {
        const index = parseInt(row.dataset.index);
        row.classList.toggle('current', index === currentIndex);
    });

    // Scroll to current if in full text mode
    if (!fullTextContainer.classList.contains('hidden')) {
        const currentRow = fullTextContainer.querySelector('.full-text-row.current');
        if (currentRow) {
            currentRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// Navigation
function goNext() {
    if (currentIndex < allChunks.length - 1) {
        currentIndex++;
        updateDisplay();
    }
}

function goPrev() {
    if (currentIndex > 0) {
        currentIndex--;
        updateDisplay();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Button clicks
    nextBtn.addEventListener('click', goNext);
    prevBtn.addEventListener('click', goPrev);

    // Speak button
    speakBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card click
        if (isSpeaking) {
            stopSpeaking();
        } else {
            speakCurrentChunk(false);
        }
    });

    // Auto play button
    if (autoPlayBtn) {
        autoPlayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (autoPlay) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });
    }

    // Speed select
    if (speedSelect) {
        speedSelect.addEventListener('change', (e) => {
            e.stopPropagation(); // Prevent card click
            // If currently speaking, restart with new speed
            if (isSpeaking) {
                speakCurrentChunk(autoPlay);
            }
        });

        speedSelect.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            goNext();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
        } else if (e.key === 's' || e.key === 'S') {
            // 'S' key to speak
            e.preventDefault();
            if (isSpeaking) {
                stopSpeaking();
            } else {
                speakCurrentChunk(false);
            }
        } else if (e.key === 'p' || e.key === 'P') {
            // 'P' key to toggle auto play
            e.preventDefault();
            if (autoPlay) {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        }
    });

    // Click on card to advance (except on buttons)
    chunkCard.addEventListener('click', (e) => {
        if (!e.target.closest('.btn') && !e.target.closest('.speak-btn') && !e.target.closest('.auto-play-btn')) {
            goNext();
        }
    });

    // Mode toggle
    chunkMode.addEventListener('click', () => {
        chunkMode.classList.add('active');
        fullMode.classList.remove('active');
        fullTextContainer.classList.add('hidden');
        document.querySelector('.reader-container').style.display = 'block';
    });

    fullMode.addEventListener('click', () => {
        fullMode.classList.add('active');
        chunkMode.classList.remove('active');
        fullTextContainer.classList.remove('hidden');
        document.querySelector('.reader-container').style.display = 'none';
        updateFullTextHighlight();
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    chunkCard.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    chunkCard.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                goNext(); // Swipe left = next
            } else {
                goPrev(); // Swipe right = prev
            }
        }
    }
}

// Start the app
init();
