const levels = [
            {
                id: 1,
                title: "Web Reconnaissance",
                difficulty: "easy",
                points: 100,
                description: "Your first task is to discover hidden information on a website. Examine the page source carefully.",
                flag: "CTF{welcome_to_cybertrial}",
            },
            {
                id: 2,
                title: "Basic Cryptography",
                difficulty: "easy",
                points: 150,
                description: "Check this suspicious looking PowerShell script, maybe you will find something interesting.<br><br><a href='Files/PowerShell_Script.txt' target='_blank' style='color: #64ffda; text-decoration: underline;'>🔗 Open Challenge File</a>",
                flag: "CTF{base64_is_easy}",
            },
            {
                id: 3,
                title: "Encoded Message",
                difficulty: "easy",
                points: 150,
                description: "We got sent this message 13 times, do you know what it could possibly mean? <br><br> PGS{plore_gevny_ebg13}",
                flag: "CTF{cyber_trial_rot13}",
            },
            {
                id: 4,
                title: "Metadata Extraction",
                difficulty: "medium",
                points: 200,
                description: "Can you find who took this photo of my cat? <br><br><a href='Files/Muka.jpg' download style='color: #64ffda; text-decoration: underline;'>📥 Download Image File</a>",
                flag: "CTF{Arthur_Doyle}",
            },
            {
                id: 5,
                title: "Robots Invasion",
                difficulty: "medium",
                points: 250,
                description: "Before interacting with the site, review what automated visitors are told to avoid. Sometimes the easiest paths are the ones nobody bothered to secure.",
                flag: "CTF{Robots_are_cool}",
            },
            {
                id: 6,
                title: "Recognize your Worth",
                difficulty: "hard",
                points: 350,
                description: "During analysis of a leaked configuration file, you discover stored credentials. The values are not encrypted, but they are not immediately readable either. Identify what you are looking at before attempting anything else. In the flag only include the type in lower case, separate them using _ . <br><br><a href='Files/config_dump.txt' target='_blank' style='color: #64ffda; text-decoration: underline;'>🔗 Open Challenge Page</a>",
                flag: "CTF{md5_md5_bcrypt}",
            },
            {
                id: 7,
                title: "Using your Knowledge",
                difficulty: "medium",
                points: 300,
                description: "Since you know how to identify some hash types, but can you decrypt them? <br> 5f4dcc3b5aa765d61d8327deb882cf99 ",
                flag: "CTF{password}",
            },
            {
                id: 8,
                title: "Sound Analysis",
                difficulty: "medium",
                points: 250,
                description: "Examine these wonderful sounds, nothing can be hidden there, right?<br><br><a href='Files/morsecode.wav' target='_blank' style='color: #64ffda; text-decoration: underline;'>🔗 Open Sound File</a>",
                flag: "CTF{beep_beep_bop}",
            },
            {
                id: 9,
                title: "SQL Injection Challenge",
                difficulty: "hard",
                points: 400,
                description: "A simple login page has been set up below. The admin username is 'admin'. Can you bypass the authentication using SQL injection?",
                flag: "CTF{sql_injection_bypassed}",
                isSQL: true
            },
            {
                id: 10,
                title: "Developer Console Challenge",
                difficulty: "easy",
                points: 100,
                description: "The final flag is hidden in the application logs. Open your browser's Developer Tools (F12) and check the Console tab to find it.",
                flag: "CTF{I_play_console}",
            }
        ];

        let completedLevels = [];
        let earnedPoints = 0;
        let hasRegistered = false;
        let playerName = '';

        // Log the flag for level 10 when page loads
        console.log('%c[INFO] Application initialized', 'color: #00aaff');
        console.log('%c[DEBUG] Loading configuration...', 'color: #00ff00');
        console.log('%c[WARN] Deprecated API detected', 'color: #ffaa00');
        console.log('%c[DEBUG] Database connection established', 'color: #00ff00');
        console.log('%c[DEBUG] Flag verification: CTF{I_play_console}', 'color: #00ff00');
        console.log('%c[INFO] System ready', 'color: #00aaff');

        function init() {
            loadProgress();
            renderLevels();
            updateStats();
            displayPlayerName();
        }

        function renderLevels() {
            const container = document.getElementById('levelsContainer');
            container.innerHTML = '';

            levels.forEach(function(level) {
                const isCompleted = completedLevels.includes(level.id);
                const card = document.createElement('div');
                card.className = 'level-card';
                card.style.animationDelay = level.id * 0.05 + 's';

                const numberContent = isCompleted ? '✓' : level.id;

                let contentHTML = '';
                if (level.isSQL) {
                    contentHTML = '<div class="level-body">' +
                        '<div class="description">' + level.description + '</div>' +
                        '<div class="sql-hint">💡 <strong>Hint:</strong> Try using SQL comments (--) or logic operators (OR) to bypass the password check</div>' +
                        '<div class="login-box">' +
                            '<h4>🔐 Admin Login</h4>' +
                            '<label>Username:</label>' +
                            '<input type="text" id="sql-username-' + level.id + '" placeholder="admin">' +
                            '<label>Password:</label>' +
                            '<input type="password" id="sql-password-' + level.id + '" placeholder="Enter password">' +
                            '<button class="btn btn-submit" onclick="attemptSQLLogin(' + level.id + ')" style="width: 100%; margin-top: 15px;">Login</button>' +
                            '<div class="feedback" id="sql-feedback-' + level.id + '">' +
                                '<span id="sql-feedback-text-' + level.id + '"></span>' +
                            '</div>' +
                        '</div>' +
                        '<div class="answer-section">' +
                            '<label style="color: #8892b0; margin-bottom: 10px; display: block; margin-top: 20px;">After successful bypass, submit the flag:</label>' +
                            '<div class="input-group">' +
                                '<input type="text" id="input-' + level.id + '" placeholder="CTF{your_flag_here}" ' + (isCompleted ? 'disabled' : '') + '>' +
                                '<button class="btn btn-submit" onclick="checkAnswer(' + level.id + ')" ' + (isCompleted ? 'disabled' : '') + '>' +
                                    (isCompleted ? 'Completed ✓' : 'Submit') +
                                '</button>' +
                            '</div>' +
                            '<div class="feedback" id="feedback-' + level.id + '">' +
                                '<span id="feedback-text-' + level.id + '"></span>' +
                            '</div>' +
                        '</div>' +
                    '</div>';
                } else {
                    contentHTML = '<div class="level-body">' +
                        '<div class="description">' + level.description + '</div>' +
                        '<div class="answer-section">' +
                            '<label style="color: #8892b0; margin-bottom: 10px; display: block;">Submit your flag:</label>' +
                            '<div class="input-group">' +
                                '<input type="text" id="input-' + level.id + '" placeholder="CTF{your_flag_here}" ' + (isCompleted ? 'disabled' : '') + '>' +
                                '<button class="btn btn-submit" onclick="checkAnswer(' + level.id + ')" ' + (isCompleted ? 'disabled' : '') + '>' +
                                    (isCompleted ? 'Completed ✓' : 'Submit') +
                                '</button>' +
                            '</div>' +
                            '<div class="feedback" id="feedback-' + level.id + '">' +
                                '<span id="feedback-text-' + level.id + '"></span>' +
                            '</div>' +
                        '</div>' +
                    '</div>';
                }

                card.innerHTML = 
                    '<div class="level-header" onclick="toggleLevel(' + level.id + ')">' +
                        '<div class="level-info">' +
                            '<div class="level-number ' + (isCompleted ? 'completed' : '') + '">' +
                                numberContent +
                            '</div>' +
                            '<div class="level-details">' +
                                '<h3>' + level.title + '</h3>' +
                                '<div class="level-meta">' +
                                    '<span class="badge ' + level.difficulty + '">' + level.difficulty.toUpperCase() + '</span>' +
                                    '<span class="points">' + level.points + ' pts</span>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="expand-icon" id="icon-' + level.id + '">▼</div>' +
                    '</div>' +
                    '<div class="level-content" id="content-' + level.id + '">' +
                        contentHTML +
                    '</div>';

                container.appendChild(card);
            });
        }

        function toggleLevel(levelId) {
            const content = document.getElementById('content-' + levelId);
            const icon = document.getElementById('icon-' + levelId);
            
            content.classList.toggle('expanded');
            icon.classList.toggle('rotated');
        }

        function attemptSQLLogin(levelId) {
            const username = document.getElementById('sql-username-' + levelId).value;
            const password = document.getElementById('sql-password-' + levelId).value;
            const feedback = document.getElementById('sql-feedback-' + levelId);
            const feedbackText = document.getElementById('sql-feedback-text-' + levelId);

            feedback.classList.remove('success', 'error');

            // Basic SQL injection check
            const sqlPatterns = [
                /.*' OR '1'='1.*/i,
                /.*' OR 1=1.*/i,
                /.*admin'--/i,
                /.*admin' #/i,
                /.*' OR 'a'='a/i
            ];

            let isSQLInjection = false;
            for (let pattern of sqlPatterns) {
                if (pattern.test(username) || pattern.test(password)) {
                    isSQLInjection = true;
                    break;
                }
            }

            if (isSQLInjection) {
                feedback.classList.add('success', 'show');
                feedbackText.innerHTML = '✓ Authentication bypassed! You have successfully exploited SQL injection. Now submit the flag below. CTF{sql_injection_bypassed}';
            } else {
                feedback.classList.add('error', 'show');
                feedbackText.innerHTML = '✗ Access denied. Invalid credentials.';
                setTimeout(function() {
                    feedback.classList.remove('show');
                }, 3000);
            }
        }

        function checkAnswer(levelId) {
            const input = document.getElementById('input-' + levelId);
            const feedback = document.getElementById('feedback-' + levelId);
            const feedbackText = document.getElementById('feedback-text-' + levelId);
            const level = levels.find(function(l) { return l.id === levelId; });

            const userAnswer = input.value.trim();

            feedback.classList.remove('success', 'error');
            
            if (userAnswer === level.flag) {
                feedback.classList.add('success', 'show');
                feedbackText.innerHTML = '✓ Correct! Flag captured!';
                
                if (!completedLevels.includes(levelId)) {
                    completedLevels.push(levelId);
                    earnedPoints += level.points;
                    saveProgress();
                    
                    setTimeout(function() {
                        renderLevels();
                        updateStats();
                        checkAllCompleted();
                    }, 1500);
                }
            } else {
                feedback.classList.add('error', 'show');
                feedbackText.innerHTML = '✗ Incorrect flag. Try again!';
                
                setTimeout(function() {
                    feedback.classList.remove('show');
                }, 3000);
            }
        }

        function updateStats() {
            document.getElementById('completedCount').textContent = completedLevels.length + '/10';
            document.getElementById('totalPoints').textContent = earnedPoints + '/2250';
            document.getElementById('completedCount2').textContent = completedLevels.length + '/10';
            document.getElementById('totalPoints2').textContent = earnedPoints + '/2250';
        }

        function displayPlayerName() {
            if (playerName) {
                const display1 = document.getElementById('playerNameDisplay');
                const display2 = document.getElementById('playerNameDisplay2');
                
                if (display1 && display2) {
                    display1.innerHTML = playerName + ' <span class="completed-badge">COMPLETED</span>';
                    display2.innerHTML = playerName + ' <span class="completed-badge">COMPLETED</span>';
                    display1.style.display = 'block';
                    display2.style.display = 'block';
                }
            }
        }

        function showSection(sectionId) {
            const sections = document.querySelectorAll('.section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            sections.forEach(function(section) {
                section.classList.remove('active');
            });
            
            navLinks.forEach(function(link) {
                link.classList.remove('active');
            });
            
            document.getElementById(sectionId).classList.add('active');
            
            const linkMap = {
                'home': 0,
                'challenges': 1,
                'about': 2
            };
            navLinks[linkMap[sectionId]].classList.add('active');
        }

        function saveProgress() {
            const progress = {
                completed: completedLevels,
                points: earnedPoints,
                registered: hasRegistered,
                name: playerName
            };
            localStorage.setItem('cybertrialProgress', JSON.stringify(progress));
        }

        function loadProgress() {
            const saved = localStorage.getItem('cybertrialProgress');
            if (saved) {
                const progress = JSON.parse(saved);
                completedLevels = progress.completed || [];
                earnedPoints = progress.points || 0;
                hasRegistered = progress.registered || false;
                playerName = progress.name || '';
            }
        }

        function checkAllCompleted() {
            if (completedLevels.length === 10 && !hasRegistered) {
                document.getElementById('completionModal').classList.add('show');
            }
        }

        function closeModal() {
            document.getElementById('completionModal').classList.remove('show');
        }

        function registerPlayer() {
            const inputName = document.getElementById('playerName').value.trim();
            
            if (!inputName) {
                alert('Please enter your name!');
                return;
            }

            playerName = inputName;
            hasRegistered = true;
            saveProgress();
            
            closeModal();
            displayPlayerName();
        }


        init();
