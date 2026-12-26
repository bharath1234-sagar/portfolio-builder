const DEFAULT_DATA = {
    name: "Bharath K R",
    role: "Computer Science Student & Full Stack Developer",
    email: "bkr8005@gmail.com",
    phone: "+91 94831 75671",
    github: "https://github.com/bharath1234-sagar",
    linkedin: "https://www.linkedin.com/in/bharath-k-r-864975337?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    cgpa: "8.5",
    grad: "2028",
    badge: "Class of 2028 • SVIT Bengaluru",
    certCount: "5 NPTEL",
    bio: "Passionate Computer Science & Engineering undergraduate building scalable full-stack web applications, AI-powered tools, and impactful software solutions at Sai Vidya Institute of Technology, Bengaluru.",
    dob: "21/04/2006",
    gender: "Male",
    father: "Renuk Kumar",
    nationality: "Indian",
    languages: "English, Hindi, Kannada",
    address: "Mokali, Arakalagudu, Hassan, Karnataka, India",
    place: "Arakalagudu, Hassan",
    skills: "C, C++, Java, Python, JavaScript, PHP, HTML5, CSS3, React, Vite, Tailwind CSS, jQuery, Node.js, Express, Flask, Streamlit, MySQL, Capacitor, Cloud Computing, Git & GitHub",
    education: [
        { degree: "B.E. in Computer Science & Engineering", institution: "Sai Vidya Institute of Technology (SVIT), Bengaluru", duration: "2024 – 2028", score: "8.5 CGPA" },
        { degree: "Pre-University (PCMB)", institution: "Government Pre-University College, Doddamagge, Arakalagudu, Hassan", duration: "2021 – 2023", score: "88.5%" },
        { degree: "10th Grade (State Syllabus)", institution: "Morarji Desai Residential School, Baraguru, Arakalagudu, Hassan", duration: "2021", score: "79%" }
    ],
    projects: [
        { title: "EcoNex", tech: "Python, Flask, PDF Reports", desc: "Carbon footprint and daily activity tracking web platform with 30-day logging and printable PDF audit reports." },
        { title: "TrueBite", tech: "React, Capacitor, Multimodal AI", desc: "Food label and hidden additive decoder supporting camera capture, nutrient charts, and dietary safety checks." },
        { title: "RuralCare Connect", tech: "Full Stack, WebRTC, Render", desc: "Rural telemedicine web platform with real-time WebRTC consultations and ASHA maternal-child tracking." },
        { title: "CareerBot", tech: "Python, Streamlit, LLM API", desc: "AI-powered career guidance assistant offering skill gap analysis, learning roadmaps, and mock interviews." },
        { title: "Smart Library System", tech: "PHP, React, Node.js, MySQL", desc: "Role-based library management system with Admin, Teacher, and Student portals and paginated MySQL catalog." },
        { title: "SmartCalculator & Photopidea", tech: "HTML5, CSS3, JavaScript", desc: "Responsive scientific utility calculator and interactive photography gallery web platform." }
    ],
    certs: [
        "NPTEL Elite Silver Certificate in Cloud Computing (5 NPTEL Certificates in total)",
        "2nd Prize in Micronova – Microcontroller competition organized at SVIT, Bengaluru",
        "24-Hour Hackathon Participation Certificate at Sai Vidya Institute of Technology (SVIT)",
        "3+ Infosys Springboard Certificates in C Programming, Mathematics, and Java"
    ]
};

function loadData() {
    const saved = localStorage.getItem("dynamic_portfolio_data");
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
    localStorage.setItem("dynamic_portfolio_data", JSON.stringify(data));
}

function addEduRow(edu = { degree: "", institution: "", duration: "", score: "" }) {
    const html = `
        <div class="dynamic-row edu-row">
            <div class="dynamic-row-header"><span>Education Entry</span><button type="button" class="btn-danger remove-row">Remove</button></div>
            <div class="form-grid">
                <div class="form-group"><label>Degree / Qualification</label><input type="text" class="edu-degree" value="${edu.degree}"></div>
                <div class="form-group"><label>Institution</label><input type="text" class="edu-inst" value="${edu.institution}"></div>
                <div class="form-group"><label>Duration / Year</label><input type="text" class="edu-dur" value="${edu.duration}"></div>
                <div class="form-group"><label>Score / CGPA</label><input type="text" class="edu-score" value="${edu.score}"></div>
            </div>
        </div>`;
    $("#educationInputs").append(html);
}

function addProjRow(proj = { title: "", tech: "", desc: "" }) {
    const html = `
        <div class="dynamic-row proj-row">
            <div class="dynamic-row-header"><span>Project Entry</span><button type="button" class="btn-danger remove-row">Remove</button></div>
            <div class="form-grid">
                <div class="form-group"><label>Project Title</label><input type="text" class="proj-title" value="${proj.title}"></div>
                <div class="form-group"><label>Tech Stack</label><input type="text" class="proj-tech" value="${proj.tech}"></div>
            </div>
            <div class="form-group"><label>Description</label><textarea class="proj-desc" rows="2">${proj.desc}</textarea></div>
        </div>`;
    $("#projectInputs").append(html);
}

function populateForm(data) {
    $("#f_name").val(data.name);
    $("#f_role").val(data.role);
    $("#f_email").val(data.email);
    $("#f_phone").val(data.phone);
    $("#f_github").val(data.github);
    $("#f_linkedin").val(data.linkedin);
    $("#f_cgpa").val(data.cgpa);
    $("#f_grad").val(data.grad);
    $("#f_badge").val(data.badge);
    $("#f_certCount").val(data.certCount);
    $("#f_bio").val(data.bio);
    $("#f_dob").val(data.dob);
    $("#f_gender").val(data.gender);
    $("#f_father").val(data.father);
    $("#f_nationality").val(data.nationality);
    $("#f_languages").val(data.languages);
    $("#f_address").val(data.address);
    $("#f_place").val(data.place);
    $("#f_skills").val(data.skills);
    $("#f_certs").val((data.certs || []).join("\n"));

    $("#educationInputs").empty();
    (data.education && data.education.length ? data.education : [{}]).forEach(addEduRow);

    $("#projectInputs").empty();
    (data.projects && data.projects.length ? data.projects : [{}]).forEach(addProjRow);
}

function collectForm() {
    const education = [];
    $(".edu-row").each(function () {
        const degree = $(this).find(".edu-degree").val().trim();
        const institution = $(this).find(".edu-inst").val().trim();
        const duration = $(this).find(".edu-dur").val().trim();
        const score = $(this).find(".edu-score").val().trim();
        if (degree || institution) education.push({ degree, institution, duration, score });
    });

    const projects = [];
    $(".proj-row").each(function () {
        const title = $(this).find(".proj-title").val().trim();
        const tech = $(this).find(".proj-tech").val().trim();
        const desc = $(this).find(".proj-desc").val().trim();
        if (title || desc) projects.push({ title, tech, desc });
    });

    return {
        name: $("#f_name").val().trim() || "Your Name",
        role: $("#f_role").val().trim(),
        email: $("#f_email").val().trim(),
        phone: $("#f_phone").val().trim(),
        github: $("#f_github").val().trim(),
        linkedin: $("#f_linkedin").val().trim(),
        cgpa: $("#f_cgpa").val().trim() || "-",
        grad: $("#f_grad").val().trim() || "-",
        badge: $("#f_badge").val().trim() || "Personal Portfolio",
        certCount: $("#f_certCount").val().trim() || "-",
        bio: $("#f_bio").val().trim(),
        dob: $("#f_dob").val().trim(),
        gender: $("#f_gender").val().trim(),
        father: $("#f_father").val().trim(),
        nationality: $("#f_nationality").val().trim(),
        languages: $("#f_languages").val().trim(),
        address: $("#f_address").val().trim(),
        place: $("#f_place").val().trim(),
        skills: $("#f_skills").val().trim(),
        education,
        projects,
        certs: $("#f_certs").val().split("\n").map(s => s.trim()).filter(Boolean)
    };
}

function renderAll(data) {
    const firstName = (data.name || "Portfolio").split(" ")[0];
    $("#navBrand").text(firstName);
    $("#homeBadge").text(data.badge);
    $("#homeName").text(data.name);
    $("#homeRole").text(data.role);
    $("#homeBio").text(data.bio);
    $("#statCgpa").text(data.cgpa);
    $("#statGrad").text(data.grad);
    $("#statCerts").text(data.certCount);
    $("#statProjects").text(data.projects.length + "+");

    // Home projects
    $("#homeProjectsGrid").empty();
    data.projects.slice(0, 6).forEach(p => {
        const tags = (p.tech || "").split(",").filter(Boolean).map(t => `<span>${t.trim()}</span>`).join("");
        $("#homeProjectsGrid").append(`
            <div class="project-preview-card">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <div class="tags">${tags}</div>
            </div>`);
    });

    // Resume
    $("#resName").text(data.name);
    $("#resRole").text(data.role);
    const contacts = [];
    if (data.email) contacts.push(`<a href="mailto:${data.email}">${data.email}</a>`);
    if (data.phone) contacts.push(`<a href="tel:${data.phone}">${data.phone}</a>`);
    if (data.github) contacts.push(`<a href="${data.github}" target="_blank">GitHub</a>`);
    if (data.linkedin) contacts.push(`<a href="${data.linkedin}" target="_blank">LinkedIn</a>`);
    $("#resContacts").html(contacts.join(" <span>&bull;</span> "));
    $("#resObjective").text(data.bio);

    $("#resEduBody").empty();
    data.education.forEach(e => {
        $("#resEduBody").append(`<tr><td><strong>${e.degree}</strong></td><td>${e.institution}</td><td>${e.duration}</td><td><strong>${e.score}</strong></td></tr>`);
    });

    $("#resSkills").empty();
    (data.skills || "").split(",").filter(Boolean).forEach(s => {
        $("#resSkills").append(`<span>${s.trim()}</span>`);
    });

    $("#resProjects").empty();
    data.projects.forEach((p, idx) => {
        $("#resProjects").append(`
            <div class="resume-project-item">
                <div class="project-title-row"><h3>${idx + 1}. ${p.title}</h3><span class="tech-tag">${p.tech}</span></div>
                <p>${p.desc}</p>
            </div>`);
    });

    $("#resCerts").empty();
    data.certs.forEach(c => $("#resCerts").append(`<li>${c}</li>`));

    // Bio-data
    const bioRows = [
        ["Full Name", data.name],
        ["Date of Birth", data.dob],
        ["Gender", data.gender],
        ["Father's Name", data.father],
        ["Nationality", data.nationality],
        ["Languages Known", data.languages],
        ["Permanent Address", data.address],
        ["Email Address", data.email],
        ["Phone Number", data.phone],
        ["Current Education", data.education[0] ? `${data.education[0].degree}, ${data.education[0].institution}` : ""]
    ];
    $("#bioTableBody").empty();
    bioRows.forEach(([k, v]) => {
        if (v) $("#bioTableBody").append(`<tr><th>${k}</th><td>${v}</td></tr>`);
    });
    $("#bioPlace").text(data.place || "Bengaluru");
    $("#bioSignature").text(data.name);
}

function showToast(msg) {
    $("#toast").text(msg).fadeIn(200).delay(1800).fadeOut(300);
}

function showPage(pageId) {
    if (!$("#" + pageId).length) pageId = "home";
    $(".nav-link").removeClass("active");
    $(`.nav-link[data-page="${pageId}"]`).addClass("active");
    $(".page-section.active").stop(true, true).fadeOut(120, function () {
        $(this).removeClass("active");
        $("#" + pageId).addClass("active").hide().fadeIn(200);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

$(document).ready(function () {
    $("#currentDate").text(new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }));

    if (localStorage.getItem("portfolio_theme") === "dark") {
        $("body").addClass("dark-mode");
        $("#themeToggle").text("Light Mode");
    }

    $("#themeToggle").on("click", function () {
        $("body").toggleClass("dark-mode");
        const isDark = $("body").hasClass("dark-mode");
        localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
        $(this).text(isDark ? "Light Mode" : "Dark Mode");
    });

    const initialData = loadData();
    populateForm(initialData);
    renderAll(initialData);

    $(document).on("click", ".remove-row", function () { $(this).closest(".dynamic-row").remove(); });
    $("#addEduBtn").on("click", () => addEduRow());
    $("#addProjBtn").on("click", () => addProjRow());

    $("#clearFormBtn").on("click", function () {
        $("#profileForm")[0].reset();
        $("#educationInputs").empty(); addEduRow();
        $("#projectInputs").empty(); addProjRow();
        showToast("Form cleared! Enter your own details.");
    });

    $("#resetDefaultBtn").on("click", function () {
        localStorage.removeItem("dynamic_portfolio_data");
        const def = loadData();
        populateForm(def);
        renderAll(def);
        showToast("Reset to default profile.");
    });

    $("#profileForm").on("submit", function (e) {
        e.preventDefault();
        const updated = collectForm();
        saveData(updated);
        renderAll(updated);
        showToast("Saved! Showing your Resume.");
        showPage("resume");
    });

    $("#saveBiodataBtn").on("click", function () {
        const updated = collectForm();
        saveData(updated);
        renderAll(updated);
        showToast("Saved! Showing your Bio-data.");
        showPage("biodata");
    });

    $(".nav-link, .nav-trigger").on("click", function (e) {
        e.preventDefault();
        const target = $(this).data("page");
        if (target && !$("#" + target).hasClass("active")) showPage(target);
    });
});
