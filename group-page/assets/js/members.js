const membersData = [
    {
        "id": "member-01",
        "name": "Dr. Pradyumna Kumar Pathak",
        "title": "Principal Investigator",
        "role": "Faculty",
        "photo": "assets/images/members/pathak.jpg",
        "email": "ppathak@iitmandi.ac.in",
        "contact": {
            "email": "ppathak@iitmandi.ac.in",
            "phone": "01905-237981",
            "office": "School of Basic Sciences, IIT Mandi",
            "socials": {
                "scholar": "https://scholar.google.com/citations?user=dUTvmV8AAAAJ&hl=en",
                "researchgate": "#",
                "linkedin": "#"
            }
        },
        "bio": "Dr. Pathak is a faculty member at IIT Mandi, specializing in Quantum Optics and Information. His research explores light-matter interactions, open quantum systems, and nanophotonics.",
        "education": [
            { "degree": "PhD", "institution": "Physical Research Laboratory, Ahmedabad, India", "year": "2004" },
            { "degree": "MSc (Physics)", "institution": "Agra University, Agra, India", "year": "1998" }
        ],
        "experience": [
            { "role": "Postdoctoral Fellow", "institution": "Queen’s University, Kingston, Ontario, Canada", "period": "07/2008-12/2010" },
            { "role": "Postdoctoral Fellow", "institution": "Chonnam National University, Gwangju, South-Korea", "period": "06/2007–07/2008" },
            { "role": "Postdoctoral Fellow", "institution": "Physical Research Laboratory, Ahmedabad, Gujarat, India", "period": "12/2006-06/2007" },
            { "role": "Research-Associate", "institution": "Oklahoma State University, Stillwater, Oklahoma, USA", "period": "09/2004–12/2006" }
        ],
        "research_areas": [
            "Quantum Optics",
            "Quantum Information",
            "Nanophotonics",
            "Mesoscopic Physics"
        ],
        "selected_publications": [
            "Pathak, P. K., et al. 'Coherent Control in Quantum Dots...', Phys. Rev. B, 2024.",
            "Author, A., Pathak, P. K. 'Another Great Paper', Optics Letters, 2023."
        ],
        // Fallback for list view
        "interests": ["Quantum Optics", "Quantum Information", "Nanophotonics"]
    },
    {
        "id": "member-02",
        "name": "L. Addepalli",
        "title": "PhD Scholar",
        "role": "Student",
        "photo": "assets/images/members/student-01.jpg",
        "tagline": "Chasing Hyperradiance & Mountain Peaks",
        "email": "l_addepalli@iitmandi.ac.in",
        "bio": "<p style='margin-bottom: 16px;'>I am a passionate researcher dedicated to exploring the fascinating world of hyperradiant lasing and quantum dot cavity systems. My academic journey has been driven by a deep curiosity about light-matter interactions at the nanoscale. At TQO Lab, I focus on developing theoretical models to understand cooperative emission phenomena, which could pave the way for more efficient coherent light sources.</p><p style='margin-bottom: 24px;'>Beyond the equations and simulations, I believe in maintaining a healthy work-life balance to keep the creative juices flowing. I am an avid outdoor enthusiast who finds solace and inspiration in nature.</p><div class='bio-images' style='display: flex; gap: 6px; margin-bottom: 24px;'><img src='assets/images/members/hiking.png' alt='Hiking' style='width: 45%; border-radius: 8px; object-fit: cover; aspect-ratio: 4/3;'><img src='assets/images/members/biking.png' alt='Biking' style='width: 45%; border-radius: 8px; object-fit: cover; aspect-ratio: 2/3;'></div><p>In my free time, you will often find me hiking through the rugged trails of the Himalayas or mountain biking on forest paths. The thrill of conquering a difficult trail parallels the satisfaction of solving a complex physics problem. These activities not only keep me physically fit but also provide a meditative escape that helps me return to my research with a fresh perspective.</p>",
        "interests": [
            "Cavity QED",
            "Lasing",
            "Quantum Dots"
        ],
        "education": [
            "MSc (Physics) from Example University",
            "BSc (Physics) from Another Institute"
        ],
        "hobbies": [
            {
                "name": "Hiking",
                "icon": "🏔️",
                "description": "Trekking the Himalayas keeps me grounded.",
                "image": "assets/images/members/hiking.png"
            },
            {
                "name": "Mountain Biking",
                "icon": "🚴",
                "description": "Nothing beats the rush of a forest trail.",
                "image": "assets/images/members/biking.png"
            }
        ],
        "fun_fact": "I once solved a complex derivation while stuck in a tent during a rainstorm.",
        "favorite_quote": "The mountains are calling and I must go."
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
        ],
        "education": [
            "MSc (Physics) from Sample University",
            "BSc (Honours) from State College"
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
        ],
        "education": [
            "PhD (Physics) from Research Institute",
            "MSc (Physics) from Central University"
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
        ],
        "education": [
            "PhD (Energy Science) from Tech University",
            "MTech from Regional Institute"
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
        // Fallback for members using research_areas instead of interests
        const displayInterests = member.interests || member.research_areas || [];

        card.innerHTML = `
            <div style="height: 250px; overflow: hidden;">
                <img src="${imgPath}" alt="${member.name}" class="card__image" style="height: 100%; object-fit: cover; object-position: top center;" onerror="this.src='https://via.placeholder.com/300x300?text=${member.name[0]}'">
            </div>
            <div class="card__content">
                <h2 class="card__title" style="margin-bottom: 4px;">${member.name}</h2>
                <div class="card__subtitle">${member.title}</div>
                <p class="card__text" style="margin-bottom: 12px;">${displayInterests.slice(0, 3).join(' • ')}</p>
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
