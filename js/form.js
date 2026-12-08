export function initConsultationForm() {
    const scriptURL = 'https://script.google.com/macros/s/AKfycbw76XRHtqAcTYy8JR7Ad4po0JyG8xT8-Dzb1AElY4f4A2Bn4z4_ENgds1EGMJaGfGWT/exec'; 
    const form = document.getElementById('consultation-form');
    const btnSubmit = document.getElementById('btn-submit');
    
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phone-error');
    
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    
    const successBanner = document.getElementById('form-success-banner');

    if (!form || !btnSubmit) return;

    // Xóa lỗi ô phone khi gõ lại
    phoneInput.addEventListener('input', () => {
        phoneInput.classList.remove('error-input');
        phoneError.innerText = '';
        phoneError.classList.remove('show');
        successBanner.classList.remove('show');
    });

    // Xóa lỗi ô email khi gõ lại
    emailInput.addEventListener('input', () => {
        emailInput.classList.remove('error-input');
        emailError.innerText = '';
        emailError.classList.remove('show');
        successBanner.classList.remove('show');
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        
        successBanner.classList.remove('show');

        // 1. Kiểm tra số điện thoại
        const phoneVal = phoneInput.value.trim();
        const phoneRegex = /^0\d{9}$/;
        if (!phoneRegex.test(phoneVal)) {
            phoneInput.classList.add('error-input');
            phoneError.innerText = '⚠️ Số điện thoại không hợp lệ (phải bắt đầu bằng số 0 và gồm đúng 10 chữ số).';
            phoneError.classList.add('show');
            phoneInput.focus();
            return;
        }

        // 2. Kiểm tra định dạng Email
        const emailVal = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            emailInput.classList.add('error-input');
            emailError.innerText = '⚠️ Địa chỉ email không đúng định dạng (Ví dụ: name@example.com).';
            emailError.classList.add('show');
            emailInput.focus();
            return;
        }

        // Gửi dữ liệu
        btnSubmit.disabled = true;
        btnSubmit.innerText = 'Đang gửi...';

        fetch(scriptURL, { 
            method: 'POST', 
            body: new FormData(form),
            mode: 'no-cors' 
        })
        .then(() => {
            successBanner.innerText = '🎉 Đăng ký tư vấn thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.';
            successBanner.classList.add('show');
            
            form.reset(); 
            btnSubmit.disabled = false;
            btnSubmit.innerText = 'Gửi Đăng Ký Ngay';
        })
        .catch(error => {
            console.error('Error!', error.message);
            alert('❌ Có lỗi kết nối, vui lòng thử lại sau.');
            btnSubmit.disabled = false;
            btnSubmit.innerText = 'Gửi Đăng Ký Ngay';
        });
    });
}