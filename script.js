
// Đăng nhập
function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "123456") {
        window.location.href = "quiz.html";
    } else {
        document.getElementById("error").innerText =
            "Sai tài khoản hoặc mật khẩu!";
    }
}

// Đăng xuất
function logout() {
    window.location.href = "login.html";
}

// Câu hỏi
const questions = [
    {
        q: "HTML là gì?",
        a: ["Ngôn ngữ đánh dấu", "Ngôn ngữ lập trình", "Phần mềm", "Trình duyệt"],
        correct: 0
    },
    {
        q: "CSS dùng để làm gì?",
        a: ["Lập trình", "Trang trí website", "Lưu dữ liệu", "Tạo máy chủ"],
        correct: 1
    },
    {
        q: "JavaScript giúp website?",
        a: ["Tương tác", "In tài liệu", "Lưu ảnh", "Tạo mạng"],
        correct: 0
    },
    {
        q: "Ai đã tạo ra bài hát 'Billie Jean'?",
        a: ["Barack Obama", "Skibidi Toilet", "John", "Michael Jackson"],
        correct: 3
    },
    {
        q: "Ai là người lên mặt trăng đầu tiên?",
        a: ["Yuri Gagarin", "Chú Cuội", "Neil Armstrong", "Levy Rozman"],
        correct: 2
    },
];

let current = 0;
let answers = [];

// Chuyển trang trong quiz
function showPage(page) {
    ["intro", "quiz", "result"].forEach(id =>
        document.getElementById(id).classList.add("hidden")
    );

    document.getElementById(page).classList.remove("hidden");
}

// Bắt đầu
function startQuiz() {
    current = 0;
    answers = [];
    showPage("quiz");
    showQuestion();
}

// Hiển thị câu hỏi
function showQuestion() {
    let q = questions[current];

    document.getElementById("question").innerText = q.q;

    document.getElementById("answers").innerHTML =
        q.a.map((a, i) => `
            <label class="answer">
                <input type="radio" name="answer" value="${i}"
                ${answers[current] === i ? "checked" : ""}>
                ${a}
            </label>
        `).join("");
}

// Câu tiếp theo
function nextQuestion() {
    let selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        alert("Hãy chọn đáp án!");
        return;
    }

    answers[current] = Number(selected.value);

    if (current < questions.length - 1) {
        current++;
        showQuestion();
    } else {
        showResult();
    }
}

// Tính điểm
function showResult() {
    let correct = questions.filter(
        (q, i) => q.correct === answers[i]
    ).length;

    let wrong = questions.length - correct;
    let score = (correct / questions.length * 10);

    showPage("result");
     document.getElementById("score").innerText =
        score.toFixed(1) + "/10 điểm";

    document.getElementById("correct").innerText =
        "Số câu đúng: " + correct;

    document.getElementById("wrong").innerText =
        "Số câu sai: " + wrong;

    let comment = "";

if (score == 10) {
    comment = "Brilliant!!";
} else if (score == 0) {
    comment = "Blunder??";
} else if (score >= 8) {
    comment = "Tuyệt!";
} else if (score >= 5) {
    comment = "Khá tốt ";
} else if (score >= 3) {
    comment = "Sai nhiều?";
} else {
    comment = "Hãy ôn tập thêm nhé!";
}

document.getElementById("comment").innerText = comment;

if (correct === questions.length) {
    document.getElementById("perfect").classList.remove("hidden");
    let sound = document.getElementById("perfect2");
    sound.currentTime = 0;
    sound.play();
} else {
    document.getElementById("perfect").classList.add("hidden");
}
if (correct == 0) {
    document.getElementById("imperfect").classList.remove("hidden");
    let sound2 = document.getElementById("imperfect2");
    sound2.currentTime = 0;
    sound2.play();
} else {
    document.getElementById("imperfect").classList.add("hidden");
}
}

// Làm lại
function restart() {
    showPage("intro");
}

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", function() {
        let sound = document.getElementById("snap");

        sound.currentTime = 0;
        sound.play();
    });
});
function music() {
    let music = document.getElementById("lobby");
    let button = document.getElementById("song");

    if (music.paused) {
        music.play();
        button.innerText = "Tắt nhạc";
    } else {
        music.pause();
        button.innerText = "Bật nhạc";
    }
}