document.addEventListener('DOMContentLoaded', () => {
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const calculateBtn = document.getElementById('calculate-btn');

    const resultYears = document.getElementById('result-years');
    const resultMonths = document.getElementById('result-months');
    const resultDays = document.getElementById('result-days');

    const inputs = [dayInput, monthInput, yearInput];

    const setError = (element, message) => {
        const inputGroup = element.parentElement;
        const errorDisplay = inputGroup.querySelector('.error-msg');
        
        inputGroup.classList.add('error');
        errorDisplay.innerText = message;
    };

    const clearErrors = () => {
        inputs.forEach(input => {
            input.parentElement.classList.remove('error');
            input.parentElement.querySelector('.error-msg').innerText = '';
        });
    };

    const isValidDate = (day, month, year) => {
        const date = new Date(year, month - 1, day);
        return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
        );
    };

    // Set max year dynamically
    const currentYear = new Date().getFullYear();
    yearInput.max = currentYear;

    const animateValue = (element, start, end, duration) => {
        if (isNaN(end)) {
            element.innerText = '--';
            return;
        }
        
        // Re-trigger fade in animation
        const parent = element.closest('.result-item');
        parent.style.animation = 'none';
        parent.offsetHeight; // trigger reflow
        parent.style.animation = null;

        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerText = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    const calculateAge = () => {
        clearErrors();
        
        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        const year = parseInt(yearInput.value);
        
        let hasError = false;

        // Basic Validation
        if (!dayInput.value) {
            setError(dayInput, 'This field is required');
            hasError = true;
        } else if (day < 1 || day > 31) {
            setError(dayInput, 'Must be a valid day');
            hasError = true;
        }

        if (!monthInput.value) {
            setError(monthInput, 'This field is required');
            hasError = true;
        } else if (month < 1 || month > 12) {
            setError(monthInput, 'Must be a valid month');
            hasError = true;
        }

        const currentYear = new Date().getFullYear();
        if (!yearInput.value) {
            setError(yearInput, 'This field is required');
            hasError = true;
        } else if (year > currentYear) {
            setError(yearInput, 'Must be in the past');
            hasError = true;
        }

        if (hasError) return;

        // Deep Validation (e.g., Feb 31st)
        if (!isValidDate(day, month, year)) {
            setError(dayInput, 'Must be a valid date');
            hasError = true;
            return;
        }

        const birthDate = new Date(year, month - 1, day);
        const today = new Date();

        if (birthDate > today) {
            setError(yearInput, 'Must be in the past');
            return;
        }

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            // Get last day of previous month
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        // Animated results
        animateValue(resultYears, 0, years, 800);
        animateValue(resultMonths, 0, months, 800);
        animateValue(resultDays, 0, days, 800);
        
        // Add a little celebration pop effect to results
        resultYears.parentElement.parentElement.classList.add('calculated');
    };

    calculateBtn.addEventListener('click', calculateAge);

    // Allow Enter key to calculate
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculateAge();
        });
    });
});
