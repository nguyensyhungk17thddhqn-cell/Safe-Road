
// ===== CHUC NANG TRAC NGHIEM =====

const quizForm = document.getElementById("quizForm");

if (quizForm) {
    const quizQuestions = document.querySelectorAll(".quiz-question");
    const quizResult = document.getElementById("quizResult");
    const retryButton = document.getElementById("retryQuiz");
    const progressText = document.getElementById("progressText");
    const progressBar = document.getElementById("progressBar");

   const totalQuestions = quizQuestions.length;
let quizSubmitted = false;

const quizNavigation = document.getElementById("quizNavigation");
// Cac bien cua dong ho dem nguoc
const timerDisplay = document.getElementById("timerDisplay");

let timeLeft = 15 * 60;
let timerInterval = null;
let timeIsUp = false;
// Tao danh sach dieu huong cau hoi
quizQuestions.forEach((question, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "quiz-nav-btn";
    button.textContent = index + 1;

    button.addEventListener("click", function () {
        question.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    quizNavigation.appendChild(button);
});

    // CAP NHAT TIEN DO
   function updateProgress() {
    const answered = quizForm.querySelectorAll(
        'input[type="radio"]:checked'
    ).length;

    const percentage = totalQuestions > 0
        ? (answered / totalQuestions) * 100
        : 0;

    progressText.textContent =
        `Đã trả lời: ${answered}/${totalQuestions} câu`;

    progressBar.style.width = percentage + "%";

    // Cap nhat mau sac bang dieu huong
    quizQuestions.forEach((question, index) => {
        const button = quizNavigation.children[index];

        const selected = question.querySelector(
            'input[type="radio"]:checked'
        );

        button.classList.toggle("answered", !!selected);
    });
}
// Cap nhat hien thi dong ho
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    // Canh bao khi con 1 phut
    timerDisplay.classList.toggle("warning", timeLeft <= 60);
}

// Bat dau dong ho
function startTimer() {
    if (timerInterval !== null || quizSubmitted) return;

    timerInterval = setInterval(function () {
        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timeIsUp = true;

            alert("Đã hết thời gian làm bài! Hệ thống sẽ tự động nộp bài.");

            quizForm.requestSubmit();
        }
    }, 1000);
}

// Hien thi thoi gian ban dau
updateTimerDisplay();

    // THEO DOI CAU TRA LOI
 quizForm.addEventListener("change", function () {
    if (!quizSubmitted) {
        updateProgress();
        startTimer();
    }
});

    // NOP BAI VA CHAM DIEM
    quizForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (quizSubmitted) return;

        let score = 0;
        let answered = 0;

        quizQuestions.forEach(function (question) {
            const selected = question.querySelector(
                'input[type="radio"]:checked'
            );

            if (selected) {
                answered++;
            }
        });

        const unanswered = totalQuestions - answered;

        // KIEM TRA CAU CHUA TRA LOI
        if (unanswered > 0 && !timeIsUp) {
    const confirmSubmit = confirm(
        `Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài không?`
    );

    if (!confirmSubmit) return;
}

// Dung dong ho khi nop bai
if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
}

      
// CHAM DIEM VA GIAI THICH
quizQuestions.forEach(function (question) {
    const correctAnswer = question.dataset.answer;
    const explanation = question.dataset.explanation;

    const selected = question.querySelector(
        'input[type="radio"]:checked'
    );

    const explanationBox = question.querySelector(
        ".quiz-explanation"
    );

    // XOA TRANG THAI CU
    question.classList.remove("correct", "incorrect");

    const labels = question.querySelectorAll("label");

    labels.forEach(function (label) {
        label.classList.remove("answer-correct", "answer-wrong");
    });

    // TIM DAP AN DUNG VA TO MAU XANH
    const correctInput = question.querySelector(
        `input[value="${correctAnswer}"]`
    );

    if (correctInput) {
        const correctLabel = correctInput.closest("label");

        if (correctLabel) {
            correctLabel.classList.add("answer-correct");
        }
    }

    explanationBox.classList.add("show");

    if (selected && selected.value === correctAnswer) {
        // NEU TRA LOI DUNG
        score++;

        question.classList.add("correct");

        explanationBox.textContent =
            "Chính xác! " + explanation;

    } else {
        // NEU TRA LOI SAI HOAC BO TRONG
        question.classList.add("incorrect");

        if (selected) {
            const selectedLabel = selected.closest("label");

            if (selectedLabel) {
                selectedLabel.classList.add("answer-wrong");
            }
        }

        explanationBox.textContent =
            "Chưa chính xác. Đáp án đúng là " +
            correctAnswer + ". " + explanation;
    }

    // KHOA CAC LUA CHON SAU KHI NOP
    question.querySelectorAll('input[type="radio"]')
        .forEach(function (input) {
            input.disabled = true;
        });
});


        // TINH KET QUA
        const wrong = answered - score;

        const percentage = Math.round(
            (score / totalQuestions) * 100
        );

        const scoreOutOf10 = (
            score / totalQuestions * 10
        ).toFixed(1);

        let message = "";

        if (score >= 13) {
            message = "Xuất sắc! Bạn có kiến thức rất tốt về an toàn giao thông.";
        } else if (score >= 10) {
            message = "Khá tốt! Hãy tiếp tục củng cố kiến thức nhé.";
        } else if (score >= 7) {
            message = "Bạn đã có kiến thức cơ bản, nhưng cần luyện tập thêm.";
        } else {
            message = "Bạn nên ôn tập lại các kiến thức an toàn giao thông.";
        }

        
// HIEN THI BANG KET QUA

const answeredPercentage = answered > 0
    ? Math.round(score / answered * 100)
    : 0;

quizResult.innerHTML = `
    <div class="result-header">
        <div class="result-icon">🏆</div>
        <h2>KẾT QUẢ BÀI KIỂM TRA</h2>
        <p>Bạn đã hoàn thành bài kiểm tra!</p>
    </div>

    <div class="result-main">
        <p class="result-label">ĐIỂM SỐ CỦA BẠN</p>
        <div class="result-score">
            ${scoreOutOf10}<span>/10</span>
        </div>
        <p class="result-subtitle">
            ${score}/${totalQuestions} câu trả lời đúng
        </p>
    </div>

    <div class="result-details">
        <div class="result-item result-correct">
            <div class="result-item-icon">✓</div>
            <strong>${score}</strong>
            <span>Câu đúng</span>
        </div>

        <div class="result-item result-wrong">
            <div class="result-item-icon">✕</div>
            <strong>${wrong}</strong>
            <span>Câu sai</span>
        </div>

        <div class="result-item result-unanswered">
            <div class="result-item-icon">–</div>
            <strong>${unanswered}</strong>
            <span>Bỏ trống</span>
        </div>
    </div>

    <div class="result-statistics">
        <div class="result-progress-heading">
            <strong>Tỷ lệ đúng trên tổng số câu</strong>
            <strong>${percentage}%</strong>
        </div>

        <div class="result-progress-track">
            <div class="result-progress-bar"
                 style="width: ${percentage}%"></div>
        </div>

        <p>Tỷ lệ đúng trong số câu đã trả lời: ${answeredPercentage}%</p>
    </div>

    <div class="result-message">
        <h3>NHẬN XÉT</h3>
        <p>${message}</p>
    </div>

    <p class="result-footer">
        Cảm ơn bạn đã tham gia kiểm tra kiến thức an toàn giao thông!
    </p>
`;

        quizResult.classList.add("show");

        updateProgress();

        quizResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // NUT LAM LAI
    retryButton.addEventListener("click", function () {
            // Dung va dat lai dong ho
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    timeLeft = 15 * 60;
    timeIsUp = false;
    updateTimerDisplay();
        quizForm.reset();

        quizSubmitted = false;

        quizQuestions.forEach(question => {
    // Xoa mau sac cua cau hoi
    question.classList.remove("correct", "incorrect");

    // Xoa mau sac cua cac dap an
    question.querySelectorAll("label").forEach(label => {
        label.classList.remove("answer-correct", "answer-wrong");
    });

    // Xoa phan giai thich dap an
    const explanationBox = question.querySelector(".quiz-explanation");
    explanationBox.textContent = "";
    explanationBox.classList.remove("show");

    // Mo khoa cac dap an
    question.querySelectorAll('input[type="radio"]').forEach(input => {
        input.disabled = false;
    });
});

        quizResult.classList.remove("show");
        quizResult.innerHTML = "";

        updateProgress();

        quizForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // KHOI TAO
    updateProgress();
}
