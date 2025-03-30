/**
 * JavaScript for Forum functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize rich text editor for forum posts if available
    initForumEditor();
    
    // Handle forum topic sorting
    const topicSorter = document.getElementById('topicSorter');
    if (topicSorter) {
        topicSorter.addEventListener('change', function() {
            const sortValue = this.value;
            const topicContainer = document.getElementById('forumTopics');
            
            if (!topicContainer) return;
            
            const topics = Array.from(topicContainer.querySelectorAll('.forum-topic'));
            
            topics.sort((a, b) => {
                if (sortValue === 'newest') {
                    const dateA = new Date(a.dataset.created || 0);
                    const dateB = new Date(b.dataset.created || 0);
                    return dateB - dateA;
                } else if (sortValue === 'oldest') {
                    const dateA = new Date(a.dataset.created || 0);
                    const dateB = new Date(b.dataset.created || 0);
                    return dateA - dateB;
                } else if (sortValue === 'most-viewed') {
                    const viewsA = parseInt(a.dataset.views || 0);
                    const viewsB = parseInt(b.dataset.views || 0);
                    return viewsB - viewsA;
                } else if (sortValue === 'a-z') {
                    const titleA = a.dataset.title || '';
                    const titleB = b.dataset.title || '';
                    return titleA.localeCompare(titleB);
                }
                return 0;
            });
            
            // Clear and re-append in new order
            topicContainer.innerHTML = '';
            topics.forEach(topic => {
                topicContainer.appendChild(topic);
            });
        });
    }
    
    // Reply button functionality
    const replyButtons = document.querySelectorAll('.reply-button');
    if (replyButtons.length) {
        replyButtons.forEach(button => {
            button.addEventListener('click', function() {
                const replyForm = document.getElementById('replyForm');
                
                if (replyForm) {
                    // Scroll to form
                    replyForm.scrollIntoView({ behavior: 'smooth' });
                    
                    // Focus on text area
                    setTimeout(() => {
                        const textarea = replyForm.querySelector('textarea');
                        if (textarea) textarea.focus();
                    }, 500);
                    
                    // If button has a data-quote attribute, add it to the textarea
                    const quote = this.dataset.quote;
                    if (quote) {
                        const textarea = replyForm.querySelector('textarea');
                        if (textarea) {
                            textarea.value = `> ${quote}\n\n`;
                            
                            // Set cursor position after the quote
                            textarea.selectionStart = textarea.value.length;
                            textarea.selectionEnd = textarea.value.length;
                        }
                    }
                }
            });
        });
    }
    
    // Form validation
    const forumForms = document.querySelectorAll('.forum-form');
    if (forumForms.length) {
        forumForms.forEach(form => {
            form.addEventListener('submit', function(e) {
                // Check if content is too short
                const contentField = this.querySelector('textarea[name="content"]');
                if (contentField && contentField.value.trim().length < 5) {
                    e.preventDefault();
                    
                    // Show error message
                    let errorMsg = this.querySelector('.content-error');
                    if (!errorMsg) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'invalid-feedback content-error';
                        errorMsg.textContent = 'Post content must be at least 5 characters long';
                        contentField.parentNode.appendChild(errorMsg);
                    }
                    
                    contentField.classList.add('is-invalid');
                }
                
                // Check if author name is too short
                const authorField = this.querySelector('input[name="author"]');
                if (authorField && authorField.value.trim().length < 2) {
                    e.preventDefault();
                    
                    // Show error message
                    let errorMsg = this.querySelector('.author-error');
                    if (!errorMsg) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'invalid-feedback author-error';
                        errorMsg.textContent = 'Name must be at least 2 characters long';
                        authorField.parentNode.appendChild(errorMsg);
                    }
                    
                    authorField.classList.add('is-invalid');
                }
            });
        });
    }
});

/**
 * Initialize rich text editor for forum posts
 */
function initForumEditor() {
    const contentTextareas = document.querySelectorAll('textarea[name="content"]');
    
    if (contentTextareas.length === 0) return;
    
    // Add simple formatting buttons
    contentTextareas.forEach(textarea => {
        const editorContainer = document.createElement('div');
        editorContainer.className = 'editor-container mb-3';
        
        const toolbar = document.createElement('div');
        toolbar.className = 'btn-toolbar mb-2';
        toolbar.innerHTML = `
            <div class="btn-group me-2">
                <button type="button" class="btn btn-sm btn-secondary" data-format="bold" title="Bold">
                    <i class="fa fa-bold"></i>
                </button>
                <button type="button" class="btn btn-sm btn-secondary" data-format="italic" title="Italic">
                    <i class="fa fa-italic"></i>
                </button>
                <button type="button" class="btn btn-sm btn-secondary" data-format="underline" title="Underline">
                    <i class="fa fa-underline"></i>
                </button>
            </div>
            <div class="btn-group me-2">
                <button type="button" class="btn btn-sm btn-secondary" data-format="heading" title="Heading">
                    <i class="fa fa-heading"></i>
                </button>
                <button type="button" class="btn btn-sm btn-secondary" data-format="list" title="Bullet List">
                    <i class="fa fa-list-ul"></i>
                </button>
                <button type="button" class="btn btn-sm btn-secondary" data-format="quote" title="Quote">
                    <i class="fa fa-quote-right"></i>
                </button>
            </div>
            <div class="btn-group">
                <button type="button" class="btn btn-sm btn-secondary" data-format="link" title="Insert Link">
                    <i class="fa fa-link"></i>
                </button>
            </div>
        `;
        
        // Insert toolbar before textarea
        textarea.parentNode.insertBefore(toolbar, textarea);
        
        // Add event listeners to buttons
        const buttons = toolbar.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('click', function() {
                const format = this.dataset.format;
                
                // Get selection
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const selectedText = textarea.value.substring(start, end);
                
                let replacement = '';
                let cursorPos = 0;
                
                switch(format) {
                    case 'bold':
                        replacement = `**${selectedText}**`;
                        cursorPos = replacement.length;
                        break;
                    case 'italic':
                        replacement = `*${selectedText}*`;
                        cursorPos = replacement.length;
                        break;
                    case 'underline':
                        replacement = `__${selectedText}__`;
                        cursorPos = replacement.length;
                        break;
                    case 'heading':
                        replacement = `\n## ${selectedText}\n`;
                        cursorPos = replacement.length;
                        break;
                    case 'list':
                        if (selectedText) {
                            const lines = selectedText.split('\n');
                            replacement = lines.map(line => `- ${line}`).join('\n');
                        } else {
                            replacement = '- ';
                        }
                        cursorPos = replacement.length;
                        break;
                    case 'quote':
                        if (selectedText) {
                            const lines = selectedText.split('\n');
                            replacement = lines.map(line => `> ${line}`).join('\n');
                        } else {
                            replacement = '> ';
                        }
                        cursorPos = replacement.length;
                        break;
                    case 'link':
                        if (selectedText) {
                            replacement = `[${selectedText}](url)`;
                            // Position cursor at the beginning of "url"
                            cursorPos = replacement.length - 1;
                        } else {
                            replacement = '[text](url)';
                            // Position cursor at the beginning of "text"
                            cursorPos = 1;
                        }
                        break;
                }
                
                // Insert the formatted text
                textarea.focus();
                
                if (replacement) {
                    // Insert at cursor position
                    textarea.value = 
                        textarea.value.substring(0, start) + 
                        replacement + 
                        textarea.value.substring(end);
                    
                    // Set cursor position
                    if (selectedText) {
                        // If text was selected, place cursor after the replacement
                        textarea.selectionStart = start + cursorPos;
                        textarea.selectionEnd = start + cursorPos;
                    } else {
                        // If no text was selected, for link place cursor inside brackets
                        if (format === 'link') {
                            textarea.selectionStart = start + 1;
                            textarea.selectionEnd = start + 5; // Selects "text" in [text]
                        } else {
                            textarea.selectionStart = start + cursorPos;
                            textarea.selectionEnd = start + cursorPos;
                        }
                    }
                }
            });
        });
    });
}
