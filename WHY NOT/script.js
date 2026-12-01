document.addEventListener('DOMContentLoaded', function() {
    

    var modal = document.getElementById('auth-modal');
    var authBtn = document.getElementById('auth-btn');
    var closeBtn = document.getElementById('close-modal');
    var tabBtns = document.querySelectorAll('.tab-btn');
    var forms = document.querySelectorAll('.auth-form');


    authBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('show');
    });


    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
    });


    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {

            tabBtns.forEach(b => b.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));

            this.classList.add('active');

            var targetId = this.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    var loginForm = document.getElementById('login-form');
    var registerForm = document.getElementById('register-form');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        var formData = new FormData(this);
        var data = Object.fromEntries(formData.entries());
        
        console.log("Отправка на сервер (Вход):", data);
        alert("Данные для входа отправлены в консоль (F12)");
        
        
        modal.classList.remove('show');
        this.reset();
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var formData = new FormData(this);
        var data = Object.fromEntries(formData.entries());
        
        console.log("Отправка на сервер (Регистрация):", data);
        alert("Данные для регистрации отправлены в консоль (F12)");
        
        modal.classList.remove('show');
        this.reset();
    });

    var gridItems = document.querySelectorAll('.grid-item img');
    gridItems.forEach(function(img) {
        img.addEventListener('mouseenter', function() {
            this.style.opacity = '0.9';
        });
        img.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });
});