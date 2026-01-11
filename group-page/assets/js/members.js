const membersData = [
    {
        "id": "member-01",
        "name": "Dr. Pradyumna Kumar Pathak",
        "title": "Principal Investigator",
        "role": "Faculty",
        "photo": "assets/images/members/pathak.jpg",
        "url": "members/member1.html",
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
        "url": "members/member2.html",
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
        "url": "members/member3.html",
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
        "url": "members/member4.html",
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
        "url": "members/member5.html",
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
    },
    // Project Students
    {
        "id": "member-project-01",
        "name": "Project Student 1",
        "title": "Project Student",
        "role": "Student",
        "photo": "assets/images/placeholder.jpg",
        "email": "project1@iitmandi.ac.in"
    },
    {
        "id": "member-project-02",
        "name": "Project Student 2",
        "title": "Intern",
        "role": "Student",
        "photo": "assets/images/placeholder.jpg",
        "email": "project2@iitmandi.ac.in"
    },
    // Past Members
    {
        "id": "member-past-01",
        "name": "Past Member 1",
        "title": "Former PhD",
        "status": "Alumni",
        "photo": "assets/images/placeholder.jpg",
        "email": "alumni1@example.com"
    },
    {
        "id": "member-past-02",
        "name": "Past Member 2",
        "title": "Alumni",
        "status": "Alumni",
        "photo": "assets/images/placeholder.jpg",
        "email": "alumni2@example.com"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    loadMembers();
});

function loadMembers() {
    const grids = {
        pi: document.getElementById('pi-grid'),
        phd: document.getElementById('phd-grid'),
        project: document.getElementById('project-grid'),
        alumni: document.getElementById('alumni-grid')
    };

    const containers = {
        pi: document.getElementById('pi-section'),
        phd: document.getElementById('phd-section'),
        project: document.getElementById('project-section'),
        alumni: document.getElementById('alumni-section')
    };

    // Return if any grid is missing (safety check)
    if (!grids.pi || !grids.phd || !grids.project || !grids.alumni) return;

    // Clear all grids
    Object.values(grids).forEach(grid => grid.innerHTML = '');

    let counts = { pi: 0, phd: 0, project: 0, alumni: 0 };

    membersData.forEach(member => {
        let card;
        let targetGrid = null;
        let type = '';

        if (member.title === 'Principal Investigator') {
            targetGrid = grids.pi;
            type = 'pi';
            card = createMemberCard(member);
        } else if (member.status === 'Alumni' || member.role === 'Alumni') {
            targetGrid = grids.alumni;
            type = 'alumni';
            card = createCompactMemberCard(member);
        } else if (member.title.includes('PhD') || member.title.includes('Postdoc') || member.title.includes('Research Associate')) {
            targetGrid = grids.phd;
            type = 'phd';
            card = createMemberCard(member);
        } else {
            // Default to Project Students for others (M.Sc, B.Tech, Interns)
            targetGrid = grids.project;
            type = 'project';
            card = createCompactMemberCard(member);
        }

        if (targetGrid) {
            targetGrid.appendChild(card);
            counts[type]++;
        }
    });

    // Hide empty sections
    Object.keys(counts).forEach(key => {
        if (counts[key] === 0 && containers[key]) {
            containers[key].style.display = 'none';
        } else if (containers[key]) {
            containers[key].style.display = 'block';
        }
    });
}

function createMemberCard(member) {
    const card = document.createElement('article');
    card.className = 'card member-card';
    card.style.cursor = 'pointer';

    // Generate initials or use placeholder if no image (though we have a path)
    const imgPath = member.photo || 'assets/images/placeholder.jpg';
    // Fallback for members using research_areas instead of interests
    const displayInterests = member.interests || member.research_areas || [];

    // Default to query param if no explicit URL is provided (backward compatibility)
    const profileUrl = member.url || `member.html?id=${member.id}`;

    card.innerHTML = `
        <div style="height: 250px; overflow: hidden;">
            <img src="${imgPath}" alt="${member.name}" class="card__image" style="height: 100%; object-fit: cover; object-position: top center;" onerror="this.src='https://via.placeholder.com/300x300?text=${member.name[0]}'">
        </div>
        <div class="card__content">
            <h2 class="card__title" style="margin-bottom: 4px;">${member.name}</h2>
            <div class="card__subtitle">${member.title}</div>
            <p class="card__text" style="margin-bottom: 12px;">${displayInterests.slice(0, 3).join(' • ')}</p>
            <a href="${profileUrl}" class="btn btn-outline" style="font-size: 12px; padding: 6px 12px; margin-top: 8px;">View Profile</a>
        </div>
    `;

    // Make the whole card clickable
    card.addEventListener('click', (e) => {
        if (!e.target.closest('a')) {
            window.location.href = profileUrl;
        }
    });

    return card;
}

function createCompactMemberCard(member) {
    const card = document.createElement('div');
    card.className = 'member-card-compact';

    // Image path
    const imgPath = member.photo || 'assets/images/placeholder.jpg';

    card.innerHTML = `
        <img src="${imgPath}" alt="${member.name}" class="member-card-img" onerror="this.src='https://via.placeholder.com/600x60?text=${member.name[0]}'">
        <div class="member-card-content">
            <h3 class="member-card-name">${member.name}</h3>
            <p class="member-card-role">${member.title}</p>
        </div>
    `;

    return card;
}
