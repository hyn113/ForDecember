const snowContainer = document.getElementById("snow-container");
const textInput = document.getElementById("textInput");
const typoColor = document.getElementById("typoColor");
const typoSize = document.getElementById("typoSize");
const fallSpeed = document.getElementById("fallSpeed");

const bgColor = document.getElementById("bgColor");
const canvasArea = document.getElementById("canvas-area");

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("roofColor").value = "#54423D";
    document.getElementById("houseColor").value = "#C8F3D2";
    document.getElementById("bgColor").value = "#D7F3FF";
});

/* 배경색 */
bgColor.addEventListener("input", () => {
    canvasArea.style.background = bgColor.value;
});

/* 문자의 폰트 자동 적용 */
function getFontClass(char) {
    if (/[A-Za-z]/.test(char)) return "josefin";
    return "dongle";
}

/* 떨어지는 눈 생성 */
function createSnowLetter(char) {
    const el = document.createElement("div");
    el.classList.add("snow-letter", getFontClass(char));
    el.innerText = char;

    el.style.color = typoColor.value || "white";
    el.style.fontSize = typoSize.value + "px";

    const startX = Math.random() * 1500 + 50;
    el.style.left = startX + "px";
    el.style.top = "-50px";

    snowContainer.appendChild(el);

    let y = -50;
    const speed = fallSpeed.value * 0.8 + Math.random();

    function fall() {
        y += speed;
        el.style.top = y + "px";
        if (y < 1100) requestAnimationFrame(fall);
        else el.remove();
    }
    fall();
}

setInterval(() => {
    const txt = textInput.value.trim();
    const base = txt === "" ? "원하는 글자를 입력해보세요!" : txt;
    const char = base[Math.floor(Math.random() * base.length)];
    createSnowLetter(char);
}, 300);

/* 그래픽 추가 (토글 방식 + Bold 표시 + 제거 기능) */
const svgContainer = document.getElementById("svg-container");
const graphicMap = {}; // 현재 표시 중인 그래픽 저장

document.querySelectorAll(".g-item").forEach(item => {
    item.addEventListener("click", () => {
        const type = item.dataset.type;

        // 이미 선택된 상태라면 → 제거 + Bold 해제
        if (graphicMap[type]) {
            graphicMap[type].remove();
            graphicMap[type] = null;
            item.style.fontWeight = "normal";
            return;
        }

        // 새 그래픽 생성
        const img = document.createElement("img");
        img.src = `svg/${type}.svg`;
        img.style.left = "600px";
        img.style.bottom = "160px";
        svgContainer.appendChild(img);

        makeXDraggable(img);

        // 저장
        graphicMap[type] = img;

        // Bold 표시
        item.style.fontWeight = "700";
    });
});


/* X축 드래그 (클릭 → 드래그 시작 / 클릭 → 드래그 종료) */
function makeXDraggable(el) {
    let isDragging = false;
    let startX = 0;
    let initialLeft = 0;

    el.addEventListener("click", (e) => {
        // 드래그 상태 전환
        isDragging = !isDragging;

        if (isDragging) {
            // 드래그 시작
            startX = e.clientX;
            initialLeft = parseInt(el.style.left);
        }
    });

    document.addEventListener("mousemove", (e) => {
        if (isDragging) {
            el.style.left = initialLeft + (e.clientX - startX) + "px";
        }
    });
}

const roofColorPicker = document.getElementById("roofColor");
const houseColorPicker = document.getElementById("houseColor");

roofColorPicker.addEventListener("input", () => {
    recolorSVG(document.getElementById("rooftop"), roofColorPicker.value);
});

houseColorPicker.addEventListener("input", () => {
    recolorSVG(document.getElementById("house"), houseColorPicker.value);
});

function recolorSVG(obj, color) {
    const svgDoc = obj.contentDocument;
    if (!svgDoc) return;

    const elements = svgDoc.querySelectorAll("path, rect, polygon, circle, ellipse");
    elements.forEach(el => {
        el.setAttribute("fill", color);
    });
}
document.getElementById("rooftop").addEventListener("load", () => {
    recolorSVG(document.getElementById("rooftop"), roofColorPicker.value);
});

document.getElementById("house").addEventListener("load", () => {
    recolorSVG(document.getElementById("house"), houseColorPicker.value);
});

roofColorPicker.addEventListener("input", () => {
    document.querySelector("#rooftop path").setAttribute("fill", roofColorPicker.value);
});

houseColorPicker.addEventListener("input", () => {
    document.querySelector("#house path").setAttribute("fill", houseColorPicker.value);
});
