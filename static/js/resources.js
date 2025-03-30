/**
 * JavaScript for Resources functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize datatable for resources if present
    const resourceTable = document.getElementById('resourceTable');
    if (resourceTable) {
        const dataTable = new simpleDatatables.DataTable(resourceTable, {
            searchable: true,
            fixedHeight: true,
            columns: [
                // Sort by title (column 0)
                { select: 0, sort: "asc" },
                // Make links not sortable (column 2)
                { select: 2, sortable: false }
            ]
        });
    }
    
    // Filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    
    if (categoryFilter && levelFilter) {
        categoryFilter.addEventListener('change', applyFilters);
        levelFilter.addEventListener('change', applyFilters);
        
        // Apply filters when changed
        function applyFilters() {
            const category = categoryFilter.value;
            const level = levelFilter.value;
            
            const currentUrl = new URL(window.location.href);
            
            // Update query parameters
            if (category) {
                currentUrl.searchParams.set('category', category);
            } else {
                currentUrl.searchParams.delete('category');
            }
            
            if (level) {
                currentUrl.searchParams.set('level', level);
            } else {
                currentUrl.searchParams.delete('level');
            }
            
            // Navigate to new URL
            window.location.href = currentUrl.toString();
        }
    }
    
    // Copy resource link functionality
    const copyButtons = document.querySelectorAll('.copy-link-btn');
    if (copyButtons.length) {
        copyButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const url = this.dataset.url;
                if (!url) return;
                
                // Copy to clipboard
                const el = document.createElement('textarea');
                el.value = url;
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
                
                // Show success tooltip
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fa fa-check"></i> Copied!';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                }, 2000);
            });
        });
    }
    
    // Initialize resource submission form validation
    const resourceSubmissionForm = document.getElementById('resourceSubmissionForm');
    if (resourceSubmissionForm) {
        resourceSubmissionForm.addEventListener('submit', function(e) {
            if (!this.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            
            this.classList.add('was-validated');
        });
    }
    
    // Resource URL validator
    const urlInput = document.getElementById('url');
    if (urlInput) {
        urlInput.addEventListener('blur', function() {
            const url = this.value.trim();
            
            if (url) {
                try {
                    // Check if URL is valid
                    new URL(url);
                    
                    // Check if URL is accessible (this would require server-side validation)
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } catch (e) {
                    // Invalid URL
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                    
                    // Show error message
                    let errorMsg = document.getElementById('urlError');
                    if (!errorMsg) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'invalid-feedback';
                        errorMsg.id = 'urlError';
                        errorMsg.textContent = 'Please enter a valid URL (including http:// or https://)';
                        this.parentNode.appendChild(errorMsg);
                    }
                }
            }
        });
    }
    
    // Resource tags input
    const tagInput = document.getElementById('tags');
    const tagContainer = document.getElementById('tagContainer');
    const tagsHiddenInput = document.getElementById('tagsHidden');
    
    if (tagInput && tagContainer && tagsHiddenInput) {
        // Current tags array
        let tags = [];
        
        // Add tag when Enter is pressed
        tagInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                
                const tag = this.value.trim();
                if (tag && !tags.includes(tag)) {
                    // Add tag to array
                    tags.push(tag);
                    
                    // Update hidden input
                    tagsHiddenInput.value = tags.join(',');
                    
                    // Create tag element
                    const tagElement = document.createElement('span');
                    tagElement.className = 'badge bg-secondary me-2 mb-2';
                    tagElement.innerHTML = `
                        ${tag} <span class="badge bg-danger ms-1" style="cursor: pointer;">&times;</span>
                    `;
                    
                    // Add remove event
                    const removeBtn = tagElement.querySelector('span');
                    removeBtn.addEventListener('click', function() {
                        // Remove from array
                        tags = tags.filter(t => t !== tag);
                        
                        // Update hidden input
                        tagsHiddenInput.value = tags.join(',');
                        
                        // Remove element
                        tagElement.remove();
                    });
                    
                    // Add to container
                    tagContainer.appendChild(tagElement);
                    
                    // Clear input
                    this.value = '';
                }
            }
        });
    }
});
