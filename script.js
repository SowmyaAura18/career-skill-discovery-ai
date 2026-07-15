// ==========================================
// Career & Skill Discovery AI
// Developed for CSP Project
// ==========================================

// ---------- Chat Elements ----------

const chatbox = document.getElementById("chatbox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const progressBar = document.getElementById("progressBar");
const typing = document.getElementById("typing");

// ---------- User Data ----------

let student = {

    name: "",

    class: "",

    favouriteSubject: "",

    hobbies: "",

    favouriteActivity: "",

    interests: "",

    skills: "",

    achievement: "",

    personality: "",

    workStyle: "",

    dreamCareer: "",

    lifeGoal: "",

    improveSkill: "",

    motivation: "",

    extra: ""

};

// ---------- Questions ----------

const questions = [

{
key:"name",
question:
`👋 Welcome to Career & Skill Discovery AI!

I'm here to understand you—not judge you.

Instead of suggesting careers randomly, I'll learn about your interests, hobbies, strengths, goals and personality.

At the end, I'll prepare a personalized career report just for you.

Let's begin!

😊 What should I call you?`
},

{
key:"class",
question:"Great! Which class or year are you currently studying?"
},

{
key:"favouriteSubject",
question:"Which subject do you enjoy the most and why?"
},

{
key:"hobbies",
question:"What are your hobbies? (You can mention multiple.)"
},

{
key:"favouriteActivity",
question:"Which activity makes you lose track of time because you enjoy it so much?"
},

{
key:"interests",
question:`Which areas interest you the most?

Examples:

• Technology

• Business

• Design

• Teaching

• Art

• Medicine

• Finance

• AI

• Public Speaking`
},

{
key:"skills",
question:"What skills do you think you are naturally good at?"
},

{
key:"achievement",
question:"Tell me one achievement that makes you proud."
},

{
key:"personality",
question:"If your friends described you in one sentence, what would they say about you?"
},

{
key:"workStyle",
question:"Do you enjoy working Alone, In a Team, or Both?"
},

{
key:"dreamCareer",
question:"If there were no limitations, what career would you choose?"
},

{
key:"lifeGoal",
question:"What is your biggest goal in life?"
},

{
key:"improveSkill",
question:"If you had one year, which skill would you love to master?"
},

{
key:"motivation",
question:"What motivates you to work hard?"
},

{
key:"extra",
question:"Finally, is there anything else you'd like me to know about you?"
}

];

// ---------- Variables ----------

let currentQuestion = 0;

// ---------- Message Function ----------

function addMessage(text, sender){

    const msg = document.createElement("div");

    msg.classList.add("message");

    msg.classList.add(sender);

    msg.innerHTML = text;

    chatbox.appendChild(msg);

    chatbox.scrollTop = chatbox.scrollHeight;

}

// ---------- Typing Animation ----------

function showTyping(){

    typing.style.display="block";

}

function hideTyping(){

    typing.style.display="none";

}

// ---------- Progress ----------

function updateProgress(){

    const percentage=((currentQuestion)/(questions.length))*100;

    progressBar.style.width=percentage+"%";

}

// ---------- Ask Question ----------

function askQuestion(){

    showTyping();

    setTimeout(()=>{

        hideTyping();

        addMessage(
            questions[currentQuestion].question,
            "bot"
        );

    },900);

}

// ---------- Start ----------

window.onload=()=>{

    askQuestion();

};

// ---------- Send ----------

sendBtn.addEventListener("click",sendAnswer);

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        sendAnswer();

    }

});
// ==========================================
// SAVE ANSWERS & MOVE TO NEXT QUESTION
// ==========================================

function sendAnswer(){

    const answer = input.value.trim();

    if(answer==="") return;

    // Show user's message
    addMessage(answer,"user");

    // Save answer
    const currentKey = questions[currentQuestion].key;
    student[currentKey] = answer;

    input.value="";

    // Move to next question
    currentQuestion++;

    updateProgress();

    // If all questions are completed
    if(currentQuestion >= questions.length){

        showTyping();

        setTimeout(()=>{

            hideTyping();

            addMessage(
                `🧠 Thank you, <b>${student.name}</b>!<br><br>
                I've collected all your responses.<br><br>
                Now I'm analyzing your interests, personality, skills, goals, hobbies and strengths to find the careers that best match you.`,
                "bot"
            );

            setTimeout(()=>{

                analyzeStudent();

            },2500);

        },1200);

        return;
    }

    askQuestion();

}

// ==========================================
// CAREER ANALYSIS ENGINE
// ==========================================

function analyzeStudent(){

    let text = "";

    text += student.favouriteSubject + " ";
    text += student.hobbies + " ";
    text += student.favouriteActivity + " ";
    text += student.interests + " ";
    text += student.skills + " ";
    text += student.personality + " ";
    text += student.lifeGoal + " ";
    text += student.dreamCareer + " ";

    text = text.toLowerCase();

    let careers = [];

    // Technology
    if(
        text.includes("computer") ||
        text.includes("technology") ||
        text.includes("coding") ||
        text.includes("programming") ||
        text.includes("software") ||
        text.includes("ai") ||
        text.includes("artificial intelligence")
    ){

        careers.push("AI / Machine Learning Engineer");
        careers.push("Software Engineer");
        careers.push("Data Scientist");

    }

    // Design

    if(

        text.includes("design") ||

        text.includes("drawing") ||

        text.includes("creative") ||

        text.includes("poster") ||

        text.includes("art")

    ){

        careers.push("UI / UX Designer");
        careers.push("Graphic Designer");
        careers.push("Product Designer");

    }

    // Business

    if(

        text.includes("business") ||

        text.includes("startup") ||

        text.includes("money") ||

        text.includes("marketing")

    ){

        careers.push("Entrepreneur");
        careers.push("Business Analyst");
        careers.push("Marketing Manager");

    }

    // Communication

    if(

        text.includes("communication") ||

        text.includes("leadership") ||

        text.includes("speaking") ||

        text.includes("teacher") ||

        text.includes("presentation")

    ){

        careers.push("Public Speaker");
        careers.push("Corporate Trainer");
        careers.push("Human Resource Manager");

    }

    // Healthcare

    if(

        text.includes("biology") ||

        text.includes("doctor") ||

        text.includes("medical")

    ){

        careers.push("Doctor");
        careers.push("Biomedical Engineer");
        careers.push("Healthcare Researcher");

    }

    // Finance

    if(

        text.includes("finance") ||

        text.includes("account") ||

        text.includes("bank")

    ){

        careers.push("Financial Analyst");
        careers.push("Investment Banker");

    }

    // Education

    if(

        text.includes("teaching") ||

        text.includes("education")

    ){

        careers.push("Teacher");
        careers.push("Education Consultant");

    }

    // Default

    if(careers.length===0){

        careers.push("Product Manager");
        careers.push("Business Analyst");
        careers.push("UX Designer");

    }

    careers = [...new Set(careers)];

    generateCareerReport(careers);

}

// ==========================================
// GENERATE REPORT
// ==========================================

function generateCareerReport(careers){

    const career = careers[0];

    const data = careerDatabase[career];

    if(!data){

        addMessage("Sorry! Career information not found.","bot");
        return;

    }

    let report = `

<h2>🎯 Your Personalized Career Report</h2>

<b>Name:</b> ${student.name}<br>

<b>Recommended Career:</b> ${career}<br><br>

<b>📖 About this Career</b><br>
${data.description}<br><br>

<b>🛣 Roadmap</b><br>
`;

    data.roadmap.forEach((step,index)=>{

        report += `${index+1}. ${step}<br>`;

    });

    report += `<br><b>🧠 Skills to Focus On</b><br>`;

    data.skills.forEach(skill=>{

        report += `• ${skill}<br>`;

    });

    report += `<br><b>🎓 Recommended Courses</b><br>`;

    data.courses.forEach(course=>{

        report += `• ${course}<br>`;

    });

    report += `<br><b>🏅 Certifications</b><br>`;

    data.certifications.forEach(cert=>{

        report += `• ${cert}<br>`;

    });

    report += `<br><b>💼 Top Companies</b><br>`;

    data.companies.forEach(company=>{

        report += `• ${company}<br>`;

    });

    report += `<br><b>🌐 Where to Apply</b><br>`;

    data.portals.forEach(portal=>{

        report += `• ${portal}<br>`;

    });

    report += `

<br>

<b>💰 Expected Salary</b><br>

${data.salary}

<br><br>

<b>📈 Future Scope</b><br>

${data.future}

<br><br>

<b>🔥 Next Step</b><br>

Start learning the first skill in the roadmap and build small projects consistently. Focus on practical learning rather than only theory.

`;

    addMessage(report,"bot");

}// ==============================================
// Career Database
// ==============================================

const careerDatabase = {

"AI / Machine Learning Engineer":{

description:
"Build intelligent systems that learn from data and solve real-world problems.",

skills:[
"Python",
"Machine Learning",
"Deep Learning",
"Statistics",
"Problem Solving"
],

roadmap:[

"Learn Python",

"Learn Data Structures",

"Learn Machine Learning",

"Build AI Projects",

"Learn Deep Learning",

"Create Portfolio",

"Apply for Internships",

"Get an AI Engineer Job"

],

courses:[

"Python",

"Machine Learning",

"Deep Learning",

"SQL",

"Data Science"

],

certifications:[

"Google AI",

"Microsoft AI Engineer",

"AWS Machine Learning",

"IBM AI"

],

companies:[

"Google",

"Microsoft",

"Amazon",

"NVIDIA",

"OpenAI",

"Meta"

],

portals:[

"LinkedIn",

"Internshala",

"Naukri",

"Wellfound"

],

salary:

"₹8 LPA - ₹40 LPA",

future:

"Excellent"

},

// ======================================

"Software Engineer":{

description:

"Design, develop and maintain software applications.",

skills:[

"Programming",

"Problem Solving",

"Java",

"Python",

"Web Development"

],

roadmap:[

"Programming Basics",

"DSA",

"Projects",

"Git & GitHub",

"Internships",

"Job Preparation"

],

courses:[

"C Programming",

"Java",

"Python",

"Web Development"

],

certifications:[

"Microsoft",

"AWS",

"Oracle Java"

],

companies:[

"Google",

"Microsoft",

"Adobe",

"TCS",

"Infosys"

],

portals:[

"LinkedIn",

"Naukri",

"Internshala"

],

salary:

"₹6 LPA - ₹35 LPA",

future:

"Excellent"

},

// ======================================

"UI / UX Designer":{

description:

"Design digital products that are beautiful and easy to use.",

skills:[

"Figma",

"User Research",

"Wireframing",

"Creativity",

"Communication"

],

roadmap:[

"Learn Design Principles",

"Master Figma",

"Create UI Designs",

"Build Portfolio",

"Case Studies",

"Internship"

],

courses:[

"UI Design",

"UX Design",

"Figma",

"Design Thinking"

],

certifications:[

"Google UX",

"Coursera UX"

],

companies:[

"Google",

"Adobe",

"Swiggy",

"Flipkart",

"Microsoft"

],

portals:[

"Behance",

"LinkedIn",

"Dribbble"

],

salary:

"₹6 LPA - ₹28 LPA",

future:

"Excellent"

},

// ======================================

"Business Analyst":{

description:

"Help companies solve business problems using data and strategy.",

skills:[

"Excel",

"SQL",

"Power BI",

"Communication",

"Business Thinking"

],

roadmap:[

"Excel",

"SQL",

"Power BI",

"Projects",

"Case Studies",

"Internships"

],

courses:[

"Excel",

"SQL",

"Power BI",

"Business Analytics"

],

certifications:[

"Microsoft Power BI",

"Google Data Analytics"

],

companies:[

"Deloitte",

"EY",

"KPMG",

"Accenture"

],

portals:[

"LinkedIn",

"Naukri"

],

salary:

"₹7 LPA - ₹25 LPA",

future:

"Very High"

},

// ======================================

"Entrepreneur":{

description:

"Create businesses that solve real-world problems.",

skills:[

"Leadership",

"Marketing",

"Finance",

"Sales",

"Communication"

],

roadmap:[

"Find Problem",

"Validate Idea",

"Build MVP",

"Get Customers",

"Improve Product",

"Scale"

],

courses:[

"Startup",

"Marketing",

"Sales",

"Finance"

],

certifications:[

"Google Digital Garage",

"HubSpot"

],

companies:[

"Your Own Startup"

],

portals:[

"Y Combinator",

"Startup India"

],

salary:

"Unlimited",

future:

"Excellent"

}

};