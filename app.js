// SMART CALCULATOR APP
class SmartCalculator {
    constructor() {
        // App state
        this.currentLanguage = 'en'; // Default to English
        this.isDarkMode = false;
        this.isSoundOn = true;
        
        // Calculator state
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.waitingForNewValue = false;
        
        // Data
        this.userName = 'CHECK ID';
        this.history = [];
        this.memory = [];
        
        this.initialize();
    }
    
    initialize() {
        this.loadData();
        this.cacheElements();
        this.setupEventListeners();
        this.updateUI();
        this.updateDisplay();
        this.applyTheme();
    }
    
    loadData() {
        const savedUser = localStorage.getItem('calc_user');
        const savedHistory = localStorage.getItem('calc_history');
        const savedLanguage = localStorage.getItem('calc_language');
        const savedTheme = localStorage.getItem('calc_theme');
        
        if (savedUser) this.userName = savedUser;
        if (savedHistory) this.history = JSON.parse(savedHistory);
        if (savedLanguage) this.currentLanguage = savedLanguage;
        if (savedTheme === 'dark') {
            this.isDarkMode = true;
            document.body.setAttribute('data-theme', 'dark');
        }
    }
    
    saveData() {
        localStorage.setItem('calc_user', this.userName);
        localStorage.setItem('calc_history', JSON.stringify(this.history));
        localStorage.setItem('calc_language', this.currentLanguage);
        localStorage.setItem('calc_theme', this.isDarkMode ? 'dark' : 'light');
    }
    
    cacheElements() {
        // Text elements
        this.appTitleElement = document.getElementById('appTitle');
        this.welcomeTextElement = document.getElementById('welcomeText');
        this.userNameElement = document.getElementById('userName');
        this.langTextElement = document.getElementById('langText');
        this.langIconElement = document.getElementById('langIcon');
        this.themeIconElement = document.getElementById('themeIcon');
        this.soundIconElement = document.getElementById('soundIcon');
        
        // Display elements
        this.historyDisplay = document.getElementById('historyDisplay');
        this.expressionDisplay = document.getElementById('expressionDisplay');
        this.currentDisplay = document.getElementById('currentDisplay');
        
        // Modal elements
        this.userModal = document.getElementById('userModal');
        this.historyModal = document.getElementById('historyModal');
        this.scientificModal = document.getElementById('scientificModal');
        this.nameInput = document.getElementById('nameInput');
        this.historyList = document.getElementById('historyList');
    }
    
    setupEventListeners() {
        // Language toggle
        document.getElementById('langToggle').addEventListener('click', () => {
            this.toggleLanguage();
        });
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Sound toggle
        document.getElementById('soundToggle').addEventListener('click', () => {
            this.toggleSound();
        });
        
        // User button
        document.getElementById('changeUserBtn').addEventListener('click', () => {
            this.showUserModal();
        });
        
        // Save name button
        document.getElementById('saveNameBtn').addEventListener('click', () => {
            this.saveUserName();
        });
        
        // Cancel name button
        document.getElementById('cancelNameBtn').addEventListener('click', () => {
            this.closeAllModals();
        });
        
        // Feature buttons
        document.getElementById('historyBtn').addEventListener('click', () => {
            this.showHistoryModal();
        });
        
        document.getElementById('saveBtn').addEventListener('click', () => {
            this.saveToMemory();
        });
        
        document.getElementById('scientificBtn').addEventListener('click', () => {
            this.showScientificModal();
        });
        
        document.getElementById('shareBtn').addEventListener('click', () => {
            this.shareApp();
        });
        
        // History modal buttons
        document.getElementById('clearHistoryBtn').addEventListener('click', () => {
            this.clearHistory();
        });
        
        document.getElementById('closeHistoryBtn').addEventListener('click', () => {
            this.closeAllModals();
        });
        
        // Scientific modal close
        document.getElementById('closeScientificBtn').addEventListener('click', () => {
            this.closeAllModals();
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === this.userModal || 
                event.target === this.historyModal || 
                event.target === this.scientificModal) {
                this.closeAllModals();
            }
        });
        
        // Calculator buttons
        this.setupCalculatorButtons();
        
        // Keyboard support
        document.addEventListener('keydown', (event) => {
            this.handleKeyboard(event);
        });
    }
    
    setupCalculatorButtons() {
        // Number buttons
        document.querySelectorAll('[data-number]').forEach(button => {
            button.addEventListener('click', () => {
                this.inputNumber(button.getAttribute('data-number'));
            });
        });
        
        // Operation buttons
        document.querySelectorAll('[data-operation]').forEach(button => {
            button.addEventListener('click', () => {
                this.inputOperation(button.getAttribute('data-operation'));
            });
        });
        
        // Action buttons
        document.querySelectorAll('[data-action]').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.getAttribute('data-action');
                this.handleAction(action);
            });
        });
        
        // Scientific buttons
        document.querySelectorAll('[data-sci]').forEach(button => {
            button.addEventListener('click', () => {
                const sciFunc = button.getAttribute('data-sci');
                this.handleScientific(sciFunc);
            });
        });
    }
    
    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'bn' ? 'en' : 'bn';
        document.body.setAttribute('data-language', this.currentLanguage);
        this.updateUI();
        this.saveData();
        this.showToast(this.currentLanguage === 'bn' ? 'বাংলা ভাষা সক্রিয়' : 'English language activated');
    }
    
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.applyTheme();
        this.saveData();
    }
    
    applyTheme() {
        if (this.isDarkMode) {
            document.body.setAttribute('data-theme', 'dark');
            this.themeIconElement.textContent = '☀️';
        } else {
            document.body.setAttribute('data-theme', 'light');
            this.themeIconElement.textContent = '🌙';
        }
    }
    
    toggleSound() {
        this.isSoundOn = !this.isSoundOn;
        this.soundIconElement.textContent = this.isSoundOn ? '🔊' : '🔇';
        this.saveData();
    }
    
    updateUI() {
        // Update language button
        if (this.currentLanguage === 'bn') {
            this.langTextElement.textContent = 'বাংলা';
            this.langIconElement.textContent = '🇧🇩';
            this.welcomeTextElement.textContent = 'স্বাগতম, ';
        } else {
            this.langTextElement.textContent = 'English';
            this.langIconElement.textContent = '🇺🇸';
            this.welcomeTextElement.textContent = 'Welcome, ';
        }
        
        // Update user name
        this.userNameElement.textContent = this.userName;
        
        // Update all elements with data-text attributes
        this.updateAllTexts();
    }
    
    updateAllTexts() {
        // Update all elements with data-text-bn and data-text-en
        const elements = document.querySelectorAll('[data-text-bn], [data-text-en]');
        elements.forEach(element => {
            const textBn = element.getAttribute('data-text-bn');
            const textEn = element.getAttribute('data-text-en');
            
            if (this.currentLanguage === 'bn' && textBn) {
                element.textContent = textBn;
            } else if (this.currentLanguage === 'en' && textEn) {
                element.textContent = textEn;
            }
        });
        
        // Update modal titles
        document.getElementById('userModalTitle').textContent = 
            this.currentLanguage === 'bn' ? 'ইউজার নাম পরিবর্তন' : 'Change User Name';
        
        document.getElementById('historyModalTitle').textContent = 
            this.currentLanguage === 'bn' ? 'হিস্ট্রি' : 'History';
        
        document.getElementById('scientificModalTitle').textContent = 
            this.currentLanguage === 'bn' ? 'সায়েন্টিফিক ফাংশন' : 'Scientific Functions';
        
        // Update input placeholder
        this.nameInput.placeholder = this.currentLanguage === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your name';
        
        // Update app title
        this.appTitleElement.textContent = this.currentLanguage === 'bn' ? 'স্মার্ট ক্যালকুলেটর' : 'Smart Calculator';
    }
    
    // ===== CALCULATOR FUNCTIONS =====
    
    inputNumber(number) {
        this.playSound();
        
        if (this.waitingForNewValue) {
            this.currentValue = number;
            this.waitingForNewValue = false;
        } else {
            this.currentValue = this.currentValue === '0' ? number : this.currentValue + number;
        }
        
        this.updateDisplay();
    }
    
    inputOperation(op) {
        this.playSound();
        
        if (this.operation && !this.waitingForNewValue) {
            this.calculate();
        }
        
        this.previousValue = this.currentValue;
        this.waitingForNewValue = true;
        this.operation = op;
        
        this.updateDisplay();
    }
    
    handleAction(action) {
        this.playSound();
        
        switch(action) {
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.deleteLast();
                break;
            case 'percent':
                this.percent();
                break;
            case 'decimal':
                this.inputDecimal();
                break;
            case 'equals':
                this.calculate();
                break;
        }
    }
    
    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.waitingForNewValue = false;
        this.updateDisplay();
    }
    
    deleteLast() {
        if (this.currentValue.length === 1) {
            this.currentValue = '0';
        } else {
            this.currentValue = this.currentValue.slice(0, -1);
        }
        this.updateDisplay();
    }
    
    percent() {
        const value = parseFloat(this.currentValue);
        if (isNaN(value)) return;
        
        this.currentValue = (value / 100).toString();
        this.updateDisplay();
    }
    
    inputDecimal() {
        if (this.waitingForNewValue) {
            this.currentValue = '0.';
            this.waitingForNewValue = false;
        } else if (this.currentValue.indexOf('.') === -1) {
            this.currentValue += '.';
        }
        this.updateDisplay();
    }
    
    calculate() {
        this.playSound();
        
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        let result;
        
        switch(this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    this.showError('Cannot divide by zero!');
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }
        
        // Add to history
        this.addToHistory(`${this.formatNumber(prev)} ${this.operation} ${this.formatNumber(current)} = ${this.formatNumber(result)}`);
        
        this.currentValue = result.toString();
        this.operation = null;
        this.previousValue = '';
        this.waitingForNewValue = true;
        
        this.saveData();
        this.updateDisplay();
    }
    
    handleScientific(func) {
        this.playSound();
        
        const value = parseFloat(this.currentValue);
        if (isNaN(value)) return;
        
        let result;
        let expression = '';
        
        switch(func) {
            case 'sqrt':
                if (value < 0) {
                    this.showError('Cannot calculate square root of negative number!');
                    return;
                }
                result = Math.sqrt(value);
                expression = `√(${value})`;
                break;
            case 'square':
                result = Math.pow(value, 2);
                expression = `(${value})²`;
                break;
            case 'sin':
                result = Math.sin(value * Math.PI / 180);
                expression = `sin(${value}°)`;
                break;
            case 'cos':
                result = Math.cos(value * Math.PI / 180);
                expression = `cos(${value}°)`;
                break;
            case 'tan':
                result = Math.tan(value * Math.PI / 180);
                expression = `tan(${value}°)`;
                break;
            case 'log':
                if (value <= 0) {
                    this.showError('Logarithm is only for positive numbers!');
                    return;
                }
                result = Math.log10(value);
                expression = `log(${value})`;
                break;
            case 'pi':
                result = Math.PI;
                expression = 'π';
                break;
            case 'factorial':
                if (value < 0 || !Number.isInteger(value)) {
                    this.showError('Factorial is only for integers!');
                    return;
                }
                result = this.factorial(value);
                expression = `${value}!`;
                break;
        }
        
        this.addToHistory(`${expression} = ${this.formatNumber(result)}`);
        this.currentValue = result.toString();
        this.previousValue = expression;
        this.waitingForNewValue = true;
        
        this.closeAllModals();
        this.saveData();
        this.updateDisplay();
    }
    
    factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    updateDisplay() {
        this.currentDisplay.textContent = this.formatNumber(this.currentValue);
        
        if (this.operation) {
            this.expressionDisplay.textContent = 
                `${this.formatNumber(this.previousValue)} ${this.operation}`;
        } else {
            this.expressionDisplay.textContent = this.previousValue;
        }
        
        // Show last history
        if (this.history.length > 0) {
            const lastItem = this.history[0];
            this.historyDisplay.textContent = lastItem;
        } else {
            this.historyDisplay.textContent = '';
        }
    }
    
    formatNumber(num) {
        const number = parseFloat(num);
        if (isNaN(number)) return num;
        
        return number.toLocaleString(this.currentLanguage === 'bn' ? 'bn-BD' : 'en-US', {
            maximumFractionDigits: 10
        });
    }
    
    // ===== MODAL FUNCTIONS =====
    
    showUserModal() {
        this.nameInput.value = this.userName;
        this.userModal.style.display = 'flex';
        this.playSound();
    }
    
    showHistoryModal() {
        this.updateHistoryList();
        this.historyModal.style.display = 'flex';
        this.playSound();
    }
    
    showScientificModal() {
        this.scientificModal.style.display = 'flex';
        this.playSound();
    }
    
    closeAllModals() {
        this.userModal.style.display = 'none';
        this.historyModal.style.display = 'none';
        this.scientificModal.style.display = 'none';
    }
    
    saveUserName() {
        const name = this.nameInput.value.trim();
        if (name) {
            this.userName = name;
            this.userNameElement.textContent = name;
            this.saveData();
            this.closeAllModals();
            this.showToast('User name saved!');
        }
    }
    
    saveToMemory() {
        const memoryItem = {
            value: this.currentValue,
            expression: this.expressionDisplay.textContent,
            time: new Date().toLocaleString(this.currentLanguage === 'bn' ? 'bn-BD' : 'en-US')
        };
        
        this.memory.push(memoryItem);
        this.saveData();
        this.showToast('Saved to memory!');
    }
    
    addToHistory(calculation) {
        const time = new Date().toLocaleString(this.currentLanguage === 'bn' ? 'bn-BD' : 'en-US');
        const historyItem = `${time}: ${calculation}`;
        
        this.history.unshift(historyItem);
        if (this.history.length > 50) {
            this.history.pop();
        }
        
        this.saveData();
    }
    
    updateHistoryList() {
        this.historyList.innerHTML = '';
        
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<div style="text-align: center; padding: 20px; color: #666;">No history</div>';
            return;
        }
        
        this.history.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            div.innerHTML = `
                <div class="history-expression">${item.split(': ')[1]}</div>
                <div class="history-time">${item.split(': ')[0]}</div>
            `;
            this.historyList.appendChild(div);
        });
    }
    
    clearHistory() {
        const confirmMsg = this.currentLanguage === 'bn' 
            ? 'আপনি কি সব হিস্ট্রি ডিলিট করতে চান?' 
            : 'Are you sure you want to clear all history?';
        
        if (confirm(confirmMsg)) {
            this.history = [];
            this.updateHistoryList();
            this.saveData();
            this.showToast(this.currentLanguage === 'bn' ? 'হিস্ট্রি ক্লিয়ার করা হয়েছে!' : 'History cleared!');
        }
    }
    
    shareApp() {
        if (navigator.share) {
            navigator.share({
                title: 'Smart Calculator',
                text: 'Check out this awesome calculator app!',
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            this.showToast('Link copied to clipboard!');
        }
    }
    
    // ===== UTILITY FUNCTIONS =====
    
    playSound() {
        if (this.isSoundOn) {
            const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ');
            audio.volume = 0.1;
            audio.play().catch(() => {});
        }
    }
    
    showError(message) {
        alert(message);
        this.playSound();
    }
    
    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 2000);
        
        this.playSound();
    }
    
    handleKeyboard(event) {
        if (event.key >= '0' && event.key <= '9') {
            this.inputNumber(event.key);
        } else if (event.key === '.') {
            this.inputDecimal();
        } else if (event.key === '+') {
            this.inputOperation('+');
        } else if (event.key === '-') {
            this.inputOperation('-');
        } else if (event.key === '*') {
            this.inputOperation('×');
        } else if (event.key === '/') {
            event.preventDefault();
            this.inputOperation('÷');
        } else if (event.key === 'Enter' || event.key === '=') {
            event.preventDefault();
            this.calculate();
        } else if (event.key === 'Escape') {
            this.clear();
        } else if (event.key === 'Backspace') {
            this.deleteLast();
        } else if (event.key === '%') {
            this.percent();
        }
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.calculator = new SmartCalculator();
});