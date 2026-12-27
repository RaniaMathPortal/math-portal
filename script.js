// ==========================================================================
// 0. Shared Teacher Password
// ==========================================================================
window.TEACHER_PASSWORD = "RaniaAdmin2026";

// ==========================================================================
// 1. Unified Math Database Matrix (Grades 5 to 10 Complete Syllabi)
// ==========================================================================
const mathDatabase = {
    5: { gradeTitle: "Grade 5 Mathematics", lessonTitle: "Place Value up to Thousandths", unitInfo: "Unit 1 • Decimals", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Decimals to the Thousandths", lessons: ["L1–3: Place Value, Fractions as Decimals & Decomposing", "L4 & 5: Comparing and Rounding Decimals", "L6–10: Estimating, Adding & Subtracting Decimals"] }, { name: "Unit 2: Number Relations", lessons: ["Concept 1: Expressions, Equations, and Variables", "Concept 2: Finding G.C.F. & L.C.M. via Prime Factor Trees"] }, { name: "Unit 3: Multiplying Whole Numbers", lessons: ["Concept 1: Area Models and Partial Products", "Concept 2: Standard Algorithm & Multi-step Word Problems"] }, { name: "Unit 4: Dividing Whole Numbers", lessons: ["Concept 1: Models for Multi-digit Division", "Concept 2: Standard Long Division & Remainders"] }, { name: "Unit 5: Multiplying & Dividing Decimals", lessons: ["Concept 1: Multiplying Decimals using Patterns and Models", "Concept 2: Dividing Decimals by Whole Numbers and Decimals"] }, { name: "Unit 6: Numerical Expressions", lessons: ["Concept 1: Order of Operations Involving Decimals"] }] },
    6: { gradeTitle: "Grade 6 Mathematics", lessonTitle: "Divisibility Rules & Long Division", unitInfo: "Unit 1 • Number System", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Number System & Divisibility", lessons: ["L1: Divisibility Rules and Long Division Algorithm", "L2: Prime Factorization, G.C.F. & L.C.M. via Venn Diagrams", "L3: Modeling and Solving Fraction Addition/Subtraction"] }, { name: "Unit 2: Rational Numbers", lessons: ["Concept 1: Integers, Absolute Value & Number Lines", "Concept 2: Classifying, Comparing & Ordering Rational Numbers"] }, { name: "Unit 3: Algebraic Expressions", lessons: ["Concept 1: Writing Expressions (Terms, Constants, Coefficients)", "Concept 2: Evaluating Expressions (Substitution & Exponents)"] }, { name: "Unit 4: Equations & Inequalities", lessons: ["Concept 1: Solving One-Step Equations using Inverse Operations", "Concept 2: Writing, Graphing & Representing Inequalities"] }, { name: "Unit 5: Dependent & Independent Variables", lessons: ["Concept 1: Identifying Variables & Graphing Linear Relations"] }, { name: "Unit 6: Data & Statistics", lessons: ["Concept 1: Numerical vs. Categorical Statistical Questions", "Concept 2: Constructing Dot Plots, Histograms, and Box Plots"] }, { name: "Unit 7: Numerical Summaries of Data", lessons: ["Concept 1: Calculating Mean, Median, Mode, and Outliers"] }] },
    7: { gradeTitle: "Grade 7 Mathematics (Prep 1)", lessonTitle: "Repeated Multiplication", unitInfo: "Unit 1 • Algebra", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Algebra (Powers & Equations)", lessons: ["L1: Repeated Multiplication (Intro to Powers)", "L2: Non-negative integer exponents", "L3: Negative integer exponents", "L4: Scientific/Standard form of rational numbers", "L5: Square root of a non-negative rational number", "L6: Solving first-degree equations in Q", "L7: Solving first-degree inequalities in Q"] }, { name: "Unit 2: Geometry & Measurement", lessons: ["L1: Basic geometric concepts and relations", "L2: Polygons (Interior and exterior angles)", "L3: The Triangle (Theorems on side lengths and angles)", "L4: Pythagoras' Theorem application", "L5: Geometric transformations (Reflection, Translation, Rotation)"] }, { name: "Unit 3: Statistics & Probability", lessons: ["L1: Experimental and theoretical probability"] }] },
    8: { gradeTitle: "Grade 8 Mathematics (Prep 2)", lessonTitle: "Real Numbers & Their Operations", unitInfo: "Unit 1 • Real Numbers", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Real Numbers", lessons: ["L1: Real numbers", "L2: Intervals and their operations", "L3: Operations on real numbers", "L4: Laws of square and cube roots", "L5: Laws of exponents in real numbers"] }, { name: "Unit 2: Algebra", lessons: ["L1: Factoring by taking out common factor", "L2: Factoring trinomial", "L3: Factoring special cases", "L4: Continued factoring special cases", "L5: Factoring by grouping"] }, { name: "Unit 3: Geometry", lessons: ["L1: Congruence", "L2: Pythagoras' theorem and its converse", "L3: Applications of parallelism", "L4: Medians of the triangle", "L5: Isosceles triangle", "L6: Converse of the isosceles triangle", "L7: Interior and exterior angles of polygons"] }, { name: "Unit 4: Statistics", lessons: ["L1: Ascending cumulative frequency table", "L2: Measurement of central tendency of the frequency table"] }] },
    9: { gradeTitle: "Grade 9 Mathematics (Prep 3)", lessonTitle: "Solving Linear Equations", unitInfo: "Unit 1 • Algebra", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Algebra (Equations)", lessons: ["L1: Solving two linear equations in two variables", "L2: Solving a second-degree equation via General Formula", "L3: Solving two equations (One 1st-degree, one 2nd-degree)"] }, { name: "Unit 2: Algebra (Algebraic Fractions)", lessons: ["L1: Set of zeros of a polynomial function", "L2: Algebraic fraction functions (Domain & common domain)", "L3: Equality of two algebraic fractions", "L4: Operations on algebraic fractions"] }, { name: "Unit 3: Geometry (The Circle)", lessons: ["L1: Definitions, concepts, and symmetry lines", "L2: Position of a point, line, or circle", "L3: Determining a circle passing through points", "L4: Relation between center distance and chords"] }, { name: "Unit 4: Geometry (Angles & Arcs)", lessons: ["L1: Central angles and measuring arcs", "L2: Relations between inscribed and central angles", "L3: Inscribed angles subtended by the same arc", "L4: Cyclic quadrilaterals and properties", "L5: Tangents of a circle and angles of tangency"] }, { name: "Unit 5: Probability", lessons: ["L1: Operations on events (Union, Intersection, Complement)"] }] },
    10: { gradeTitle: "Grade 10 Mathematics (Sec 1)", lessonTitle: "Solving Quadratic Equations in One Variable", unitInfo: "Unit 1 • Algebra, Relations, and Functions", videoUrl: "", hasIndex: true, units: [{ name: "Unit 1: Algebra, Relations, and Functions", lessons: ["Lesson 1: Solving Quadratic Equations in One Variable", "Lesson 2: Introduction to Complex Numbers", "Lesson 3: Determining the Types of Roots", "Lesson 4: Relation Between Roots & Coefficients", "Lesson 5: Forming the Quadratic Equation", "Lesson 6: Sign of a Function", "Lesson 7: Quadratic Inequalities"] }, { name: "Unit 2: Geometry: Similarity", lessons: ["Lesson 1: Similarity of Polygons", "Lesson 2: Similarity of Triangles", "Lesson 3: Areas of Similar Polygons", "Lesson 4: Applications of Similarity in the Circle"] }, { name: "Unit 3: Triangle Proportionality Theorems", lessons: ["Lesson 1: Thales' Theorem", "Lesson 2: Angle Bisectors", "Lesson 3: Power of a Point"] }, { name: "Unit 4: Trigonometry", lessons: ["Lesson 1: Directed Angle", "Lesson 2: Measuring Angles", "Lesson 3: Trigonometric Functions", "Lesson 4: Related Angles", "Lesson 5: Graphing Trigonometric Functions", "Lesson 6: Finding Angle Measures"] }] }
};

// ==========================================================================
// 2. Dashboard Router Logic
// ==========================================================================
function selectGrade(gradeNumber) {
    window.location.href = `sessions-archive.html?grade=${gradeNumber}`;
}

// ==========================================================================
// 3. Custom Notification System
// ==========================================================================
function showToast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span style="font-size:1.2rem;">${type === 'success' ? '✅' : '⚠️'}</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ==========================================================================
// 4. Arabic Name Normalization
// ==========================================================================
function normalizeArabicName(name) {
    if (!name) return "";
    return name.trim()
        .replace(/\s+/g, ' ')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .toLowerCase();
}

// ==========================================================================
// 5. Login Logic (Students + Teacher Master Key)
// ==========================================================================
window.checkStudentLogin = async function() {
    const nameInput = document.getElementById('studentNameInput').value.trim();
    const codeInput = document.getElementById('accessCodeInput').value.trim();
    const errorMsg = document.getElementById('passwordError');

    if (codeInput === window.TEACHER_PASSWORD) {
        localStorage.setItem("mathPortalAuth", "true");
        localStorage.setItem("teacherAuth", "true");
        localStorage.setItem("adminAuth", "true");
        window.location.href = `index.html`;
        return;
    }

    if (!nameInput || !codeInput) {
        errorMsg.style.display = 'block';
        return;
    }

    const cleanEnteredName = normalizeArabicName(nameInput);
    const formattedCode = codeInput.toUpperCase();

    try {
        const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
        const studentRef = doc(window.db, "students", formattedCode);
        const studentSnap = await getDoc(studentRef);

        if (!studentSnap.exists()) {
            errorMsg.style.display = 'block';
            return;
        }

        const studentData = studentSnap.data();
        const cleanDbName = normalizeArabicName(studentData.name);

        if (cleanEnteredName !== cleanDbName) {
            errorMsg.innerHTML = "❌ Access Denied: This code does not belong to this name.";
            errorMsg.style.display = 'block';
            return;
        }

        localStorage.setItem("mathPortalAuth", "true");
        localStorage.setItem("studentName", studentData.name);
        localStorage.setItem("studentGrade", studentData.grade);

        const currentPage = window.location.pathname;
        const urlGrade = new URLSearchParams(window.location.search).get('grade');

        if (currentPage.includes('index.html') || currentPage === '/' || currentPage.endsWith('/math-portal/')) {
            window.location.href = `sessions-archive.html?grade=${studentData.grade}`;
            return;
        }

        if ((currentPage.includes('lessons.html') || currentPage.includes('sessions-archive.html'))
            && urlGrade && String(studentData.grade) !== String(urlGrade)) {
            window.location.href = `sessions-archive.html?grade=${studentData.grade}`;
            return;
        }

        document.getElementById('passwordGate').style.display = 'none';
        document.body.classList.remove('locked');
    } catch (error) {
        console.error("Login error:", error);
        errorMsg.innerHTML = "An error occurred. Please try again.";
        errorMsg.style.display = 'block';
    }
};

// ==========================================================================
// 6. Page Load Authentication, Navigation Fixes
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const gate = document.getElementById("passwordGate");
    const isLoggedIn =
        localStorage.getItem("mathPortalAuth") === "true" ||
        sessionStorage.getItem("mathPortalAuth") === "true";
    const isTeacher =
        localStorage.getItem("teacherAuth") === "true" ||
        sessionStorage.getItem("teacherAuth") === "true";
    const studentGrade =
        localStorage.getItem("studentGrade") || sessionStorage.getItem("studentGrade");

    if (gate) {
        if (isLoggedIn) {
            gate.style.display = "none";
            document.body.classList.remove("locked");
        } else {
            document.body.classList.add("locked");
        }
    }

    const currentPath = window.location.pathname;
    if (isLoggedIn && studentGrade && !isTeacher) {
        if (currentPath.includes('index.html') || currentPath === '/' || currentPath.endsWith('/math-portal/')) {
            window.location.href = `sessions-archive.html?grade=${studentGrade}`;
            return;
        }
    }

    if (isLoggedIn && studentGrade && !isTeacher) {
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            if (currentPath.includes('lessons.html')) {
                backBtn.href = `sessions-archive.html?grade=${studentGrade}`;
                backBtn.innerHTML = `← Back to Grade ${studentGrade} Units`;
            } else if (currentPath.includes('sessions-archive.html')) {
                backBtn.style.display = 'none';
            }
        }
    }
});

window.logoutStudent = function() {
    if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem("mathPortalAuth");
        localStorage.removeItem("studentName");
        localStorage.removeItem("studentGrade");
        localStorage.removeItem("teacherAuth");
        localStorage.removeItem("adminAuth");

        sessionStorage.removeItem("mathPortalAuth");
        sessionStorage.removeItem("studentName");
        sessionStorage.removeItem("studentGrade");
        sessionStorage.removeItem("teacherAuth");
        sessionStorage.removeItem("adminAuth");

        window.location.reload();
    }
};

// ==========================================================================
// 7. Teacher Panel & Video Loading
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("lessonPageTitle")) {
        loadLessonData();
    }
});

function cleanYoutubeUrl(url) {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
        return `https://www.youtube.com/embed/${match[2]}?rel=0&modestbranding=1`;
    }
    const rawIdCheck = url.replace(/[^a-zA-Z0-9_-]/g, "");
    if (rawIdCheck.length === 11) {
        return `https://www.youtube.com/embed/${rawIdCheck}?rel=0&modestbranding=1`;
    }
    return url;
}

function renderParts(videos, containerId, playerId, iframeId) {
    const container = document.getElementById(containerId);
    const videoPlayer = document.getElementById(playerId);
    const iframe = document.getElementById(iframeId);
    container.innerHTML = '';

    if (!videos || videos.length === 0) {
        videoPlayer.src = "";
        iframe.src = "";
        videoPlayer.style.display = "block";
        iframe.style.display = "none";
        return;
    }

    const playSource = (src) => {
        if (src.includes("youtube.com/embed") || src.includes("youtu.be") || src.includes("youtube.com/watch")) {
            const clean = cleanYoutubeUrl(src);
            iframe.src = clean;
            iframe.style.display = "block";
            videoPlayer.style.display = "none";
            videoPlayer.pause();
        } else {
            videoPlayer.src = src;
            videoPlayer.style.display = "block";
            iframe.style.display = "none";
            iframe.src = "";
        }
    };

    videos.forEach((vid, index) => {
        const btn = document.createElement('button');
        btn.textContent = `Part ${index + 1}`;
        btn.className = index === 0 ? 'part-btn active' : 'part-btn';
        btn.onclick = () => {
            playSource(vid);
            document.querySelectorAll(`#${containerId} .part-btn`).forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };
        container.appendChild(btn);
    });

    playSource(videos[0]);
}

async function loadLessonData() {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGrade = urlParams.get('grade');
    const clickedLessonName = urlParams.get('lessonName');
    const clickedUnitName = urlParams.get('unitName');
    const isTeacherQuery = urlParams.get('teacher') === 'true';
    const isTeacherAuth =
        localStorage.getItem("teacherAuth") === "true" ||
        sessionStorage.getItem("teacherAuth") === "true";

    const studentGrade =
        localStorage.getItem("studentGrade") || sessionStorage.getItem("studentGrade");
    if (!isTeacherQuery && !isTeacherAuth && studentGrade && studentGrade !== selectedGrade) {
        window.location.href = `sessions-archive.html?grade=${studentGrade}`;
        return;
    }

    const gradeData = mathDatabase[selectedGrade];
    if (!gradeData) {
        document.body.innerHTML = "<h2 style='color:white; text-align:center; font-family:sans-serif; margin-top:20%;'>Grade portal path not found. <a href='index.html' style='color:#3b82f6;'>Return to Dashboard</a></h2>";
        return;
    }

    const finalHeadingText = clickedLessonName ? clickedLessonName : gradeData.lessonTitle;
    const finalUnitText = clickedUnitName ? clickedUnitName : gradeData.unitInfo;

    document.title = `${finalHeadingText} | Mrs. Rania Abdelmeneim`;

    if (document.getElementById("lessonPageTitle")) document.getElementById("lessonPageTitle").textContent = finalHeadingText;
    if (document.getElementById("gradeMeta")) document.getElementById("gradeMeta").textContent = `${gradeData.gradeTitle} • ${finalUnitText}`;

    const isLoggedIn =
        localStorage.getItem("mathPortalAuth") === "true" ||
        sessionStorage.getItem("mathPortalAuth") === "true";
    if (!isTeacherQuery && !isTeacherAuth && isLoggedIn) {
        localStorage.setItem(`seen_${selectedGrade}_${finalHeadingText}`, new Date().toISOString());
    }

    let activeSessionVideos = [];
    let activeHomeworkVideos = [];
    let serverUrl = "";

    try {
        const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");

        const serverSnap = await getDoc(doc(window.db, "config", "server"));
        if (serverSnap.exists()) {
            serverUrl = serverSnap.data().url || "";
        }

        const docRef = doc(window.db, "lessons", `${selectedGrade}_${finalHeadingText.replace(/\s+/g, '_')}`);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            const rawSession = Array.isArray(data.sessionVideos) ? data.sessionVideos : (data.sessionVideo ? [data.sessionVideo] : []);
            const rawHomework = Array.isArray(data.homeworkVideos) ? data.homeworkVideos : (data.homeworkVideo ? [data.homeworkVideo] : []);

            const resolve = (entry) => {
                if (!entry) return "";
                if (entry.startsWith("http")) return entry;
                return serverUrl ? `${serverUrl.replace(/\/$/, '')}/${entry}` : "";
            };

            activeSessionVideos = rawSession.map(resolve).filter(Boolean);
            activeHomeworkVideos = rawHomework.map(resolve).filter(Boolean);
        }
    } catch (error) {
        console.error("Error loading video data:", error);
    }

    if (isTeacherQuery || isTeacherAuth) {
        if (!isTeacherAuth) {
            let enteredTeacherPass = null;
            try { enteredTeacherPass = prompt("Enter Teacher Password to access Admin Panel:"); } catch (e) {}
            if (enteredTeacherPass === window.TEACHER_PASSWORD) {
                localStorage.setItem("teacherAuth", "true");
                localStorage.setItem("adminAuth", "true");
            } else {
                showToast("Teacher access cancelled or blocked.", "error");
                const url = new URL(window.location.href);
                url.searchParams.delete('teacher');
                window.location.replace(url.toString());
                return;
            }
        }

        if (document.getElementById("teacherAdminBar")) {
            document.getElementById("teacherAdminBar").style.display = "block";
            if (document.getElementById("adminCurrentLessonName")) document.getElementById("adminCurrentLessonName").textContent = finalHeadingText;

            const serverInput = document.getElementById("serverUrlInput");
            if (serverInput) serverInput.value = serverUrl;

            // Fill session inputs with filenames (strip serverUrl for cleanliness)
            const stripServer = (fullUrl) => {
                if (!fullUrl) return "";
                if (serverUrl && fullUrl.startsWith(serverUrl)) {
                    return fullUrl.replace(serverUrl, '').replace(/^\/+/, '');
                }
                return fullUrl;
            };

            const sessionContainer = document.getElementById("sessionInputsContainer");
            sessionContainer.innerHTML = "";
            if (activeSessionVideos.length === 0) addInput('session');
            else activeSessionVideos.forEach(url => addInput('session', stripServer(url)));

            const homeworkContainer = document.getElementById("homeworkInputsContainer");
            homeworkContainer.innerHTML = "";
            if (activeHomeworkVideos.length === 0) addInput('homework');
            else activeHomeworkVideos.forEach(url => addInput('homework', stripServer(url)));
        }
    }

    renderParts(activeSessionVideos, 'sessionPartsContainer', 'lessonVideoPlayer', 'lessonVideoIframe');
    renderParts(activeHomeworkVideos, 'homeworkPartsContainer', 'homeworkVideoPlayer', 'homeworkVideoIframe');

    const indexContainer = document.getElementById("textbookIndexContainer");
    if (indexContainer) {
        if (gradeData.hasIndex) {
            indexContainer.style.display = "block";
            let indexHTML = "";
            for (let i = 0; i < gradeData.units.length; i++) {
                const unit = gradeData.units[i];
                let lessonListHTML = "";
                for (let j = 0; j < unit.lessons.length; j++) {
                    lessonListHTML += "<li><span class='bullet-dot'>▪</span> " + unit.lessons[j] + "</li>";
                }
                indexHTML += '<div class="index-unit-box"><div class="unit-title-banner">' + unit.name + '</div><ul class="index-lesson-list">' + lessonListHTML + '</ul></div>';
            }
            const indexGrid = document.getElementById("indexGrid");
            if (indexGrid) { indexGrid.innerHTML = indexHTML; }
        } else {
            indexContainer.style.display = "none";
        }
    }
}

function addInput(type, value = "") {
    const container = document.getElementById(`${type}InputsContainer`);
    const div = document.createElement('div');
    div.className = 'input-group dynamic-input-group';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = `${type}UrlInput`;
    input.placeholder = "Filename (e.g., lesson1.mp4) or YouTube link";
    input.value = value;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.innerHTML = '✕';
    removeBtn.className = 'remove-part-btn';
    removeBtn.onclick = () => div.remove();

    div.appendChild(input);
    div.appendChild(removeBtn);
    container.appendChild(div);
}

window.uploadVideoToServer = async function(type) {
    const fileInput = document.getElementById(`${type}FileInput`);
    const statusEl = document.getElementById(`${type}UploadStatus`);
    const serverUrl = (document.getElementById('serverUrlInput').value || "").trim();

    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
        alert("Please select a video file first.");
        return;
    }
    if (!serverUrl) {
        alert("No server URL found yet. Wait for your PC tunnel to start and refresh.");
        return;
    }

    const file = fileInput.files[0];
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    statusEl.textContent = `Uploading ${safeName}...`;

    try {
        const res = await fetch(`${serverUrl.replace(/\/$/, '')}/upload`, {
            method: 'POST',
            headers: {
                'X-Teacher-Password': window.TEACHER_PASSWORD,
                'X-Filename': safeName,
                'Content-Type': 'application/octet-stream'
            },
            body: file
        });

        if (!res.ok) {
            const text = await res.text();
            throw new Error(text || "Upload failed");
        }

        const data = await res.json();
        statusEl.textContent = `✅ Uploaded as ${data.filename}!`;
        alert(`✅ Upload complete: ${data.filename}`);

        // Fill into the correct section automatically
        const targetContainer = document.getElementById(`${type}InputsContainer`);
        const existingInputs = targetContainer.querySelectorAll(`.${type}UrlInput`);

        let targetInput = null;
        for (const inp of existingInputs) {
            if (!inp.value.trim()) { targetInput = inp; break; }
        }
        if (!targetInput) {
            addInput(type);
            const allInputs = targetContainer.querySelectorAll(`.${type}UrlInput`);
            targetInput = allInputs[allInputs.length - 1];
        }
        targetInput.value = data.filename;

    } catch (err) {
        console.error(err);
        statusEl.textContent = `❌ Upload failed: ${err.message}`;
        alert(`❌ Upload failed: ${err.message}`);
    }
};

async function saveTeacherLinks() {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGrade = urlParams.get('grade');
    const clickedLessonName = urlParams.get('lessonName');
    const gradeData = mathDatabase[selectedGrade];

    if (!gradeData) return showToast("Error: Grade data not found.", "error");

    const finalHeadingText = clickedLessonName ? clickedLessonName : gradeData.lessonTitle;
    const serverUrl = (document.getElementById('serverUrlInput')?.value || "").trim();

    const collect = (cls) => {
        const arr = [];
        document.querySelectorAll(`.${cls}`).forEach(input => {
            const val = input.value.trim();
            if (!val) return;
            if (serverUrl && val.startsWith(serverUrl)) {
                arr.push(val.replace(serverUrl, '').replace(/^\/+/, ''));
            } else if (val.startsWith("http") || val.includes("youtube.com") || val.includes("youtu.be")) {
                arr.push(cleanYoutubeUrl(val));
            } else {
                arr.push(val);
            }
        });
        return arr;
    };

    const sessionVideos = collect('sessionUrlInput');
    const homeworkVideos = collect('homeworkUrlInput');

    let dataObj = {
        sessionVideos,
        homeworkVideos,
        lastUpdated: new Date().toISOString()
    };

    try {
        const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");

        if (serverUrl) {
            await setDoc(doc(window.db, "config", "server"), { url: serverUrl }, { merge: true });
        }

        const docRef = doc(window.db, "lessons", `${selectedGrade}_${finalHeadingText.replace(/\s+/g, '_')}`);
        await setDoc(docRef, dataObj, { merge: true });

        showToast("Links saved! Refreshing...", "success");
        setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
        console.error("Error saving to Firestore:", error);
        showToast("Failed to save links. Check your connection.", "error");
    }
}

function toggleTeacherMode(status) {
    const url = new URL(window.location.href);
    if (status) url.searchParams.set('teacher', 'true');
    else {
        url.searchParams.delete('teacher');
        localStorage.removeItem('teacherAuth');
        localStorage.removeItem('adminAuth');
        sessionStorage.removeItem('teacherAuth');
        sessionStorage.removeItem('adminAuth');
    }
    window.location.replace(url.toString());
}

async function clearLessonCache() {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGrade = urlParams.get('grade');
    const clickedLessonName = urlParams.get('lessonName');
    const gradeData = mathDatabase[selectedGrade];
    if (!gradeData) return showToast("Error: Grade data not found.", "error");

    if (!confirm("Are you sure you want to REMOVE all video links for this lesson?")) return;

    const finalHeadingText = clickedLessonName ? clickedLessonName : gradeData.lessonTitle;

    try {
        const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js");
        const docRef = doc(window.db, "lessons", `${selectedGrade}_${finalHeadingText.replace(/\s+/g, '_')}`);
        await setDoc(docRef, { sessionVideos: [], homeworkVideos: [], lastUpdated: null }, { merge: true });

        showToast("Video links removed successfully!", "success");
        setTimeout(() => window.location.reload(), 1500);
    } catch (error) {
        console.error("Error deleting from Firestore:", error);
        showToast("Failed to delete links.", "error");
    }
}

document.addEventListener("contextmenu", function(e) {
    if (e.target.tagName === 'IFRAME' || e.target.tagName === 'VIDEO') {
        e.preventDefault();
        showToast("Downloading videos is disabled.", "error");
    }
});