class SetTheoryEBook {
    constructor() {
        this.currentPage = 1;
        this.totalPages = 25;
        this.isAnimating = false;
        
        this.init();
    }
    
    init() {
        this.updateProgress();
        this.updatePageCounter();
        this.bindEvents();
        this.showPage(1);
    }
    
    bindEvents() {
        // Click navigation
        document.addEventListener('click', (e) => {
            if (this.isAnimating) return;
            
            const rect = window.innerWidth / 2;
            const clickX = e.clientX;
            
            if (clickX > rect) {
                this.nextPage();
            } else {
                this.previousPage();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.isAnimating) return;
            
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    this.nextPage();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousPage();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToPage(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToPage(this.totalPages);
                    break;
            }
        });
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.flipToPage(this.currentPage + 1);
        }
    }
    
    previousPage() {
        if (this.currentPage > 1) {
            this.flipToPage(this.currentPage - 1);
        }
    }
    
    goToPage(pageNum) {
        if (pageNum >= 1 && pageNum <= this.totalPages && pageNum !== this.currentPage) {
            this.flipToPage(pageNum);
        }
    }
    
    flipToPage(pageNum) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        const currentPageEl = document.querySelector(`[data-page="${this.currentPage}"]`);
        const targetPageEl = document.querySelector(`[data-page="${pageNum}"]`);
        
        // Add flip animation
        if (pageNum > this.currentPage) {
            // Moving forward
            currentPageEl.classList.add('flipped');
            setTimeout(() => {
                currentPageEl.classList.remove('active');
                targetPageEl.classList.add('active');
                this.currentPage = pageNum;
                this.updateProgress();
                this.updatePageCounter();
                this.isAnimating = false;
            }, 400);
        } else {
            // Moving backward
            currentPageEl.classList.remove('active');
            targetPageEl.classList.remove('flipped');
            targetPageEl.classList.add('active');
            setTimeout(() => {
                this.currentPage = pageNum;
                this.updateProgress();
                this.updatePageCounter();
                this.isAnimating = false;
            }, 400);
        }
        
        // Add page turn sound effect (if audio is enabled)
        this.playPageTurnSound();
    }
    
    showPage(pageNum) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.querySelector(`[data-page="${pageNum}"]`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        this.currentPage = pageNum;
        this.updateProgress();
        this.updatePageCounter();
    }
    
    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progress = (this.currentPage / this.totalPages) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    updatePageCounter() {
        document.getElementById('currentPage').textContent = this.currentPage;
        document.getElementById('totalPages').textContent = this.totalPages;
    }
    
    playPageTurnSound() {
        // Create a subtle page turn sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // Audio context not available, skip sound
        }
    }
    
    restart() {
        this.goToPage(1);
    }
}

// Quiz functionality
function checkQuiz1() {
    const answers = {
        q1: 'b', // |A| = 5
        q2: 'b', // A ∩ B = {3}
        q3: 'b'  // P({a,b}) = {∅, {a}, {b}, {a,b}}
    };
    
    let score = 0;
    let total = Object.keys(answers).length;
    
    for (let question in answers) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.value === answers[question]) {
            score++;
        }
    }
    
    const resultsDiv = document.getElementById('quiz1Results');
    const percentage = Math.round((score / total) * 100);
    
    if (score === total) {
        resultsDiv.innerHTML = `🎉 Perfect! You got ${score}/${total} correct (${percentage}%)`;
        resultsDiv.className = 'quiz-results correct';
    } else {
        resultsDiv.innerHTML = `You got ${score}/${total} correct (${percentage}%). Keep learning!`;
        resultsDiv.className = 'quiz-results incorrect';
    }
}

function checkQuiz2() {
    const answers = {
        q4: 'b', // |A ∪ B| = 7 (disjoint sets)
        q5: 'b', // De Morgan's Law
        q6: 'a'  // A △ B = {1, 4}
    };
    
    let score = 0;
    let total = Object.keys(answers).length;
    
    for (let question in answers) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.value === answers[question]) {
            score++;
        }
    }
    
    const resultsDiv = document.getElementById('quiz2Results');
    const percentage = Math.round((score / total) * 100);
    
    if (score === total) {
        resultsDiv.innerHTML = `🎉 Excellent! You got ${score}/${total} correct (${percentage}%)`;
        resultsDiv.className = 'quiz-results correct';
    } else {
        resultsDiv.innerHTML = `You got ${score}/${total} correct (${percentage}%). Great effort!`;
        resultsDiv.className = 'quiz-results incorrect';
    }
}

function restartBook() {
    window.ebook.restart();
}

// Initialize the ebook when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ebook = new SetTheoryEBook();
});

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects for better interactivity
    document.addEventListener('mousemove', (e) => {
        const page = document.querySelector('.page.active');
        if (!page) return;
        
        const rect = page.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;
        
        // Subtle 3D effect
        const rotateX = deltaY * 2;
        const rotateY = deltaX * 2;
        
        page.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    // Reset transform when mouse leaves
    document.addEventListener('mouseleave', () => {
        const page = document.querySelector('.page.active');
        if (page) {
            page.style.transform = '';
        }
    });
    
    // Add loading animation for symbols
    const symbols = document.querySelectorAll('.symbol');
    symbols.forEach((symbol, index) => {
        symbol.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Smooth scrolling for content areas
    const contentAreas = document.querySelectorAll('.content');
    contentAreas.forEach(content => {
        content.style.scrollBehavior = 'smooth';
    });
});

// Performance optimization
document.addEventListener('DOMContentLoaded', () => {
    // Preload next page for smoother transitions
    let currentPage = 1;
    
    const preloadNextPage = () => {
        const nextPageNum = currentPage + 1;
        if (nextPageNum <= 25) {
            const nextPage = document.querySelector(`[data-page="${nextPageNum}"]`);
            if (nextPage) {
                nextPage.style.willChange = 'transform';
                setTimeout(() => {
                    nextPage.style.willChange = 'auto';
                }, 1000);
            }
        }
    };
    
    // Call preload function
    preloadNextPage();
});