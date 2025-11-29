// Main Application Logic

class HeritageApp {
    constructor() {
        this.currentView = 'dashboard';
        this.selectedMonument = null;
        this.currentQuiz = null;
        this.currentQuizQuestion = 0;
        this.quizAnswers = [];
        this.currentTour = null;
        this.currentTourScene = 0;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthentication();
    }

    checkAuthentication() {
        if (authManager.isAuthenticated()) {
            this.showMainApp();
        } else {
            this.showAuthScreen();
        }
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Auth form switching
        document.getElementById('show-register')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-form').style.display = 'none';
            document.getElementById('register-form').style.display = 'block';
        });

        document.getElementById('show-login')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-form').style.display = 'block';
            document.getElementById('register-form').style.display = 'none';
        });

        // Demo account buttons
        document.querySelectorAll('.demo-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const email = e.currentTarget.getAttribute('data-email');
                const password = e.currentTarget.getAttribute('data-password');
                document.getElementById('login-email').value = email;
                document.getElementById('login-password').value = password;
            });
        });

        // Logout
        document.getElementById('logout-btn')?.addEventListener('click', () => this.handleLogout());
    }

    showAuthScreen() {
        document.getElementById('auth-section').style.display = 'flex';
        document.getElementById('main-app').style.display = 'none';
    }

    showMainApp() {
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
        this.setupNavigation();
        this.updateUserInfo();
        this.renderDashboard();
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const result = authManager.login(email, password);

        if (result.success) {
            this.showMainApp();
        } else {
            alert(result.message || 'Login failed. Please try again.');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const role = document.getElementById('register-role').value;

        if (!role) {
            alert('Please select a role');
            return;
        }

        const result = authManager.register(name, email, password, role);

        if (result.success) {
            this.showMainApp();
        } else {
            alert(result.message || 'Registration failed. Please try again.');
        }
    }

    handleLogout() {
        authManager.logout();
        this.showAuthScreen();
    }

    updateUserInfo() {
        const user = authManager.getCurrentUser();
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-role').textContent = authManager.getRoleDisplayName(user.role);
    }

    setupNavigation() {
        const user = authManager.getCurrentUser();
        const navMenu = document.getElementById('nav-menu');

        let navItems = [];

        // Common navigation items
        navItems.push({ name: 'Dashboard', icon: 'fa-home', view: 'dashboard' });
        navItems.push({ name: 'Explore Monuments', icon: 'fa-landmark', view: 'monuments' });
        navItems.push({ name: 'Virtual Tours', icon: 'fa-vr-cardboard', view: 'tours' });
        navItems.push({ name: 'Cultural Library', icon: 'fa-book', view: 'library' });
        navItems.push({ name: 'Discussions', icon: 'fa-comments', view: 'discussions' });
        navItems.push({ name: 'Quizzes', icon: 'fa-question-circle', view: 'quizzes' });

        // Role-specific items
        if (user.role === 'admin') {
            navItems.push({ name: 'Admin Panel', icon: 'fa-user-shield', view: 'admin' });
        }

        if (user.role === 'creator' || user.role === 'admin') {
            navItems.push({ name: 'Content Management', icon: 'fa-edit', view: 'content-management' });
        }

        if (user.role === 'guide' || user.role === 'admin') {
            navItems.push({ name: 'Tour Management', icon: 'fa-map-marked-alt', view: 'tour-management' });
        }

        navMenu.innerHTML = navItems.map(item => `
            <a class="nav-link ${item.view === this.currentView ? 'active' : ''}" data-view="${item.view}">
                <i class="fas ${item.icon}"></i> ${item.name}
            </a>
        `).join('');

        // Add click listeners
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const view = e.currentTarget.getAttribute('data-view');
                this.navigateTo(view);
            });
        });
    }

    navigateTo(view) {
        this.currentView = view;

        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-view') === view) {
                link.classList.add('active');
            }
        });

        // Render appropriate view
        switch (view) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'monuments':
                this.renderMonuments();
                break;
            case 'tours':
                this.renderVirtualTours();
                break;
            case 'library':
                this.renderLibrary();
                break;
            case 'discussions':
                this.renderDiscussions();
                break;
            case 'quizzes':
                this.renderQuizzes();
                break;
            case 'admin':
                this.renderAdminPanel();
                break;
            case 'content-management':
                this.renderContentManagement();
                break;
            case 'tour-management':
                this.renderTourManagement();
                break;
            default:
                this.renderDashboard();
        }
    }

    renderDashboard() {
        const user = authManager.getCurrentUser();
        const stats = API.getStats();
        const contentArea = document.getElementById('content-area');

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">
                        <i class="fas fa-home"></i>
                        Welcome, ${user.name}!
                    </h2>
                </div>
                <p>Explore India's rich cultural heritage through our interactive platform.</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card orange">
                    <i class="fas fa-landmark"></i>
                    <div class="stat-value">${stats.totalMonuments}</div>
                    <div class="stat-label">Monuments</div>
                </div>
                <div class="stat-card green">
                    <i class="fas fa-vr-cardboard"></i>
                    <div class="stat-value">${stats.totalTours}</div>
                    <div class="stat-label">Virtual Tours</div>
                </div>
                <div class="stat-card blue">
                    <i class="fas fa-book"></i>
                    <div class="stat-value">${stats.totalContent}</div>
                    <div class="stat-label">Articles</div>
                </div>
                <div class="stat-card orange">
                    <i class="fas fa-comments"></i>
                    <div class="stat-value">${stats.totalDiscussions}</div>
                    <div class="stat-label">Discussions</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-star"></i> Featured Monuments</h3>
                </div>
                <div class="grid-3" id="featured-monuments"></div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-fire"></i> Recent Discussions</h3>
                </div>
                <div id="recent-discussions"></div>
            </div>
        `;

        // Render featured monuments
        const monuments = API.getMonuments().slice(0, 3);
        this.renderMonumentGrid('featured-monuments', monuments);

        // Render recent discussions
        const discussions = API.getDiscussions().slice(0, 3);
        this.renderDiscussionList('recent-discussions', discussions);
    }

    renderMonuments() {
        const contentArea = document.getElementById('content-area');

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-landmark"></i> Explore Indian Monuments</h2>
                </div>
            </div>

            <div class="search-section">
                <div class="search-bar">
                    <input type="text" class="search-input" id="monument-search" placeholder="Search monuments...">
                    <button class="btn btn-primary" id="search-btn"><i class="fas fa-search"></i> Search</button>
                </div>
                <div class="filter-buttons">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="Monument">Monuments</button>
                    <button class="filter-btn" data-filter="Fort">Forts</button>
                    <button class="filter-btn" data-filter="Palace">Palaces</button>
                    <button class="filter-btn" data-filter="Temple">Temples</button>
                </div>
            </div>

            <div class="grid-3" id="monuments-grid"></div>
        `;

        this.renderAllMonuments();

        // Search functionality
        document.getElementById('monument-search').addEventListener('input', (e) => {
            this.filterMonuments({ search: e.target.value });
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const filter = e.target.getAttribute('data-filter');
                this.filterMonuments({ category: filter === 'all' ? null : filter });
            });
        });
    }

    renderAllMonuments() {
        const monuments = API.getMonuments();
        this.renderMonumentGrid('monuments-grid', monuments);
    }

    filterMonuments(filter) {
        const monuments = API.getMonuments(filter);
        this.renderMonumentGrid('monuments-grid', monuments);
    }

    renderMonumentGrid(containerId, monuments) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (monuments.length === 0) {
            container.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>No monuments found</p></div>';
            return;
        }

        container.innerHTML = monuments.map(monument => `
            <div class="monument-card" data-id="${monument.id}">
                <img src="${monument.image}" alt="${monument.name}" class="monument-image" onerror="this.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'">
                <div class="monument-content">
                    <h3 class="monument-title">${monument.name}</h3>
                    <p class="monument-location"><i class="fas fa-map-marker-alt"></i> ${monument.location}</p>
                    <p class="monument-description">${monument.description.substring(0, 120)}...</p>
                    <div class="monument-tags">
                        ${monument.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');

        // Add click listeners
        container.querySelectorAll('.monument-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.showMonumentDetail(id);
            });
        });
    }

    showMonumentDetail(id) {
        const monument = API.getMonumentById(id);
        if (!monument) return;

        const modal = this.createModal(`
            <div class="modal-header">
                <h2>${monument.name}</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <img src="${monument.image}" alt="${monument.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;" onerror="this.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'">

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-map-marker-alt"></i> Location</h3>
                    <p>${monument.location}, ${monument.state}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-history"></i> Historical Period</h3>
                    <p>${monument.period} (${monument.yearBuilt})</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-info-circle"></i> About</h3>
                    <p>${monument.longDescription}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-star"></i> Significance</h3>
                    <p>${monument.significance}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-user"></i> Architect</h3>
                    <p>${monument.architect}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-ticket-alt"></i> Tourist Information</h3>
                    <p><strong>Best Time to Visit:</strong> ${monument.touristInfo.bestTime}</p>
                    <p><strong>Timings:</strong> ${monument.touristInfo.timings}</p>
                    <p><strong>Entry Fee:</strong> ${monument.touristInfo.entryFee}</p>
                </div>

                <div style="margin-bottom: 20px;">
                    <h3><i class="fas fa-tags"></i> Tags</h3>
                    <div class="monument-tags">
                        ${monument.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>

                <button class="btn btn-primary" onclick="app.startVirtualTour(${monument.id})">
                    <i class="fas fa-vr-cardboard"></i> Start Virtual Tour
                </button>
            </div>
        `);

        this.showModal(modal);
    }

    renderVirtualTours() {
        const contentArea = document.getElementById('content-area');
        const tours = API.getVirtualTours();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-vr-cardboard"></i> Virtual Tours</h2>
                </div>
                <p>Experience India's heritage from anywhere in the world with our immersive virtual tours.</p>
            </div>

            <div class="grid-2" id="tours-grid"></div>
        `;

        const toursGrid = document.getElementById('tours-grid');
        toursGrid.innerHTML = tours.map(tour => `
            <div class="card" style="cursor: pointer;" data-tour-id="${tour.id}">
                <img src="${tour.scenes[0].image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 15px;" onerror="this.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'">
                <h3>${tour.monumentName}</h3>
                <p style="color: #666; margin: 10px 0;">
                    <i class="fas fa-user"></i> Guide: ${tour.guide}<br>
                    <i class="fas fa-clock"></i> Duration: ${tour.duration}<br>
                    <i class="fas fa-star"></i> Rating: ${tour.rating}/5
                </p>
                <button class="btn btn-primary" style="width: 100%;">
                    <i class="fas fa-play"></i> Start Tour
                </button>
            </div>
        `).join('');

        // Add click listeners
        toursGrid.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', (e) => {
                const tourId = parseInt(e.currentTarget.getAttribute('data-tour-id'));
                this.startVirtualTour(tourId);
            });
        });
    }

    startVirtualTour(tourId) {
        const tour = API.getVirtualTourById(tourId);
        if (!tour) {
            // Try to find by monument ID
            const tours = API.getVirtualTours();
            const foundTour = tours.find(t => t.monumentId === tourId);
            if (foundTour) {
                this.currentTour = foundTour;
            } else {
                alert('Virtual tour not available for this monument yet.');
                return;
            }
        } else {
            this.currentTour = tour;
        }

        this.currentTourScene = 0;
        this.renderTourViewer();
    }

    renderTourViewer() {
        if (!this.currentTour) return;

        const scene = this.currentTour.scenes[this.currentTourScene];
        const totalScenes = this.currentTour.scenes.length;

        const modal = this.createModal(`
            <div class="modal-header">
                <div>
                    <h2>${this.currentTour.monumentName} - Virtual Tour</h2>
                    <p style="color: #666; margin: 5px 0;">Scene ${this.currentTourScene + 1} of ${totalScenes}: ${scene.name}</p>
                </div>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="tour-viewer">
                    <img src="${scene.image}" class="tour-image" onerror="this.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'">
                    ${scene.hotspots.map((hotspot, i) => `
                        <div class="hotspot" style="left: ${hotspot.x}%; top: ${hotspot.y}%;" data-hotspot="${i}">
                            <i class="fas fa-info"></i>
                        </div>
                    `).join('')}
                    <div class="tour-controls">
                        <button class="tour-control-btn" id="prev-scene" ${this.currentTourScene === 0 ? 'disabled' : ''}>
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="tour-control-btn" id="info-btn">
                            <i class="fas fa-info-circle"></i>
                        </button>
                        <button class="tour-control-btn" id="next-scene" ${this.currentTourScene === totalScenes - 1 ? 'disabled' : ''}>
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>

                <div style="margin-top: 20px;">
                    <h3>${scene.name}</h3>
                    <p>${scene.description}</p>
                </div>

                <div id="hotspot-info" style="margin-top: 20px; display: none;"></div>
            </div>
        `);

        this.showModal(modal);

        // Add event listeners
        document.getElementById('prev-scene')?.addEventListener('click', () => {
            this.currentTourScene--;
            this.renderTourViewer();
        });

        document.getElementById('next-scene')?.addEventListener('click', () => {
            this.currentTourScene++;
            this.renderTourViewer();
        });

        document.querySelectorAll('.hotspot').forEach(hotspot => {
            hotspot.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.getAttribute('data-hotspot'));
                const info = scene.hotspots[index];
                const infoDiv = document.getElementById('hotspot-info');
                infoDiv.style.display = 'block';
                infoDiv.innerHTML = `
                    <div class="card">
                        <h4><i class="fas fa-map-pin"></i> ${info.title}</h4>
                        <p>${info.info}</p>
                    </div>
                `;
            });
        });
    }

    renderLibrary() {
        const contentArea = document.getElementById('content-area');
        const content = API.getCulturalContent();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-book"></i> Cultural Library</h2>
                </div>
                <p>Discover articles and resources about Indian culture, traditions, and heritage.</p>
            </div>

            <div class="grid-2" id="library-grid"></div>
        `;

        const libraryGrid = document.getElementById('library-grid');
        libraryGrid.innerHTML = content.map(item => `
            <div class="card">
                <img src="${item.image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 15px;" onerror="this.style.background='linear-gradient(135deg, var(--primary-color), var(--secondary-color))'">
                <div class="monument-tags" style="margin-bottom: 10px;">
                    <span class="tag">${item.category}</span>
                </div>
                <h3>${item.title}</h3>
                <p style="color: #666; margin: 10px 0;">${item.description}</p>
                <p style="line-height: 1.6;">${item.content}</p>
                <div class="monument-tags" style="margin-top: 15px;">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    renderDiscussions() {
        const contentArea = document.getElementById('content-area');
        const discussions = API.getDiscussions();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-comments"></i> Community Discussions</h2>
                    ${authManager.isAuthenticated() ? '<button class="btn btn-primary" id="new-discussion-btn"><i class="fas fa-plus"></i> New Discussion</button>' : ''}
                </div>
            </div>

            <div id="discussions-list"></div>
        `;

        this.renderDiscussionList('discussions-list', discussions);

        // New discussion button
        document.getElementById('new-discussion-btn')?.addEventListener('click', () => {
            this.showNewDiscussionForm();
        });
    }

    renderDiscussionList(containerId, discussions) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (discussions.length === 0) {
            container.innerHTML = '<div class="empty-state"><i class="fas fa-comments"></i><p>No discussions yet. Start the conversation!</p></div>';
            return;
        }

        container.innerHTML = discussions.map(discussion => `
            <div class="discussion-thread">
                <div class="discussion-header">
                    <div class="discussion-author">
                        <div class="author-avatar">${discussion.author.charAt(0)}</div>
                        <div>
                            <strong>${discussion.author}</strong>
                            <div style="color: #999; font-size: 12px;">${authManager.getRoleDisplayName(discussion.authorRole)} • ${discussion.timestamp}</div>
                        </div>
                    </div>
                    <span class="tag">${discussion.category}</span>
                </div>
                <h3 style="margin-bottom: 10px;">${discussion.title}</h3>
                <p class="discussion-content">${discussion.content}</p>
                <div class="discussion-footer">
                    <span class="discussion-action"><i class="fas fa-thumbs-up"></i> ${discussion.likes} likes</span>
                    <span class="discussion-action"><i class="fas fa-comment"></i> ${discussion.replies} replies</span>
                    <span class="discussion-action"><i class="fas fa-share"></i> Share</span>
                </div>
            </div>
        `).join('');
    }

    showNewDiscussionForm() {
        const modal = this.createModal(`
            <div class="modal-header">
                <h2>Start a New Discussion</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <form id="new-discussion-form">
                    <div class="form-group">
                        <label>Category</label>
                        <select id="discussion-category" required>
                            <option value="Monuments">Monuments</option>
                            <option value="Culture">Culture</option>
                            <option value="Travel">Travel</option>
                            <option value="Conservation">Conservation</option>
                            <option value="Education">Education</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Title</label>
                        <input type="text" id="discussion-title" required placeholder="Enter discussion title">
                    </div>
                    <div class="form-group">
                        <label>Content</label>
                        <textarea id="discussion-content" rows="6" required placeholder="Share your thoughts..."></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Post Discussion</button>
                </form>
            </div>
        `);

        this.showModal(modal);

        document.getElementById('new-discussion-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const user = authManager.getCurrentUser();
            const newDiscussion = {
                title: document.getElementById('discussion-title').value,
                content: document.getElementById('discussion-content').value,
                category: document.getElementById('discussion-category').value,
                author: user.name,
                authorRole: user.role
            };
            API.addDiscussion(newDiscussion);
            this.closeModal();
            this.renderDiscussions();
        });
    }

    renderQuizzes() {
        const contentArea = document.getElementById('content-area');
        const quizzes = API.getQuizzes();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-question-circle"></i> Test Your Knowledge</h2>
                </div>
                <p>Challenge yourself with quizzes about Indian culture and heritage!</p>
            </div>

            <div class="grid-2" id="quizzes-grid"></div>
        `;

        const quizzesGrid = document.getElementById('quizzes-grid');
        quizzesGrid.innerHTML = quizzes.map(quiz => `
            <div class="card" style="cursor: pointer;" data-quiz-id="${quiz.id}">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <h3>${quiz.title}</h3>
                    <span class="tag">${quiz.difficulty}</span>
                </div>
                <p style="color: #666; margin-bottom: 15px;">
                    <i class="fas fa-tag"></i> ${quiz.category}<br>
                    <i class="fas fa-list"></i> ${quiz.questions.length} Questions
                </p>
                <button class="btn btn-primary" style="width: 100%;">
                    <i class="fas fa-play"></i> Start Quiz
                </button>
            </div>
        `).join('');

        // Add click listeners
        quizzesGrid.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', (e) => {
                const quizId = parseInt(e.currentTarget.getAttribute('data-quiz-id'));
                this.startQuiz(quizId);
            });
        });
    }

    startQuiz(quizId) {
        this.currentQuiz = API.getQuizById(quizId);
        this.currentQuizQuestion = 0;
        this.quizAnswers = [];
        this.renderQuizQuestion();
    }

    renderQuizQuestion() {
        if (!this.currentQuiz) return;

        const question = this.currentQuiz.questions[this.currentQuizQuestion];
        const totalQuestions = this.currentQuiz.questions.length;

        const modal = this.createModal(`
            <div class="modal-header">
                <div>
                    <h2>${this.currentQuiz.title}</h2>
                    <p style="color: #666; margin: 5px 0;">Question ${this.currentQuizQuestion + 1} of ${totalQuestions}</p>
                </div>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="quiz-container">
                    <div class="question-card">
                        <div class="question-number">Question ${this.currentQuizQuestion + 1}</div>
                        <h3 class="question-text">${question.question}</h3>
                        <div id="answer-options">
                            ${question.options.map((option, index) => `
                                <div class="answer-option" data-answer="${index}">
                                    ${option}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <button class="btn btn-primary" id="submit-answer" style="width: 100%; margin-top: 20px;" disabled>
                        Submit Answer
                    </button>
                </div>
            </div>
        `);

        this.showModal(modal);

        let selectedAnswer = null;

        // Answer selection
        document.querySelectorAll('.answer-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.answer-option').forEach(o => o.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                selectedAnswer = parseInt(e.currentTarget.getAttribute('data-answer'));
                document.getElementById('submit-answer').disabled = false;
            });
        });

        // Submit answer
        document.getElementById('submit-answer').addEventListener('click', () => {
            if (selectedAnswer === null) return;

            this.quizAnswers.push(selectedAnswer);

            // Show correct/incorrect
            const options = document.querySelectorAll('.answer-option');
            options.forEach((option, index) => {
                if (index === question.correctAnswer) {
                    option.classList.add('correct');
                } else if (index === selectedAnswer && selectedAnswer !== question.correctAnswer) {
                    option.classList.add('incorrect');
                }
            });

            // Show explanation
            const submitBtn = document.getElementById('submit-answer');
            const explanationDiv = document.createElement('div');
            explanationDiv.className = 'card';
            explanationDiv.style.marginTop = '20px';
            explanationDiv.innerHTML = `
                <h4><i class="fas fa-lightbulb"></i> Explanation</h4>
                <p>${question.explanation}</p>
            `;
            document.querySelector('.quiz-container').appendChild(explanationDiv);

            if (this.currentQuizQuestion < totalQuestions - 1) {
                submitBtn.textContent = 'Next Question';
                submitBtn.onclick = () => {
                    this.currentQuizQuestion++;
                    this.renderQuizQuestion();
                };
            } else {
                submitBtn.textContent = 'View Results';
                submitBtn.onclick = () => this.showQuizResults();
            }
        });
    }

    showQuizResults() {
        let correctAnswers = 0;
        this.currentQuiz.questions.forEach((question, index) => {
            if (this.quizAnswers[index] === question.correctAnswer) {
                correctAnswers++;
            }
        });

        const totalQuestions = this.currentQuiz.questions.length;
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);

        const modal = this.createModal(`
            <div class="modal-header">
                <h2>Quiz Results</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <div class="quiz-result">
                    <div class="quiz-score">${percentage}%</div>
                    <h2>You scored ${correctAnswers} out of ${totalQuestions}</h2>
                    <p style="color: #666; margin: 20px 0;">
                        ${percentage >= 80 ? 'Excellent! You have great knowledge of Indian heritage!' :
                          percentage >= 60 ? 'Good job! Keep learning more about Indian culture.' :
                          'Keep exploring! There\'s so much to learn about Indian heritage.'}
                    </p>
                    <button class="btn btn-primary" onclick="app.renderQuizzes(); app.closeModal();">
                        Try Another Quiz
                    </button>
                </div>
            </div>
        `);

        this.showModal(modal);
    }

    renderAdminPanel() {
        if (!authManager.hasPermission('canAccessAll')) {
            alert('Access denied');
            this.navigateTo('dashboard');
            return;
        }

        const contentArea = document.getElementById('content-area');
        const stats = API.getStats();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-user-shield"></i> Admin Panel</h2>
                </div>
            </div>

            <div class="stats-grid">
                <div class="stat-card orange">
                    <i class="fas fa-users"></i>
                    <div class="stat-value">${stats.totalUsers}</div>
                    <div class="stat-label">Total Users</div>
                </div>
                <div class="stat-card green">
                    <i class="fas fa-landmark"></i>
                    <div class="stat-value">${stats.totalMonuments}</div>
                    <div class="stat-label">Monuments</div>
                </div>
                <div class="stat-card blue">
                    <i class="fas fa-comments"></i>
                    <div class="stat-value">${stats.totalDiscussions}</div>
                    <div class="stat-label">Discussions</div>
                </div>
                <div class="stat-card orange">
                    <i class="fas fa-vr-cardboard"></i>
                    <div class="stat-value">${stats.totalTours}</div>
                    <div class="stat-label">Virtual Tours</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-users"></i> User Management</h3>
                </div>
                <table id="users-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="users-tbody"></tbody>
                </table>
            </div>
        `;

        this.renderUsersTable();
    }

    renderUsersTable() {
        const tbody = document.getElementById('users-tbody');
        if (!tbody) return;

        tbody.innerHTML = MockAPI.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="tag">${authManager.getRoleDisplayName(user.role)}</span></td>
                <td>
                    <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    renderContentManagement() {
        if (!authManager.hasPermission('canManageContent')) {
            alert('Access denied');
            this.navigateTo('dashboard');
            return;
        }

        const contentArea = document.getElementById('content-area');

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-edit"></i> Content Management</h2>
                    <button class="btn btn-primary" id="add-monument-btn"><i class="fas fa-plus"></i> Add Monument</button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title"><i class="fas fa-landmark"></i> Monuments</h3>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="monuments-tbody"></tbody>
                </table>
            </div>
        `;

        this.renderMonumentsTable();

        document.getElementById('add-monument-btn')?.addEventListener('click', () => {
            this.showAddMonumentForm();
        });
    }

    renderMonumentsTable() {
        const tbody = document.getElementById('monuments-tbody');
        if (!tbody) return;

        const monuments = API.getMonuments();
        tbody.innerHTML = monuments.map(monument => `
            <tr>
                <td>${monument.id}</td>
                <td>${monument.name}</td>
                <td>${monument.location}</td>
                <td><span class="tag">${monument.category}</span></td>
                <td>
                    <button class="action-btn edit" data-id="${monument.id}"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" data-id="${monument.id}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');

        // Add delete listeners
        tbody.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                if (confirm('Are you sure you want to delete this monument?')) {
                    API.deleteMonument(id);
                    this.renderMonumentsTable();
                }
            });
        });
    }

    showAddMonumentForm() {
        const modal = this.createModal(`
            <div class="modal-header">
                <h2>Add New Monument</h2>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <form id="add-monument-form">
                    <div class="form-group">
                        <label>Monument Name</label>
                        <input type="text" id="monument-name" required>
                    </div>
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" id="monument-location" required>
                    </div>
                    <div class="form-group">
                        <label>State</label>
                        <input type="text" id="monument-state" required>
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <select id="monument-category" required>
                            <option value="Monument">Monument</option>
                            <option value="Fort">Fort</option>
                            <option value="Palace">Palace</option>
                            <option value="Temple">Temple</option>
                            <option value="Memorial">Memorial</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Period</label>
                        <input type="text" id="monument-period" required>
                    </div>
                    <div class="form-group">
                        <label>Year Built</label>
                        <input type="text" id="monument-year" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="monument-description" rows="4" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Image URL</label>
                        <input type="url" id="monument-image" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Monument</button>
                </form>
            </div>
        `);

        this.showModal(modal);

        document.getElementById('add-monument-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newMonument = {
                name: document.getElementById('monument-name').value,
                location: document.getElementById('monument-location').value,
                state: document.getElementById('monument-state').value,
                category: document.getElementById('monument-category').value,
                period: document.getElementById('monument-period').value,
                yearBuilt: document.getElementById('monument-year').value,
                description: document.getElementById('monument-description').value,
                longDescription: document.getElementById('monument-description').value,
                image: document.getElementById('monument-image').value,
                tags: [],
                significance: '',
                architect: '',
                touristInfo: {
                    bestTime: '',
                    timings: '',
                    entryFee: ''
                }
            };
            API.addMonument(newMonument);
            this.closeModal();
            this.renderMonumentsTable();
        });
    }

    renderTourManagement() {
        if (!authManager.hasPermission('canManageTours')) {
            alert('Access denied');
            this.navigateTo('dashboard');
            return;
        }

        const contentArea = document.getElementById('content-area');
        const tours = API.getVirtualTours();

        contentArea.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title"><i class="fas fa-map-marked-alt"></i> Tour Management</h2>
                    <button class="btn btn-primary"><i class="fas fa-plus"></i> Create New Tour</button>
                </div>
            </div>

            <div class="card">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Monument</th>
                            <th>Guide</th>
                            <th>Duration</th>
                            <th>Rating</th>
                            <th>Scenes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tours.map(tour => `
                            <tr>
                                <td>${tour.id}</td>
                                <td>${tour.monumentName}</td>
                                <td>${tour.guide}</td>
                                <td>${tour.duration}</td>
                                <td>${tour.rating}/5</td>
                                <td>${tour.scenes.length}</td>
                                <td>
                                    <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                                    <button class="action-btn delete"><i class="fas fa-trash"></i></button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Modal utilities
    createModal(content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `<div class="modal-content">${content}</div>`;
        return modal;
    }

    showModal(modal) {
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('active'), 10);

        // Close modal on X click
        modal.querySelector('.modal-close')?.addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    closeModal() {
        const modal = document.querySelector('.modal.active');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        }
    }
}

// Initialize the app
const app = new HeritageApp();
