import { initNavbar } from './navbar.js';
import { initConsultationForm } from './form.js';
import { initTourFilter } from './tour-filter.js'; // Nhập khẩu module lọc tour

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initConsultationForm();
    initTourFilter();
});