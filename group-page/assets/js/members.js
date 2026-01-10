const membersData = [
    {
        "id": "member-01",
        "name": "Dr. Pradyumna Kumar Pathak",
        "title": "Principal Investigator",
        "role": "Faculty",
        "photo": "assets/images/members/pathak.jpg",
        "email": "ppathak@iitmandi.ac.in",
        "phone": "01905-237981",
        "address": "School of Basic Sciences, IIT Mandi, PWD Rest House 2nd floor, near Bus Stand, Mandi - 175001, India",
        "scholar": "https://scholar.google.com/citations?user=dUTvmV8AAAAJ&hl=en",
        "bio": "Dr. Pathak is a faculty member at IIT Mandi, specializing in Quantum Optics and Information. His research explores light-matter interactions, open quantum systems, and nanophotonics.",
        "education": [
            "PhD from Physical Research Laboratory, Ahmedabad, India",
            "MSc (Physics) from Agra University, Agra, India"
        ],
        "experience": [
            "07/2008-12/2010 Postdoctoral Fellow Queen’s University, Kingston, Ontario, Canada",
            "06/2007–07/2008 Postdoctoral Fellow Chonnam National University, Gwangju, South-Korea",
            "12/2006-06/2007 Postdoctoral Fellow Physical Research Laboratory, Ahmedabad, Gujarat, India",
            "09/2004–12/2006 Research-Associate Oklahoma State University, Stillwater, Oklahoma, USA"
        ],
        "interests": [
            "Quantum Optics",
            "Quantum Information",
            "Nanophotonics",
            "Mesoscopic Physics"
        ]
    },
    {
        "id": "member-02",
        "name": "L. Addepalli",
        "title": "PhD Scholar",
        "role": "Student",
        "photo": "assets/images/members/student-01.jpg",
        "email": "l_addepalli@iitmandi.ac.in",
        "bio": "Researching hyperradiant lasing and quantum dot cavity systems.",
        "interests": [
            "Cavity QED",
            "Lasing",
            "Quantum Dots"
        ]
    },
    {
        "id": "member-03",
        "name": "S. K. Hazra",
        "title": "PhD Scholar",
        "role": "Student",
        "photo": "assets/images/members/student-02.jpg",
        "email": "sk_hazra@iitmandi.ac.in",
        "bio": "Focusing on vector beam generation and self-induced transparency in quantum dots.",
        "interests": [
            "Nonlinear Optics",
            "Semiconductor Physics",
            "Vector Beams"
        ]
    },
    {
        "id": "member-04",
        "name": "H. Singh",
        "title": "Postdoctoral Fellow",
        "role": "Postdoc",
        "photo": "assets/images/members/postdoc-01.jpg",
        "email": "h_singh@iitmandi.ac.in",
        "bio": "Working on continuous two-photon sources and phonon-induced interactions.",
        "interests": [
            "Photon Sources",
            "Phonon Physics",
            "Microcavities"
        ]
    },
    {
        "id": "member-05",
        "name": "M. Kumar",
        "title": "Research Associate",
        "role": "Researcher",
        "photo": "assets/images/placeholder.jpg",
        "email": "m_kumar@iitmandi.ac.in",
        "bio": "Interdisciplinary research in sustainable systems and applications.",
        "interests": [
            "Sustainable Systems",
            "Applications",
            "Data Analysis"
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    loadMembers();
});

function loadMembers() {
    const grid = document.getElementById('members-grid');

    if (!grid) return; // Guard clause if element doesn't exist

    grid.innerHTML = ''; // Clear loading state

    membersData.forEach(member => {
        const card = document.createElement('article');
        card.className = 'card member-card';
        card.style.cursor = 'pointer';

        // Generate initials or use placeholder if no image (though we have a path)
        const imgPath = member.photo || 'assets/images/placeholder.jpg';

        card.innerHTML = `
            <div style="height: 250px; overflow: hidden;">
                <img src="${imgPath}" alt="${member.name}" class="card__image" style="height: 100%; object-fit: cover; object-position: top center;" onerror="this.src='https://via.placeholder.com/300x300?text=${member.name[0]}'">
            </div>
            <div class="card__content">
                <h2 class="card__title" style="margin-bottom: 4px;">${member.name}</h2>
                <div class="card__subtitle">${member.title}</div>
                <p class="card__text" style="margin-bottom: 12px;">${member.interests.slice(0, 3).join(' • ')}</p>
                <a href="member.html?id=${member.id}" class="btn btn-outline" style="font-size: 12px; padding: 6px 12px; margin-top: 8px;">View Profile</a>
            </div>
        `;

        // Make the whole card clickable
        card.addEventListener('click', (e) => {
            if (!e.target.closest('a')) {
                window.location.href = `member.html?id=${member.id}`;
            }
        });

        grid.appendChild(card);
    });
}
