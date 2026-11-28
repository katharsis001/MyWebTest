const submitBtn = document.querySelector("#submit-btn");

function result(event) {
    event.preventDefault();
    const nameInput = document.querySelector("#fullname");
    const userName = nameInput.value;
    const msgBox = document.querySelector("#message");
    if (userName === "") {
        msgBox.textContent = "⚠️ กรุณากรอกชื่อของคุณก่อนส่งข้อความนะครับ!";
        msgBox.style.color = "crimson";
    }
    else {
        msgBox.textContent = `🙏 ขอบคุณครับ คุณ ${userName}! ข้อความถูกส่งถึง Neil เรียบร้อยแล้ว`;
        msgBox.style.color = "seagreen";
        nameInput.value = "";
    }
}

submitBtn.addEventListener("click",result);

const skills = ["HTML" , "CSS" , "JavaScript"];

console.log(skills[0]);
console.log(`ทักษะที่กำลังโฟกัสตอนนี้คือ: ${skills[1]}`);
console.log(`ฉันมีทักษะหลักทั้งหมด: ${skills.length} วิชา`);
skills.push("TypeScript");
console.log(`เพิ่มวิชาใหม่แล้ว! ตอนนี้มี ${skills.length} วิชา:`, skills);
skills.push("Node.js")

for (const skill of skills) {
    console.log(`ฉันจะฝึกฝนทักษะ: ${skill}`);
}

const myProfile = {
    name: "Neil",
    role: "Frontend Developer in Training",
    target: "Full-Stack Developer",
    studyHours: 15,
    isReady: true
}

console.log(`เป้าหมายสูงสุดของคุณ ${myProfile.name} คือการเป็น: ${myProfile.target}`);
console.log(`สถานะความพร้อม: ${myProfile.isReady}`);
myProfile.studyHours = 20;
console.log(`อัพเดทชั่วโมงเรียนใหม่เป็น: ${myProfile.studyHours} ชั่วโมง`);

const courseList = [
    {title:"HTML", status:"สำเร็จแล้ว"},
    {title:"CSS", status:"สำเร็จแล้ว"},
    {title:"JavaScript", status:"กำลังลุยอยู่"}

]

courseList.push({ title: "Backend & Database", status: "เตรียมตัวในอนาคต" });
courseList.push({ title: "Authentication & Security", status: "เตรียมตัวในอนาคต" });
courseList.push({ title: "Infrastructure & Cloud OS", status: "เตรียมตัวในอนาคต" });
courseList.push({ title: "AI Machine Learning & Big Data", status: "เตรียมตัวในอนาคต" });

for (const course of courseList){
    console.log(`วิชา: ${course.title} | สถานะ: ${course.status}`);
}

//function(course) { 
//    return course.status === "สำเร็จแล้ว";
//}
const completeCourses = courseList.filter(course => course.status === "สำเร็จแล้ว");
console.log(`วิชาที่เรียนสำเร็จแล้ว (${completeCourses.length} วิชา):`, completeCourses);

const futureCourses = courseList.filter(course => course.status === "เตรียมตัวในอนาคต");
console.log(`แผนการเรียนในอนาคต (${futureCourses.length} วิชา):`, futureCourses);

const alltitles = courseList.map(course => course.title);
console.log(`รายชื่อวิชาทั้งหมด (${alltitles.length} วิชา) (ใช้ .map สกัด):`,alltitles);

const themeBtn = document.querySelector("#theme-btn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️ สลับเป็นโหมดสว่่าง";
}

themeBtn.addEventListener("click",() => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ สลับเป็นโหมดสว่่าง";
        localStorage.setItem("theme", "dark");
    }
    else {
        themeBtn.textContent = "🌙 สลับเป็นโหมดมืด";
        localStorage.setItem("theme", "light")
    }
});

const addSkillBtn = document.querySelector("#add-skill-btn");
const skillInput = document.querySelector("#new-skill-input");
const skillList = document.querySelector("#dynamic-skill-list");

let savedSkills = JSON.parse(localStorage.getItem("userSkills")) || [];

function saveSkillsToStorage() {
    localStorage.setItem("userSkills", JSON.stringify(savedSkills));
}

function renderSkill(skillName) {
    const newLi = document.createElement("li");
    newLi.textContent = skillName;
    newLi.style.cursor = "pointer";

    newLi.addEventListener("click", () => {
        newLi.remove();
        savedSkills = savedSkills.filter(skill => skill !== skillName);
        saveSkillsToStorage();
    });

    skillList.append(newLi);
}

for (const skill of savedSkills) {
    renderSkill(skill);
}

addSkillBtn.addEventListener("click", () => {
    const skillName = skillInput.value.trim();

    if (skillName === "") {
        alert("กรุณาเพิ่มชื่อวิชาก่อนกดเพิ่มนะครับ!");
    } else {
        savedSkills.push(skillName);
        saveSkillsToStorage();
        renderSkill(skillName);
        skillInput.value = "";
    }
});

const profileJSON = JSON.stringify(myProfile);
console.log("📦 ข้อมูลที่แพ็คเป็น JSON string แล้ว:", profileJSON);
console.log("ชนิดข้อมูลคือ:", typeof profileJSON);

const parsedProfile = JSON.parse(profileJSON);
console.log("📦 แกะกล่องกับมาเป็น Object แล้ว:", parsedProfile)
console.log("ชนิดข้อมูลคือ:", typeof parsedProfile);
console.log(`ทดสอบเรียกใช้ชื่อ: ${parsedProfile.name} | เป้าหมาย: ${parsedProfile.target}`);


async function fetchOnlineTask() {
    const displayBox = document.querySelector("#api-task-display");

    try {
        console.log("⌛ กำลังเริ่มเชื่อมต่อไปยังเซิร์ฟเวอร์ภายนอก...");

        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const task = await response.json();

        console.log("🎉 เชื่อมต่อสำเร็จ! ได้รับข้อมูลแล้ว:", task);
        
        displayBox.textContent = `📡 ภารกิจจาก Server: "${task.title}" (สถานะ: ${task.completed ? "เสร็จแล้ว" : "รอดำเนินการ"})`;
        displayBox.style.color = "royalblue";
    } catch (error) {
        console.error("❌ เกิดข้อผิดพลาดในการเชื่อมต่อ:", error);
        displayBox.textContent = "⚠️ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ภายนอกได้ในขณะนี้";
        displayBox.style.color = "crimson";
    }
}

fetchOnlineTask();