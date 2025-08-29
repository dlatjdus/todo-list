document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.querySelector(".plus");
    const taskList = document.querySelector(".tasks ul");

    // modal elements
    const modal = document.getElementById("addModal");
    const inputText = document.getElementById("taskText");
    const selectCat = document.getElementById("taskCategory");
    const btnConfirm = document.getElementById("confirmAdd");
    const btnCancel = document.getElementById("cancelAdd");

    const LS_KEY = 'todos-v1';
    let tasks = [];

    // LocalStorage 저장/불러오기
    function saveTasks() {
        localStorage.setItem(LS_KEY, JSON.stringify(tasks));
    }
    function loadTasks() {
        const raw = localStorage.getItem(LS_KEY);
        return raw? JSON.parse(raw) : [];
    }

    // UI 렌더링
    function renderTask(task) {
        const li = document.createElement("li");
        li.className = "task";
        li.dataset.id = task.id;
        li.innerHTML = `
        <div class="task-left">
            <label>
                <input type="checkbox" ${task.done ? "checked" : ""}/>
                <span class="text">${task.text}</span>
            </label>
            <span class="badge ${badgeClass(task.cat)}">${task.cat}</span>
        </div>
        <button class="btn-del" aria-label="Delete task">
            <i class="fa-solid fa-trash"></i>
        </button>`;
        taskList.appendChild(li);
    }

    // 카테고리 -> badge 클래스 매핑
    function badgeClass(cat) {
        if (cat == "HEALTH") return "health";
        if (cat == "WORK") return "work";
        if (cat == "MENTAL HEALTH") return "mental";
        return "others";
    }

    // 모달 열기/닫기
    function openModal() {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        inputText.value = "";
        selectCat.value = "OTHERS";
        setTimeout(() => inputText.focus(), 50);
    }
    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        addBtn.focus();
    }

    // 새 항목 추가
    function addTask() {
        const text = inputText.value.trim();
        const cat = selectCat.value;
        if (!text) {
            inputText.focus();
            return;
        }
        const task = {
            id: Date.now().toString(),
            text,
            cat,
            done: false
        };
        tasks.push(task);
        saveTasks();
        renderTask(task);
        closeModal();
    }

    // 초기화
    tasks = loadTasks();
    tasks.forEach(renderTask);

    // 이벤트 등록
    addBtn.addEventListener("click", openModal);
    btnCancel.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (!modal.classList.contains("open")) return;
        if (e.key == "Escape") closeModal();
        if (e.key == "Enter") addTask();
    })
    btnConfirm.addEventListener("click", addTask);

    // 체크박스 완료 토글 + 색
    document.addEventListener("change", (e) => {
        if (e.target.matches('.task input[type="checkbox"]')) {
            const li = e.target.closest(".task");
            const id = li.dataset.id;
            const item = tasks.find(t => t.id === id);
            if (item) {
                item.done = e.target.checked;
                saveTasks();
            }
            e.target.style.accentColor = "#222";
        }
    })

    // 삭제 기능
    taskList.addEventListener("click", (e) => {
        const delBtn = e.target.closest(".btn-del");
        if (!delBtn) return;
        const li = delBtn.closest(".task");
        if (!li) return;
        const id = li.dataset.id;
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        li.remove();
    })
})