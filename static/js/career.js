/**
 * JavaScript for Career exploration functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Career Quiz
    initCareerQuiz();
    
    // Career path filters
    const careerFilter = document.getElementById('careerFilter');
    if (careerFilter) {
        careerFilter.addEventListener('change', function() {
            const filterValue = this.value.toLowerCase();
            const careerPaths = document.querySelectorAll('.career-path');
            
            careerPaths.forEach(path => {
                if (filterValue === 'all') {
                    path.style.display = 'block';
                } else {
                    const title = path.querySelector('h3').textContent.toLowerCase();
                    const description = path.querySelector('.career-description').textContent.toLowerCase();
                    
                    if (title.includes(filterValue) || description.includes(filterValue)) {
                        path.style.display = 'block';
                    } else {
                        path.style.display = 'none';
                    }
                }
            });
        });
    }
    
    // Salary range filter
    const salaryRangeFilter = document.getElementById('salaryRangeFilter');
    if (salaryRangeFilter) {
        salaryRangeFilter.addEventListener('change', function() {
            const filterValue = parseInt(this.value);
            const careerPaths = document.querySelectorAll('.career-path');
            
            careerPaths.forEach(path => {
                const salaryText = path.querySelector('.salary-range').textContent;
                const salaryMatch = salaryText.match(/\$(\d+),000/);
                
                if (salaryMatch) {
                    const baseSalary = parseInt(salaryMatch[1]);
                    
                    if (filterValue === 0 || baseSalary >= filterValue) {
                        path.style.display = 'block';
                    } else {
                        path.style.display = 'none';
                    }
                }
            });
        });
    }
    
    // Career comparison functionality
    const compareCheckboxes = document.querySelectorAll('.compare-career');
    const compareButton = document.getElementById('compareSelectedBtn');
    
    if (compareCheckboxes.length && compareButton) {
        compareCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateCompareButton);
        });
        
        function updateCompareButton() {
            const selectedCareers = document.querySelectorAll('.compare-career:checked');
            
            if (selectedCareers.length >= 2) {
                compareButton.disabled = false;
                compareButton.textContent = `Compare ${selectedCareers.length} Careers`;
            } else {
                compareButton.disabled = true;
                compareButton.textContent = 'Select at least 2 careers to compare';
            }
        }
        
        // Initialize button state
        updateCompareButton();
        
        // Handle compare button click
        compareButton.addEventListener('click', function() {
            const selectedCareers = document.querySelectorAll('.compare-career:checked');
            
            if (selectedCareers.length < 2) return;
            
            // Collect career data
            const careersToCompare = [];
            selectedCareers.forEach(checkbox => {
                const careerId = checkbox.value;
                const careerCard = document.querySelector(`.career-path[data-id="${careerId}"]`);
                
                if (careerCard) {
                    careersToCompare.push({
                        id: careerId,
                        title: careerCard.querySelector('h3').textContent,
                        education: careerCard.querySelector('.education-requirements').textContent,
                        salary: careerCard.querySelector('.salary-range').textContent,
                        outlook: careerCard.querySelector('.growth-outlook').textContent,
                        skills: Array.from(careerCard.querySelectorAll('.skill-tag')).map(tag => tag.textContent)
                    });
                }
            });
            
            // Create comparison modal
            const modalHtml = `
                <div class="modal fade" id="careerCompareModal" tabindex="-1" aria-labelledby="careerCompareModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-xl">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="careerCompareModalLabel">Career Comparison</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <div class="table-responsive">
                                    <table class="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Aspect</th>
                                                ${careersToCompare.map(career => `<th>${career.title}</th>`).join('')}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <th>Education Requirements</th>
                                                ${careersToCompare.map(career => `<td>${career.education}</td>`).join('')}
                                            </tr>
                                            <tr>
                                                <th>Salary Range</th>
                                                ${careersToCompare.map(career => `<td>${career.salary}</td>`).join('')}
                                            </tr>
                                            <tr>
                                                <th>Growth Outlook</th>
                                                ${careersToCompare.map(career => `<td>${career.outlook}</td>`).join('')}
                                            </tr>
                                            <tr>
                                                <th>Required Skills</th>
                                                ${careersToCompare.map(career => `
                                                    <td>
                                                        ${career.skills.map(skill => `<span class="badge bg-info me-1 mb-1">${skill}</span>`).join('')}
                                                    </td>
                                                `).join('')}
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                <button type="button" class="btn btn-primary" id="printComparisonBtn">
                                    <i class="fa fa-print"></i> Print Comparison
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal to document
            const modalContainer = document.createElement('div');
            modalContainer.innerHTML = modalHtml;
            document.body.appendChild(modalContainer);
            
            // Show modal
            const modal = new bootstrap.Modal(document.getElementById('careerCompareModal'));
            modal.show();
            
            // Add print functionality
            document.getElementById('printComparisonBtn').addEventListener('click', function() {
                window.print();
            });
            
            // Remove modal when hidden
            document.getElementById('careerCompareModal').addEventListener('hidden.bs.modal', function() {
                this.remove();
            });
        });
    }
});

/**
 * Initialize Career Quiz functionality
 */
function initCareerQuiz() {
    const careerQuizForm = document.getElementById('careerQuizForm');
    const quizContainer = document.getElementById('quizContainer');
    const resultsContainer = document.getElementById('quizResults');
    
    if (!careerQuizForm) return;
    
    careerQuizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(careerQuizForm);
        const answers = {
            interest_area: formData.get('interest_area'),
            work_environment: formData.get('work_environment'),
            work_style: formData.get('work_style'),
            education_willingness: formData.get('education_willingness'),
            skills_strengths: formData.get('skills_strengths')
        };
        
        // Make AJAX request to get results
        fetch('/career-quiz-results?' + new URLSearchParams(answers).toString())
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                // Display results (alternative implementation for in-memory processing)
                displayQuizResults(answers);
            })
            .catch(error => {
                console.error('Error:', error);
                // Fallback to client-side results generation
                displayQuizResults(answers);
            });
    });
    
    // Function to display quiz results
    function displayQuizResults(answers) {
        // Hide quiz container
        quizContainer.style.display = 'none';
        
        // Show loading indicator
        resultsContainer.innerHTML = `
            <div class="text-center my-5">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-3">Analyzing your answers and generating recommendations...</p>
            </div>
        `;
        
        // Simulate loading time
        setTimeout(() => {
            // Sample career matches based on answers (in a real app, this would be server-side)
            const careerMatches = generateCareerMatches(answers);
            
            // Display results
            let resultsHtml = `
                <h3 class="mb-4">Your Career Recommendations</h3>
                <p class="lead mb-4">Based on your answers, here are some career paths that might be a good fit:</p>
                <div class="row">
            `;
            
            careerMatches.forEach(career => {
                resultsHtml += `
                    <div class="col-md-6 mb-4">
                        <div class="card h-100">
                            <div class="card-header">
                                <h4 class="mb-0">${career.title}</h4>
                            </div>
                            <div class="card-body">
                                <p>${career.description}</p>
                                <h5>Why this might match you:</h5>
                                <ul>
                                    ${career.reasons.map(reason => `<li>${reason}</li>`).join('')}
                                </ul>
                                <div class="mt-3">
                                    <span class="badge bg-info me-2">Education: ${career.education}</span>
                                    <span class="badge bg-success">Salary: ${career.salary}</span>
                                </div>
                            </div>
                            <div class="card-footer">
                                <a href="#" class="btn btn-outline-primary btn-sm">Learn More</a>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            resultsHtml += `
                </div>
                <div class="alert alert-info mt-4">
                    <p class="mb-0"><strong>Note:</strong> These recommendations are based on your quiz answers and should be considered as suggestions for exploration, not definitive career paths. Continue researching and exploring to find the best fit for your unique skills and interests.</p>
                </div>
                <div class="text-center mt-4">
                    <button id="retakeQuizBtn" class="btn btn-primary">Retake Quiz</button>
                    <a href="/career" class="btn btn-outline-secondary ms-2">Explore All Careers</a>
                </div>
            `;
            
            // Update results container
            resultsContainer.innerHTML = resultsHtml;
            resultsContainer.style.display = 'block';
            
            // Add retake quiz functionality
            document.getElementById('retakeQuizBtn').addEventListener('click', function() {
                // Reset form
                careerQuizForm.reset();
                
                // Hide results, show quiz
                resultsContainer.style.display = 'none';
                quizContainer.style.display = 'block';
                
                // Scroll to top of quiz
                quizContainer.scrollIntoView({ behavior: 'smooth' });
            });
        }, 1500);
    }
    
    // Function to generate career matches based on answers (simplified for client-side demo)
    function generateCareerMatches(answers) {
        const matches = [];
        
        // Technology careers
        if (answers.interest_area === 'technology') {
            if (answers.skills_strengths === 'technical' || answers.skills_strengths === 'problem_solving') {
                matches.push({
                    title: 'Software Developer',
                    description: 'Design, build, and maintain computer programs and applications.',
                    education: 'Bachelor\'s degree',
                    salary: '$65,000 - $150,000+',
                    reasons: [
                        'You expressed interest in technology',
                        'Your technical or problem-solving skills align with this career',
                        answers.work_style === 'independent' ? 'You prefer working independently, which is common in development roles' : 'This role offers a mix of teamwork and independent work'
                    ]
                });
            }
            
            if (answers.skills_strengths === 'technical' || answers.skills_strengths === 'analytical') {
                matches.push({
                    title: 'Data Scientist',
                    description: 'Analyze and interpret complex data to help organizations make better decisions.',
                    education: 'Master\'s degree',
                    salary: '$85,000 - $170,000+',
                    reasons: [
                        'You expressed interest in technology',
                        'Your analytical skills would be valuable in this role',
                        'This career has excellent growth prospects',
                        answers.education_willingness === 'master' || answers.education_willingness === 'doctoral' ? 'You\'re willing to pursue the advanced education typically required' : 'Note: This typically requires advanced education'
                    ]
                });
            }
        }
        
        // Healthcare careers
        if (answers.interest_area === 'healthcare') {
            if (answers.skills_strengths === 'people' || answers.skills_strengths === 'organization') {
                matches.push({
                    title: 'Registered Nurse',
                    description: 'Provide and coordinate patient care and offer advice and emotional support to patients and families.',
                    education: 'Associate\'s or Bachelor\'s degree',
                    salary: '$55,000 - $110,000+',
                    reasons: [
                        'You expressed interest in healthcare',
                        'Your people skills align with this patient-focused career',
                        'This career offers stability and growth potential',
                        answers.work_environment === 'varied' ? 'You prefer varied work environments, which nursing provides' : 'This role offers a dynamic work environment'
                    ]
                });
            }
            
            if ((answers.education_willingness === 'doctoral' || answers.education_willingness === 'master') && 
                (answers.skills_strengths === 'problem_solving' || answers.skills_strengths === 'people')) {
                matches.push({
                    title: 'Physical Therapist',
                    description: 'Help injured or ill people improve movement and manage pain.',
                    education: 'Doctoral degree (DPT)',
                    salary: '$70,000 - $120,000+',
                    reasons: [
                        'You expressed interest in healthcare',
                        'You\'re willing to pursue the advanced education required',
                        'Your problem-solving skills would be valuable in treatment planning',
                        'This role combines healthcare knowledge with direct patient interaction'
                    ]
                });
            }
        }
        
        // Business careers
        if (answers.interest_area === 'business') {
            if (answers.skills_strengths === 'analytical' || answers.skills_strengths === 'organization') {
                matches.push({
                    title: 'Financial Analyst',
                    description: 'Guide businesses and individuals in making investment decisions.',
                    education: 'Bachelor\'s degree',
                    salary: '$60,000 - $130,000+',
                    reasons: [
                        'You expressed interest in business and finance',
                        'Your analytical or organizational skills align with this career',
                        answers.work_environment === 'office' ? 'You prefer an office environment, which is typical for this role' : 'This role typically offers a structured work environment'
                    ]
                });
            }
            
            if (answers.skills_strengths === 'creative' || answers.skills_strengths === 'people') {
                matches.push({
                    title: 'Marketing Manager',
                    description: 'Plan and direct marketing efforts for organizations.',
                    education: 'Bachelor\'s degree',
                    salary: '$65,000 - $150,000+',
                    reasons: [
                        'You expressed interest in business',
                        'Your creative or people skills would be valuable in marketing',
                        answers.work_style === 'team' || answers.work_style === 'leadership' ? 'Your preferred work style aligns with marketing\'s collaborative nature' : 'Marketing offers opportunities to work with diverse teams'
                    ]
                });
            }
        }
        
        // Education careers
        if (answers.interest_area === 'education') {
            matches.push({
                title: 'High School Teacher',
                description: 'Teach academic lessons and various skills to students in high schools.',
                education: 'Bachelor\'s degree',
                salary: '$45,000 - $95,000+',
                reasons: [
                    'You expressed interest in education',
                    'Teaching combines knowledge expertise with interpersonal skills',
                    answers.work_environment === 'classroom' ? 'You prefer a classroom environment' : 'This career offers a structured yet dynamic work environment'
                ]
            });
        }
        
        // Ensure at least some recommendations
        if (matches.length < 2) {
            // Add generic recommendations based on skills
            if (answers.skills_strengths === 'technical') {
                matches.push({
                    title: 'Web Developer',
                    description: 'Build and maintain websites and web applications.',
                    education: 'Associate\'s or Bachelor\'s degree',
                    salary: '$60,000 - $120,000+',
                    reasons: [
                        'Your technical skills align with this career',
                        'Web development offers flexibility in work environment',
                        'This field has strong job growth and opportunities'
                    ]
                });
            } else if (answers.skills_strengths === 'creative') {
                matches.push({
                    title: 'Graphic Designer',
                    description: 'Create visual concepts to communicate ideas that inspire and inform consumers.',
                    education: 'Bachelor\'s degree',
                    salary: '$45,000 - $85,000+',
                    reasons: [
                        'Your creative skills are essential in this field',
                        'Graphic design offers opportunities in many industries',
                        'This career allows for both freelance and full-time opportunities'
                    ]
                });
            } else if (answers.skills_strengths === 'people') {
                matches.push({
                    title: 'Human Resources Specialist',
                    description: 'Recruit, screen, and interview workers, and handle employee relations and benefits.',
                    education: 'Bachelor\'s degree',
                    salary: '$50,000 - $100,000+',
                    reasons: [
                        'Your people skills are essential in this role',
                        'HR professionals are needed in virtually every industry',
                        'This career combines administrative skills with interpersonal abilities'
                    ]
                });
            }
        }
        
        return matches;
    }
}
