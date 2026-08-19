let halaman = 0;

const pages = document.querySelectorAll(".page");


function nextPage() {

    pages[halaman].classList.remove("active");

    halaman++;

    if (halaman < pages.length) {

        pages[halaman].classList.add("active");

    }

}

let noSize = 1;
let yesSize = 1;
let noCount = 0;


function shrinkNo() {

    let noBtn = document.getElementById("noBtn");
    let yesBtn = document.getElementById("yesBtn");


    let texts = [
        "yakin?",
        "yakin banget?",
        "harus iya,wle",
        "ih masih dipencet",
        "hehe",
        ""
    ];


    noCount++;


    if (noCount <= texts.length) {

        noBtn.innerHTML = texts[noCount - 1];

    }


    noSize -= 0.15;
    yesSize += 0.15;


    noBtn.style.transform = `scale(${noSize})`;
    yesBtn.style.transform = `scale(${yesSize})`;


    if (noSize <= 0.1) {

        noBtn.style.display = "none";

    }

}

let score = 0;
let currentQuestion = 0;


let questions = [

    {
        question: "bulan berapa kita akrab dan pertama kali call an?",
        answers: [
            "april",
            "mei",
            "juni",
            "juli",
            "semua bener"
        ],
        correct: 4
    },


    {
        question: "apa makanan favorit gw?",
        answers: [
            "seblak",
            "mie",
            "ayam pedas",
            "dimsum",
            "semua bener"
        ],
        correct: 4
    },


    {
        question: "kalo lagi sedih,biasanya gw ngapain?",
        answers: [
            "makan",
            "tidur",
            "minta call",
            "nyari ribut",
            "semua bener"
        ],
        correct: 4,
        special: "sebenernya ga ada,wle"
    },


    {
        question: "siapa yang sering ngalah?",
        answers: [
            "gw",
            "lo",
            "ga ada",
            "dua\"nya",
            "semua bener"
        ],
        correct: 3
    },


    {
        question: "apa warna yang dulu gw bilang kalo gw suka tapi ga terlalu?",
        answers: [
            "coklat",
            "abu abu",
            "merah",
            "biru",
            "semua bener"
        ],
        correct: 3
    },

    {
        question: "apa yang paling sering gw bilang ke lo?",
        answers: [
            "love you more",
            "love you more 🤍",
            "kangen",
            "gw sayang lo",
            "semua bener"
        ],
        correct: 4,
        special: "gw kan sering ngetik semuanya,wle"
    },


    {
        question: "gw paling sering ngajak ke mana kalo misalnya kita ketemu?",
        answers: [
            "cafe",
            "mall",
            "pantai",
            "pegunungan",
            "semua bener"
        ],
        correct: 4
    },


    {
        question: "siapa yang paling keras kepala?",
        answers: [
            "lo",
            "gw",
            "dua duanya",
            "ga ada",
            "semua bener"
        ],
        correct: 0
    },


    {
        question: "biasanya gw lebih sering nulis love you more pake love putih atau love you more biasa?",
        answers: [
            "love you more biasa",
            "love you more 🤍",
            "jarang ngetik/ngomong love you more",
            "semua bener"
        ],
        correct: 1
    },


    {
        question: "biasanya kalo kangen gw ngapain?",
        answers: [
            "gangguin",
            "berisik",
            "minta call",
            "diem aja",
            "semua bener"
        ],
        correct: 4,
        special: "wle"
    },

    {
        question: "apa kebiasaan lo yang ngebuat gw ketawa?",
        essay: true,
        keywords: [
            "semua",
            "semuanya",
            "apa aja",
            "tingkah",
            "kebiasaan"
        ]
    },


    {
        question: "kalo lo lagi sedih biasanya gw ngapain?",
        essay: true,
        keywords: [
            "random",
            "tergantung",
            "sesuai",
            "nemenin",
            "bantu"
        ]
    },


    {
        question: "apa moment favorite gw waktu sama lo?",
        essay: true,
        keywords: [
            "call",
            "telpon",
            "vc",
            "cerita",
            "ngobrol"
        ]
    },


    {
        question: "kalo di suruh milih tidur seharian,main di luar atw main game,gw bakal milih yang mana?",
        essay: true,
        keywords: [
            "tidur",
            "game",
            "main",
            "semua"
        ]
    },


    {
        question: "menurut lo,gw sayang lo lebih dari lo atw engga?",
        essay: true,
        keywords: [
            "iya"
        ],
        onlyYes: true
    }

];

function startQuiz() {

    pages[halaman].classList.remove("active");

    halaman++;

    pages[halaman].classList.add("active");

    showQuestion();

}



function showQuestion() {

    let q = questions[currentQuestion];


    document.getElementById("questionNumber").innerHTML =
        `soal ${currentQuestion + 1} dari ${questions.length}`;


    document.getElementById("questionText").innerHTML =
        q.question;


    let answerBox = document.getElementById("answerBox");

    answerBox.innerHTML = "";


    if (q.essay) {

        answerBox.innerHTML = `
            <input id="essayAnswer" 
            type="text" 
            placeholder="jawab di sini">
        `;


    } else {


        q.answers.forEach((answer, index) => {

            let button = document.createElement("button");

            button.innerHTML = answer;


            button.onclick = function () {

                checkAnswer(index);

            };


            answerBox.appendChild(button);

        });

    }

}

function checkAnswer(answer) {

    let q = questions[currentQuestion];


    if (answer === q.correct) {

        score += 100 / questions.length;

    }


    if (q.special) {

        setTimeout(() => {

            alert(q.special);

        }, 200);

    }


    currentQuestion++;


    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}



function nextQuestion() {

    let q = questions[currentQuestion];


    if (q.essay) {

        let input = document.getElementById("essayAnswer");

        let answer = input.value.toLowerCase();


        let benar = false;


        q.keywords.forEach(word => {

            if (answer.includes(word)) {

                benar = true;

            }

        });


        if (q.onlyYes) {

            benar = answer.includes("iya");

        }


        if (benar) {

            score += 100 / questions.length;

        }


        currentQuestion++;


        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            showResult();

        }

    }

}


function showResult() {

    pages[halaman].classList.remove("active");

    halaman++;

    pages[halaman].classList.add("active");


    let nilai = Math.round(score);


    let title = document.getElementById("resultTitle");

    let text = document.getElementById("resultText");


    if (nilai > 100) {

        nilai = 100;

    }


    text.innerHTML = "nilai kamu: " + nilai;


    if (nilai == 100) {

        title.innerHTML = "wihhh 🎉";

        text.innerHTML +=
            "<br><br>wih,selamat,lo hebat dehhh,seneng banget gw!!";

    }


    else if (nilai >= 80) {

        title.innerHTML = "hampir 🤍";

        text.innerHTML +=
            "<br><br>hampir,gapapa\",yang penting masih lumayan,santai\" gapapa,gwencanayo";

    }


    else if (nilai >= 60) {

        title.innerHTML = "hmm...";

        text.innerHTML +=
            "<br><br>kayaknya lo ga kenal gw..<br>sedih banget jujur,hmm,parah sih,omg hello";

    }


    else {

        title.innerHTML = "wahh 😭";

        text.innerHTML +=
            "<br><br>wahh,apaan ini,lo ga kenal gw?<br>parah banget anjir,wah parah,sedih banget gw coy,hiks";

    }

}

function secretMessage() {

    let secret = document.getElementById("secretText");


    let messages = [

        "wkwk ketipu.",
        "ga ada apa apa.",
        "atau mungkin ada...",
        "tapi rahasia 🤍"

    ];


    let random = Math.floor(
        Math.random() * messages.length
    );


    secret.innerHTML = messages[random];

}

function animatePage() {

    let activePage = document.querySelector(".page.active");


    if (activePage) {

        activePage.classList.add("show");


        setTimeout(() => {

            activePage.classList.remove("show");

        }, 1000);

    }

}