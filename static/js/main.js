/**
 * Main JavaScript file for The Student's Compass
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    // Search form validation
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(event) {
            const searchInput = document.getElementById('searchQuery');
            if (!searchInput.value || searchInput.value.length < 2) {
                event.preventDefault();
                
                // Show error message
                let errorMsg = document.getElementById('searchErrorMsg');
                if (!errorMsg) {
                    errorMsg = document.createElement('div');
                    errorMsg.className = 'invalid-feedback';
                    errorMsg.id = 'searchErrorMsg';
                    errorMsg.textContent = 'Please enter at least 2 characters';
                    searchInput.parentNode.appendChild(errorMsg);
                }
                
                searchInput.classList.add('is-invalid');
            }
        });
        
        // Remove error when user starts typing
        const searchInput = document.getElementById('searchQuery');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                if (this.value.length >= 2) {
                    this.classList.remove('is-invalid');
                }
            });
        }
    }
    
    // Resource filtering
    const resourceFilters = document.querySelectorAll('.resource-filter');
    if (resourceFilters.length) {
        resourceFilters.forEach(filter => {
            filter.addEventListener('change', function() {
                document.getElementById('resourceFilterForm').submit();
            });
        });
    }
    
    // Back to top button functionality
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Form validation for all forms
    const forms = document.querySelectorAll('.needs-validation');
    if (forms.length) {
        Array.from(forms).forEach(form => {
            form.addEventListener('submit', event => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                
                form.classList.add('was-validated');
            }, false);
        });
    }
    
    // Initialize Simple-DataTables if present
    const dataTables = document.querySelectorAll('.datatable');
    if (dataTables.length) {
        dataTables.forEach(table => {
            new simpleDatatables.DataTable(table, {
                perPage: 10,
                searchable: true,
                sortable: true,
                fixedHeight: false
            });
        });
    }
});
