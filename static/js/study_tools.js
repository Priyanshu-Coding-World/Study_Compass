/**
 * JavaScript for Study Tools functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // GPA Calculator
    initGpaCalculator();
    
    // Timetable Builder
    initTimetableBuilder();
    
    // Flashcard Generator
    initFlashcardGenerator();
    
    // Citation Generator
    initCitationGenerator();
});

/**
 * Initialize GPA Calculator
 */
function initGpaCalculator() {
    const gpaCalculatorForm = document.getElementById('gpaCalculatorForm');
    const addCourseBtn = document.getElementById('addCourseBtn');
    const calculateGpaBtn = document.getElementById('calculateGpaBtn');
    const courseList = document.getElementById('courseList');
    const gpaResult = document.getElementById('gpaResult');
    
    if (!gpaCalculatorForm) return;
    
    // Add new course row
    if (addCourseBtn) {
        addCourseBtn.addEventListener('click', function() {
            const courseRow = document.createElement('div');
            courseRow.className = 'row mb-3 course-row';
            courseRow.innerHTML = `
                <div class="col-md-5 mb-2 mb-md-0">
                    <input type="text" class="form-control course-name" placeholder="Course Name" required>
                </div>
                <div class="col-md-3 mb-2 mb-md-0">
                    <select class="form-select course-grade" required>
                        <option value="">Grade</option>
                        <option value="4.0">A (4.0)</option>
                        <option value="3.7">A- (3.7)</option>
                        <option value="3.3">B+ (3.3)</option>
                        <option value="3.0">B (3.0)</option>
                        <option value="2.7">B- (2.7)</option>
                        <option value="2.3">C+ (2.3)</option>
                        <option value="2.0">C (2.0)</option>
                        <option value="1.7">C- (1.7)</option>
                        <option value="1.3">D+ (1.3)</option>
                        <option value="1.0">D (1.0)</option>
                        <option value="0.0">F (0.0)</option>
                    </select>
                </div>
                <div class="col-md-3 mb-2 mb-md-0">
                    <input type="number" class="form-control course-credits" placeholder="Credits" min="0" step="0.5" required>
                </div>
                <div class="col-md-1">
                    <button type="button" class="btn btn-danger remove-course-btn">
                        <i class="fa fa-times"></i>
                    </button>
                </div>
            `;
            
            courseList.appendChild(courseRow);
            
            // Add event listener to the remove button
            const removeBtn = courseRow.querySelector('.remove-course-btn');
            removeBtn.addEventListener('click', function() {
                courseRow.remove();
            });
        });
    }
    
    // Calculate GPA
    if (calculateGpaBtn) {
        calculateGpaBtn.addEventListener('click', function() {
            const courseRows = document.querySelectorAll('.course-row');
            let totalPoints = 0;
            let totalCredits = 0;
            
            courseRows.forEach(row => {
                const grade = parseFloat(row.querySelector('.course-grade').value);
                const credits = parseFloat(row.querySelector('.course-credits').value);
                
                if (!isNaN(grade) && !isNaN(credits)) {
                    totalPoints += grade * credits;
                    totalCredits += credits;
                }
            });
            
            if (totalCredits > 0) {
                const gpa = totalPoints / totalCredits;
                gpaResult.innerHTML = `
                    <div class="alert alert-success">
                        <h4 class="alert-heading">Your GPA: ${gpa.toFixed(2)}</h4>
                        <p>Total Credits: ${totalCredits}</p>
                    </div>
                `;
            } else {
                gpaResult.innerHTML = `
                    <div class="alert alert-warning">
                        <h4 class="alert-heading">Cannot Calculate GPA</h4>
                        <p>Please add at least one course with valid grade and credits.</p>
                    </div>
                `;
            }
        });
    }
    
    // Add initial course row
    if (addCourseBtn && courseList.querySelectorAll('.course-row').length === 0) {
        addCourseBtn.click();
    }
}

/**
 * Initialize Timetable Builder
 */
function initTimetableBuilder() {
    const timetableForm = document.getElementById('timetableForm');
    const addEventBtn = document.getElementById('addEventBtn');
    const timetable = document.getElementById('timetable');
    const saveBtn = document.getElementById('saveTimetableBtn');
    const printBtn = document.getElementById('printTimetableBtn');
    
    if (!timetableForm) return;
    
    // Initialize timetable grid
    if (timetable) {
        createTimetableGrid();
    }
    
    // Add new event
    if (addEventBtn) {
        addEventBtn.addEventListener('click', function() {
            const eventModal = new bootstrap.Modal(document.getElementById('addEventModal'));
            eventModal.show();
        });
    }
    
    // Submit event form
    const eventForm = document.getElementById('eventForm');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const eventName = document.getElementById('eventName').value;
            const eventDay = document.getElementById('eventDay').value;
            const eventTime = document.getElementById('eventTime').value;
            const eventColor = document.getElementById('eventColor').value;
            
            // Add event to timetable
            addEventToTimetable(eventName, eventDay, eventTime, eventColor);
            
            // Close modal
            const eventModal = bootstrap.Modal.getInstance(document.getElementById('addEventModal'));
            eventModal.hide();
            
            // Reset form
            eventForm.reset();
        });
    }
    
    // Print timetable
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
    
    // Save timetable (localStorage)
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const timetableHtml = timetable.innerHTML;
            localStorage.setItem('savedTimetable', timetableHtml);
            
            // Show success message
            const saveMessage = document.createElement('div');
            saveMessage.className = 'alert alert-success mt-3';
            saveMessage.textContent = 'Timetable saved successfully!';
            timetable.parentNode.appendChild(saveMessage);
            
            // Remove message after 3 seconds
            setTimeout(() => {
                saveMessage.remove();
            }, 3000);
        });
    }
    
    // Load saved timetable
    if (timetable) {
        const savedTimetable = localStorage.getItem('savedTimetable');
        if (savedTimetable) {
            timetable.innerHTML = savedTimetable;
        }
    }
    
    // Helper function to create timetable grid
    function createTimetableGrid() {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const hours = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
        
        let tableHtml = `
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>Time</th>
                        ${days.map(day => `<th>${day}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
        `;
        
        hours.forEach(hour => {
            tableHtml += `
                <tr>
                    <td>${hour}</td>
                    ${days.map(day => `<td class="timetable-cell" data-day="${day}" data-time="${hour}"></td>`).join('')}
                </tr>
            `;
        });
        
        tableHtml += `
                </tbody>
            </table>
        `;
        
        timetable.innerHTML = tableHtml;
    }
    
    // Helper function to add event to timetable
    function addEventToTimetable(name, day, time, color) {
        const cell = document.querySelector(`.timetable-cell[data-day="${day}"][data-time="${time}"]`);
        
        if (cell) {
            const event = document.createElement('div');
            event.className = 'timetable-event';
            event.style.backgroundColor = color;
            event.textContent = name;
            
            // Add delete button
            const deleteBtn = document.createElement('span');
            deleteBtn.className = 'float-end text-white';
            deleteBtn.innerHTML = '&times;';
            deleteBtn.style.cursor = 'pointer';
            
            deleteBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                event.remove();
            });
            
            event.appendChild(deleteBtn);
            cell.appendChild(event);
        }
    }
}

/**
 * Initialize Flashcard Generator
 */
function initFlashcardGenerator() {
    const flashcardForm = document.getElementById('flashcardForm');
    const addFlashcardBtn = document.getElementById('addFlashcardBtn');
    const flashcardContainer = document.getElementById('flashcardContainer');
    const studyBtn = document.getElementById('studyFlashcardsBtn');
    
    if (!flashcardForm) return;
    
    let flashcards = [];
    
    // Add new flashcard input
    if (addFlashcardBtn) {
        addFlashcardBtn.addEventListener('click', function() {
            const flashcardRow = document.createElement('div');
            flashcardRow.className = 'row mb-3 flashcard-input-row';
            flashcardRow.innerHTML = `
                <div class="col-md-5 mb-2 mb-md-0">
                    <input type="text" class="form-control flashcard-front" placeholder="Question/Term" required>
                </div>
                <div class="col-md-6 mb-2 mb-md-0">
                    <input type="text" class="form-control flashcard-back" placeholder="Answer/Definition" required>
                </div>
                <div class="col-md-1">
                    <button type="button" class="btn btn-danger remove-flashcard-btn">
                        <i class="fa fa-times"></i>
                    </button>
                </div>
            `;
            
            flashcardForm.insertBefore(flashcardRow, addFlashcardBtn.parentNode);
            
            // Add event listener to the remove button
            const removeBtn = flashcardRow.querySelector('.remove-flashcard-btn');
            removeBtn.addEventListener('click', function() {
                flashcardRow.remove();
            });
        });
    }
    
    // Generate flashcards
    if (flashcardForm) {
        flashcardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get all flashcard inputs
            const frontInputs = document.querySelectorAll('.flashcard-front');
            const backInputs = document.querySelectorAll('.flashcard-back');
            
            // Clear previous flashcards
            flashcards = [];
            flashcardContainer.innerHTML = '';
            
            // Create flashcards
            for (let i = 0; i < frontInputs.length; i++) {
                const front = frontInputs[i].value.trim();
                const back = backInputs[i].value.trim();
                
                if (front && back) {
                    flashcards.push({ front, back });
                    
                    const flashcard = document.createElement('div');
                    flashcard.className = 'col-md-4 mb-4';
                    flashcard.innerHTML = `
                        <div class="flashcard" onclick="this.classList.toggle('flipped')">
                            <div class="flashcard-inner">
                                <div class="flashcard-front">
                                    <h4>${front}</h4>
                                </div>
                                <div class="flashcard-back">
                                    <p>${back}</p>
                                </div>
                            </div>
                        </div>
                    `;
                    
                    flashcardContainer.appendChild(flashcard);
                }
            }
            
            // Show study mode button if there are flashcards
            if (flashcards.length > 0 && studyBtn) {
                studyBtn.style.display = 'block';
            }
        });
    }
    
    // Study mode
    if (studyBtn) {
        studyBtn.addEventListener('click', function() {
            if (flashcards.length === 0) return;
            
            // Clear container
            flashcardContainer.innerHTML = '';
            
            // Create study mode UI
            const studyModeContainer = document.createElement('div');
            studyModeContainer.className = 'col-md-8 mx-auto';
            studyModeContainer.innerHTML = `
                <div class="card">
                    <div class="card-header d-flex justify-content-between align-items-center">
                        <h5 class="mb-0">Study Mode</h5>
                        <div>
                            <span id="flashcardCounter">1/${flashcards.length}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="flashcard study-flashcard" onclick="this.classList.toggle('flipped')">
                            <div class="flashcard-inner">
                                <div class="flashcard-front">
                                    <h3>${flashcards[0].front}</h3>
                                </div>
                                <div class="flashcard-back">
                                    <p>${flashcards[0].back}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="d-flex justify-content-between">
                            <button id="prevFlashcardBtn" class="btn btn-secondary" disabled>
                                <i class="fa fa-arrow-left"></i> Previous
                            </button>
                            <button id="exitStudyBtn" class="btn btn-danger">
                                Exit Study Mode
                            </button>
                            <button id="nextFlashcardBtn" class="btn btn-primary">
                                Next <i class="fa fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            flashcardContainer.appendChild(studyModeContainer);
            
            // Set up study mode functionality
            let currentCardIndex = 0;
            
            // Next button
            const nextBtn = document.getElementById('nextFlashcardBtn');
            const prevBtn = document.getElementById('prevFlashcardBtn');
            const counter = document.getElementById('flashcardCounter');
            const studyFlashcard = document.querySelector('.study-flashcard');
            const exitBtn = document.getElementById('exitStudyBtn');
            
            nextBtn.addEventListener('click', function() {
                if (currentCardIndex < flashcards.length - 1) {
                    currentCardIndex++;
                    updateStudyCard();
                }
            });
            
            // Previous button
            prevBtn.addEventListener('click', function() {
                if (currentCardIndex > 0) {
                    currentCardIndex--;
                    updateStudyCard();
                }
            });
            
            // Exit study mode
            exitBtn.addEventListener('click', function() {
                // Regenerate flashcards
                flashcardForm.dispatchEvent(new Event('submit'));
            });
            
            // Update study card
            function updateStudyCard() {
                const card = flashcards[currentCardIndex];
                studyFlashcard.classList.remove('flipped');
                
                // Update content with a slight delay for animation
                setTimeout(() => {
                    studyFlashcard.querySelector('.flashcard-front h3').textContent = card.front;
                    studyFlashcard.querySelector('.flashcard-back p').textContent = card.back;
                }, 150);
                
                // Update counter
                counter.textContent = `${currentCardIndex + 1}/${flashcards.length}`;
                
                // Update button states
                prevBtn.disabled = currentCardIndex === 0;
                nextBtn.disabled = currentCardIndex === flashcards.length - 1;
            }
        });
    }
    
    // Add initial flashcard input if none exists
    if (addFlashcardBtn && document.querySelectorAll('.flashcard-input-row').length === 0) {
        addFlashcardBtn.click();
    }
}

/**
 * Initialize Citation Generator
 */
function initCitationGenerator() {
    const citationForm = document.getElementById('citationForm');
    const citationType = document.getElementById('citationType');
    const citationFields = document.getElementById('citationFields');
    const generateBtn = document.getElementById('generateCitationBtn');
    const citationResult = document.getElementById('citationResult');
    
    if (!citationForm) return;
    
    // Generate citation fields based on type
    if (citationType) {
        citationType.addEventListener('change', function() {
            const type = this.value;
            
            if (type === 'book') {
                citationFields.innerHTML = `
                    <div class="mb-3">
                        <label class="form-label required-field">Author(s)</label>
                        <input type="text" class="form-control" id="bookAuthor" placeholder="Last, First M. & Last, First M." required>
                        <div class="form-text">Separate multiple authors with '&'</div>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Publication Year</label>
                        <input type="number" class="form-control" id="bookYear" placeholder="YYYY" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Book Title</label>
                        <input type="text" class="form-control" id="bookTitle" placeholder="Title of the book (italicized)" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Publisher</label>
                        <input type="text" class="form-control" id="bookPublisher" placeholder="Publisher Name" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Edition</label>
                        <input type="text" class="form-control" id="bookEdition" placeholder="e.g., 2nd ed. (if applicable)">
                    </div>
                `;
            } else if (type === 'journal') {
                citationFields.innerHTML = `
                    <div class="mb-3">
                        <label class="form-label required-field">Author(s)</label>
                        <input type="text" class="form-control" id="journalAuthor" placeholder="Last, First M. & Last, First M." required>
                        <div class="form-text">Separate multiple authors with '&'</div>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Publication Year</label>
                        <input type="number" class="form-control" id="journalYear" placeholder="YYYY" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Article Title</label>
                        <input type="text" class="form-control" id="journalArticleTitle" placeholder="Title of the article" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Journal Title</label>
                        <input type="text" class="form-control" id="journalTitle" placeholder="Title of the Journal (italicized)" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Volume</label>
                        <input type="text" class="form-control" id="journalVolume" placeholder="Volume number (italicized)" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Issue</label>
                        <input type="text" class="form-control" id="journalIssue" placeholder="Issue number (if applicable)">
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Pages</label>
                        <input type="text" class="form-control" id="journalPages" placeholder="Page range (e.g., 45-67)" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">DOI or URL</label>
                        <input type="text" class="form-control" id="journalDoi" placeholder="DOI or URL (if available)">
                    </div>
                `;
            } else if (type === 'website') {
                citationFields.innerHTML = `
                    <div class="mb-3">
                        <label class="form-label required-field">Author(s) or Organization</label>
                        <input type="text" class="form-control" id="websiteAuthor" placeholder="Last, First M. or Organization Name" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Publication or Last Updated Date</label>
                        <input type="date" class="form-control" id="websiteDate" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Page or Article Title</label>
                        <input type="text" class="form-control" id="websiteTitle" placeholder="Title of the webpage or article" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Website Name</label>
                        <input type="text" class="form-control" id="websiteName" placeholder="Name of the website (if different from author)">
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">URL</label>
                        <input type="url" class="form-control" id="websiteUrl" placeholder="https://www.example.com/page" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label required-field">Access Date</label>
                        <input type="date" class="form-control" id="websiteAccessed" required>
                    </div>
                `;
            }
        });
        
        // Trigger change event to initialize fields
        citationType.dispatchEvent(new Event('change'));
    }
    
    // Generate citation
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            const type = citationType.value;
            let citation = '';
            
            if (type === 'book') {
                const author = document.getElementById('bookAuthor').value;
                const year = document.getElementById('bookYear').value;
                const title = document.getElementById('bookTitle').value;
                const publisher = document.getElementById('bookPublisher').value;
                const edition = document.getElementById('bookEdition').value;
                
                // APA format
                citation = `${author}. (${year}). <i>${title}</i>`;
                if (edition) {
                    citation += ` (${edition})`;
                }
                citation += `. ${publisher}.`;
                
            } else if (type === 'journal') {
                const author = document.getElementById('journalAuthor').value;
                const year = document.getElementById('journalYear').value;
                const articleTitle = document.getElementById('journalArticleTitle').value;
                const journalTitle = document.getElementById('journalTitle').value;
                const volume = document.getElementById('journalVolume').value;
                const issue = document.getElementById('journalIssue').value;
                const pages = document.getElementById('journalPages').value;
                const doi = document.getElementById('journalDoi').value;
                
                // APA format
                citation = `${author}. (${year}). ${articleTitle}. <i>${journalTitle}, ${volume}</i>`;
                if (issue) {
                    citation += `(${issue})`;
                }
                citation += `, ${pages}.`;
                if (doi) {
                    if (doi.startsWith('http')) {
                        citation += ` ${doi}`;
                    } else if (doi.startsWith('doi:')) {
                        citation += ` ${doi}`;
                    } else {
                        citation += ` doi:${doi}`;
                    }
                }
                
            } else if (type === 'website') {
                const author = document.getElementById('websiteAuthor').value;
                const date = new Date(document.getElementById('websiteDate').value);
                const formattedDate = `${date.getFullYear()}, ${date.toLocaleString('default', { month: 'long' })} ${date.getDate()}`;
                const title = document.getElementById('websiteTitle').value;
                const siteName = document.getElementById('websiteName').value;
                const url = document.getElementById('websiteUrl').value;
                const accessed = new Date(document.getElementById('websiteAccessed').value);
                const formattedAccessed = `${accessed.getFullYear()}, ${accessed.toLocaleString('default', { month: 'long' })} ${accessed.getDate()}`;
                
                // APA format
                citation = `${author}. (${formattedDate}). ${title}.`;
                if (siteName && siteName !== author) {
                    citation += ` ${siteName}.`;
                }
                citation += ` Retrieved ${formattedAccessed}, from ${url}`;
            }
            
            // Display the citation
            citationResult.innerHTML = `
                <h5>APA Citation</h5>
                <div class="citation-result">
                    ${citation}
                </div>
                <button class="btn btn-sm btn-primary mt-2" id="copyCitationBtn">
                    <i class="fa fa-copy"></i> Copy to Clipboard
                </button>
            `;
            
            // Add copy to clipboard functionality
            document.getElementById('copyCitationBtn').addEventListener('click', function() {
                const el = document.createElement('textarea');
                el.value = citation.replace(/<i>|<\/i>/g, ''); // Remove italic tags for plain text
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
                
                // Show copied message
                this.innerHTML = '<i class="fa fa-check"></i> Copied!';
                setTimeout(() => {
                    this.innerHTML = '<i class="fa fa-copy"></i> Copy to Clipboard';
                }, 2000);
            });
            
            // Show result section
            citationResult.style.display = 'block';
        });
    }
}
