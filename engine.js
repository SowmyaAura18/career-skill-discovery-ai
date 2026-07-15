// ==========================================
// Career Engine
// ==========================================

function roadmap(career){

    const data = careerDatabase[career];

    if(!data){

        addMessage(
            "Sorry! I couldn't find enough information about this career.",
            "bot"
        );

        return;
    }

    let html = `

<h3>🚀 ${career}</h3>

<p>${data.description}</p>

<hr>

<h4>🛣️ Roadmap</h4>

<ol>

`;

    data.roadmap.forEach(step=>{

        html += `<li>${step}</li>`;

    });

    html += `

</ol>

<hr>

<h4>🧠 Skills You Need</h4>

<ul>

`;

    data.skills.forEach(skill=>{

        html += `<li>${skill}</li>`;

    });

    html += `

</ul>

<hr>

<h4>📚 Recommended Courses</h4>

<ul>

`;

    data.courses.forEach(course=>{

        html += `<li>${course}</li>`;

    });

    html += `

</ul>

<hr>

<h4>🏅 Certifications</h4>

<ul>

`;

    data.certifications.forEach(cert=>{

        html += `<li>${cert}</li>`;

    });

    html += `

</ul>

<hr>

<h4>🏢 Top Companies</h4>

<ul>

`;

    data.companies.forEach(company=>{

        html += `<li>${company}</li>`;

    });

    html += `

</ul>

<hr>

<h4>🌐 Job Portals</h4>

<ul>

`;

    data.portals.forEach(portal=>{

        html += `<li>${portal}</li>`;

    });

    html += `

</ul>

<hr>

<b>💰 Expected Salary</b>

<p>${data.salary}</p>

<b>📈 Future Scope</b>

<p>${data.future}</p>

`;

    addMessage(html,"bot");

}