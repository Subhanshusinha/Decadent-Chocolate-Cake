 document.addEventListener('DOMContentLoaded', function() {
            const ingredientsSection = document.getElementById('ingredients');
            const toggleIngredientsBtn = document.getElementById('toggle-ingredients');
            const steps = document.querySelectorAll('.step');
            const startCookingBtn = document.getElementById('start-cooking');
            const nextStepBtn = document.getElementById('next-step');
            const progressBar = document.getElementById('progress-bar');
            const timerContainer = document.getElementById('timer');
            const timerDisplay = document.getElementById('timer-display');
            const printBtn = document.getElementById('print-btn');
            
            let currentStep = 0;
            let timerInterval;
            let totalTime = 30 * 60; // 30 minutes in seconds

            // Toggle ingredients visibility
            toggleIngredientsBtn.addEventListener('click', function() {
                ingredientsSection.classList.toggle('hidden');
                this.textContent = ingredientsSection.classList.contains('hidden') ? 
                    'Show Ingredients' : 'Hide Ingredients';
            });

            // Start cooking function
            startCookingBtn.addEventListener('click', function() {
                // Reset steps
                steps.forEach(step => step.classList.remove('active'));
                currentStep = 0;
                steps[currentStep].classList.add('active');
                updateProgressBar();
                nextStepBtn.disabled = false;
                
                // Start timer
                startTimer();
                timerContainer.style.display = 'block';
                
                this.disabled = true;
            });

            // Next step function
            nextStepBtn.addEventListener('click', function() {
                if (currentStep < steps.length - 1) {
                    steps[currentStep].classList.remove('active');
                    currentStep++;
                    steps[currentStep].classList.add('active');
                    updateProgressBar();
                    
                    // Scroll to the current step
                    steps[currentStep].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    // Cooking completed
                    alert('Congratulations! Your chocolate cake is ready to serve!');
                    clearInterval(timerInterval);
                    this.disabled = true;
                }
            });

            // Update progress bar
            function updateProgressBar() {
                const progress = ((currentStep + 1) / steps.length) * 100;
                progressBar.style.width = `${progress}%`;
            }

            // Timer function
            function startTimer() {
                clearInterval(timerInterval);
                let timeLeft = totalTime;
                
                timerInterval = setInterval(function() {
                    timeLeft--;
                    
                    if (timeLeft <= 0) {
                        clearInterval(timerInterval);
                        timerDisplay.textContent = '00:00:00';
                        return;
                    }
                    
                    const hours = Math.floor(timeLeft / 3600);
                    const minutes = Math.floor((timeLeft % 3600) / 60);
                    const seconds = timeLeft % 60;
                    
                    timerDisplay.textContent = 
                        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                }, 1000);
            }

            // Print recipe
            printBtn.addEventListener('click', function() {
                window.print();
            });

            // Ingredient checkboxes
            const checkboxes = document.querySelectorAll('.ingredient input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    const label = this.nextElementSibling;
                    if (this.checked) {
                        label.style.textDecoration = 'line-through';
                        label.style.opacity = '0.7';
                    } else {
                        label.style.textDecoration = 'none';
                        label.style.opacity = '1';
                    }
                });
            });
        });