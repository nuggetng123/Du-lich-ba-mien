import { initNavbar } from './navbar.js';
import { initConsultationForm } from './form.js';
import { initTourFilter } from './tour-filter.js';
import './backtotop.js';

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initConsultationForm();
    initTourFilter();
});