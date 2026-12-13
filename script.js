const DRAFT_KEY = 'voyager_subscribe_draft';

const form = document.querySelector('.subscribe-form');
const nameInput = document.getElementById('subscriber-name');
const emailInput = document.getElementById('email');
const emailFeedback = document.getElementById('email-feedback'); 
const submitBtn = document.getElementById('submit-btn');
const greetingMsg = document.getElementById('greeting-message');
const message = document.getElementById('result-message');
const planStarlight = document.getElementById('plan-starlight');
const planDeepspace = document.getElementById('plan-deepspace');
const vipArea = document.getElementById('vip-area');
const vipKitCheck = document.getElementById('vip-kit-check');
const addressField = document.getElementById('address-field');
const addressInput = document.getElementById('address');

const step1El = document.getElementById('step-1');
const step2El = document.getElementById('step-2');
const stepIndicator = document.getElementById('step-indicator');
const stepItems = document.querySelectorAll('.step-item');
const nextStepBtn = document.getElementById('next-step-btn');
const prevStepBtn = document.getElementById('prev-step-btn');
const restoreBanner = document.getElementById('restore-banner');
const bannerResetBtn = document.getElementById('banner-reset-btn');
const resetStep1Btn = document.getElementById('reset-step1-btn');
const resetStep2Btn = document.getElementById('reset-step2-btn');

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

const ticketArea = document.getElementById('ticket-area');
const ticketName = document.getElementById('ticket-name');
const ticketPlan = document.getElementById('ticket-plan');
const ticketNumber = document.getElementById('ticket-number');
const ticketAddressRow = document.getElementById('ticket-address-row');
const ticketAddress = document.getElementById('ticket-address');
const goArchiveBtn = document.getElementById('go-archive-btn');
const newTicketBtn = document.getElementById('new-ticket-btn');
const cancelTicketBtn = document.getElementById('cancel-ticket-btn');
const ticketEmail = document.getElementById('ticket-email');
const ticketSeat = document.getElementById('ticket-seat');
const ticketHeader = document.getElementById('ticket-header');
const ticketGate = document.getElementById('ticket-gate');
const ticketTime = document.getElementById('ticket-time');

const navContainer = document.getElementById('nav-container');
const menuToggleBtn = document.getElementById('menu-toggle');
const primaryMenu = document.getElementById('primary-menu');
const navLinks = document.querySelectorAll('.nav-list a');

const filterBtns = document.querySelectorAll('.filter-btn');
const archiveCards = document.querySelectorAll('.archive-card');
const archiveList = document.getElementById('archive-list');
const countNumber = document.getElementById('count-number');
const emptyState = document.getElementById('empty-state');
const emptyMessage = document.getElementById('empty-message');

const previewBtns = document.querySelectorAll('.archive-preview-btn');
const articleModal = document.getElementById('article-modal');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalDate = document.getElementById('modal-date');
const modalDesc = document.getElementById('modal-desc');
const modalPoints = document.getElementById('modal-points');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalSubscribeBtn = document.getElementById('modal-subscribe-btn');
const modalCloseTriggers = document.querySelectorAll('[data-modal-close]');

const accordionTriggers = document.querySelectorAll('.accordion-trigger');

let currentStep = 1;
let lastIssuedFilter = 'all';

const articleData = {
    'article-1': {
        category: 'starlight',
        badgeText: '스타라이트',
        badgeClass: 'badge-star',
        title: '오리온자리에 얽힌 겨울밤의 신화',
        date: '2026. 11. 06 발행',
        desc: '겨울철 남쪽 하늘에서 가장 먼저 눈에 띄는 오리온자리. 붉게 빛나는 베텔게우스와 푸른 리겔 사이에 숨겨진 그리스 신화와 맨눈 관측 팁을 소개합니다.',
        points: [
            '도심에서도 쉽게 찾는 오리온의 허리띠(삼태성) 길잡이',
            '겨울철 대삼각형과 함께 감상하는 밤하늘 산책 코스',
            '천체 사진가가 들려주는 오리온 대성운 촬영 비하인드'
        ]
    },
    'article-2': {
        category: 'deepspace',
        badgeText: '딥 스페이스',
        badgeClass: 'badge-deep',
        title: '스페이스X 스타십, 5차 시험비행의 의미',
        date: '2026. 10. 30 발행',
        desc: '초대형 발사체 재사용 기술의 분수령이 된 스타십 5차 시험비행을 분석합니다. 발사 비용 절감이 글로벌 위성 통신과 달 탐사 산업에 미칠 파급력을 짚어봅니다.',
        points: [
            '슈퍼헤비 부스터 회수 기술이 가져올 발사 단가 혁신',
            '아르테미스 유인 달 착륙 프로젝트 일정에 미치는 영향',
            '국내외 우주 발사체 스타트업의 대응 전략 분석'
        ]
    },
    'article-3': {
        category: 'starlight',
        badgeText: '스타라이트',
        badgeClass: 'badge-star',
        title: '도심 속 별보기 좋은 숨은 명소 TOP 3',
        date: '2026. 10. 23 발행',
        desc: '멀리 떠나지 않아도 퇴근 후 가볍게 들러 밤하늘을 올려다볼 수 있는 수도권 인근 관측 스팟 3곳과 준비물 체크리스트를 정리했습니다.',
        points: [
            '광해가 적고 접근성이 뛰어난 야간 산책 포인트 3선',
            '별자리 앱 활용법과 눈의 암순응을 돕는 붉은 손전등 팁',
            '초보자를 위한 스마트폰 야간 별 사진 촬영 설정'
        ]
    },
    'article-4': {
        category: 'deepspace',
        badgeText: '딥 스페이스',
        badgeClass: 'badge-deep',
        title: '제임스 웹이 포착한 우주 먼지의 비밀',
        date: '2026. 10. 16 발행',
        desc: '적외선 관측을 통해 베일을 벗은 초기 우주의 성간 먼지 데이터를 해석합니다. 행성 탄생의 실마리와 차세대 우주 망원경 개발 동향을 함께 다룹니다.',
        points: [
            '허블 망원경과 비교한 제임스 웹 적외선 관측의 강점',
            '초기 은하 형성 과정에서 우주 먼지가 수행하는 역할',
            '천문학 빅데이터 분석에 도입되는 AI 기술 사례'
        ]
    }
};

function setResultMessage(text, type = '') {
    message.innerText = text;
    message.classList.remove('status-error', 'status-info');
    if (type) {
        message.classList.add(`status-${type}`);
    }
}

function showFormView() {
    ticketArea.hidden = true;
    form.hidden = false;
    greetingMsg.hidden = false;
    stepIndicator.hidden = false;
}

function showTicketView() {
    form.hidden = true;
    greetingMsg.hidden = true;
    stepIndicator.hidden = true;
    ticketArea.hidden = false;
}

function saveDraft() {
    const draft = {
        step: currentStep,
        starlight: planStarlight.checked,
        deepspace: planDeepspace.checked,
        vipKit: vipKitCheck.checked,
        name: nameInput.value,
        email: emailInput.value,
        address: addressInput.value
    };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

function clearDraft() {
    sessionStorage.removeItem(DRAFT_KEY);
}

function updateStepUI(step) {
    currentStep = step;
    step1El.hidden = step !== 1;
    step2El.hidden = step !== 2;

    stepItems.forEach(item => {
        const itemStep = Number(item.getAttribute('data-step'));
        item.classList.remove('active', 'completed');
        item.removeAttribute('aria-current');

        if (itemStep === step) {
            item.classList.add('active');
            item.setAttribute('aria-current', 'step');
        } else if (itemStep < step) {
            item.classList.add('completed');
        }
    });
}

function updateGreeting() {
    const currentName = nameInput.value.trim();
    if (currentName.length > 0) {
        greetingMsg.innerText = `✨ ${currentName}님, 환영합니다! 궤도 정보를 확인해 주세요.`;
        greetingMsg.classList.add('active');
    } else if (currentStep === 2) {
        greetingMsg.innerText = '이름과 이메일을 입력하여 탑승권을 발급받아 보세요!';
        greetingMsg.classList.remove('active');
    } else {
        greetingMsg.innerText = '원하는 궤도를 선택하고 탑승을 시작해 보세요!';
        greetingMsg.classList.remove('active');
    }
}

function updateEmailFeedback() {
    const currentEmail = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailFeedback.classList.remove('is-error', 'is-valid');

    if (currentEmail === '') {
        emailFeedback.innerText = '수신 가능한 이메일을 입력해 주세요.';
    } else if (!emailRegex.test(currentEmail)) {
        emailFeedback.classList.add('is-error');
        emailFeedback.innerText = "⚠ [오류] 이메일 주소에 '@'와 도메인(.)을 정확히 포함해 주세요.";
    } else {
        emailFeedback.classList.add('is-valid');
        emailFeedback.innerText = '✓ [확인] 올바른 이메일 형식입니다.';
    }
}

function updateVipAddressField() {
    if (vipKitCheck.checked) {
        addressField.hidden = false;
        addressInput.disabled = false;
    } else {
        addressField.hidden = true;
        addressInput.disabled = true;
        addressInput.value = '';
    }
}

function updatePlanTheme() {
    const isStar = planStarlight.checked;
    const isDeep = planDeepspace.checked;
    
    document.body.classList.remove('theme-starlight', 'theme-deepspace');
    submitBtn.classList.remove('btn-default', 'btn-starlight', 'btn-deepspace', 'btn-vip');
    
    if (isStar && isDeep) {
        vipArea.hidden = false;
        document.body.classList.add('theme-starlight');
        submitBtn.classList.add('btn-vip');
        submitBtn.innerText = '통합 궤도(VIP) 탑승하기';
    } else {
        vipArea.hidden = true;
        vipKitCheck.checked = false;
        updateVipAddressField();
        
        if (isStar) {
            document.body.classList.add('theme-starlight');
            submitBtn.classList.add('btn-starlight');
            submitBtn.innerText = '스타라이트 탑승하기';
        } else if (isDeep) {
            document.body.classList.add('theme-deepspace');
            submitBtn.classList.add('btn-deepspace');
            submitBtn.innerText = '딥 스페이스 탑승하기';
        } else {
            submitBtn.classList.add('btn-default');
            submitBtn.innerText = '보이저스 노트 탑승하기';
        }
    }
}

function resetDraftForm() {
    planStarlight.checked = false;
    planDeepspace.checked = false;
    vipKitCheck.checked = false;
    nameInput.value = '';
    emailInput.value = '';
    addressInput.value = '';
    setResultMessage('');
    restoreBanner.hidden = true;

    updateStepUI(1);
    updatePlanTheme();
    updateGreeting();
    updateEmailFeedback();
    clearDraft();
}

function restoreDraft() {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return;

    let draft;
    try {
        draft = JSON.parse(raw);
    } catch (e) {
        clearDraft();
        return;
    }

    const hasData = draft.step === 2 || draft.starlight || draft.deepspace || draft.vipKit || draft.name || draft.email || draft.address;
    if (!hasData) return;

    planStarlight.checked = Boolean(draft.starlight);
    planDeepspace.checked = Boolean(draft.deepspace);
    updatePlanTheme();

    if (draft.starlight && draft.deepspace) {
        vipKitCheck.checked = Boolean(draft.vipKit);
        updateVipAddressField();
    }

    nameInput.value = draft.name || '';
    emailInput.value = draft.email || '';
    if (vipKitCheck.checked) {
        addressInput.value = draft.address || '';
    }

    updateStepUI(draft.step === 2 ? 2 : 1);
    updateGreeting();
    updateEmailFeedback();
    restoreBanner.hidden = false;
}

nextStepBtn.addEventListener('click', function() {
    if (!planStarlight.checked && !planDeepspace.checked) {
        setResultMessage('⚠ [오류] 최소 하나의 궤도를 선택해 주세요.', 'error');
        return;
    }
    setResultMessage('');
    updateStepUI(2);
    updateGreeting();
    saveDraft();
    nameInput.focus();
});

prevStepBtn.addEventListener('click', function() {
    setResultMessage('');
    updateStepUI(1);
    updateGreeting();
    saveDraft();
});

[bannerResetBtn, resetStep1Btn, resetStep2Btn].forEach(btn => {
    btn.addEventListener('click', function() {
        resetDraftForm();
        setResultMessage('ℹ [안내] 작성 내용을 초기화했습니다. 1단계부터 다시 시작해 주세요.', 'info');
    });
});

let lastFocusedElement = null;
let currentModalCategory = null;

function openModal(articleId, triggerEl) {
    const data = articleData[articleId];
    if (!data) return;

    lastFocusedElement = triggerEl;
    currentModalCategory = data.category;

    modalBadge.textContent = data.badgeText;
    modalBadge.className = `card-badge ${data.badgeClass}`;
    modalTitle.textContent = data.title;
    modalDate.textContent = data.date;
    modalDesc.textContent = data.desc;
    modalPoints.innerHTML = data.points.map(point => `<li>${point}</li>`).join('');

    articleModal.hidden = false;
    document.body.classList.add('no-scroll');
    modalCloseBtn.focus();
}

function closeModal() {
    if (articleModal.hidden) return;
    articleModal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

previewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const articleId = this.getAttribute('data-article-id');
        openModal(articleId, this);
    });
});

modalCloseBtn.addEventListener('click', closeModal);

modalCloseTriggers.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

articleModal.addEventListener('click', function(event) {
    if (event.target === articleModal) {
        closeModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && !articleModal.hidden) {
        closeModal();
    }
});

modalSubscribeBtn.addEventListener('click', function() {
    const selectedCategory = currentModalCategory;
    closeModal();
    showFormView();

    if (selectedCategory === 'starlight') {
        planStarlight.checked = true;
    } else if (selectedCategory === 'deepspace') {
        planDeepspace.checked = true;
    }
    updatePlanTheme();
    updateStepUI(2);
    updateGreeting();
    saveDraft();

    document.getElementById('subscribe').scrollIntoView({ behavior: 'smooth' });
    nameInput.focus({ preventScroll: true });
});

function toggleAccordion(trigger) {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    const panelId = trigger.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    const item = trigger.closest('.accordion-item');
    const statusText = trigger.querySelector('.accordion-status');

    trigger.setAttribute('aria-expanded', String(!isExpanded));
    panel.hidden = isExpanded;
    item.classList.toggle('is-open', !isExpanded);
    statusText.textContent = isExpanded ? '열기 +' : '닫기 −';
}

accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
        toggleAccordion(this);
    });
});

nameInput.addEventListener('input', function() {
    updateGreeting();
    saveDraft();
});

emailInput.addEventListener('input', function() {
    updateEmailFeedback();
    saveDraft();
});

addressInput.addEventListener('input', saveDraft);

planStarlight.addEventListener('change', function() {
    updatePlanTheme();
    saveDraft();
});

planDeepspace.addEventListener('change', function() {
    updatePlanTheme();
    saveDraft();
});

vipKitCheck.addEventListener('change', function() {
    updateVipAddressField();
    saveDraft();
});

tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });
        tabContents.forEach(content => content.classList.remove('active'));

        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const userName = nameInput.value.trim();
    const userEmail = emailInput.value.trim();
    const isStar = planStarlight.checked;
    const isDeep = planDeepspace.checked;
    const isKitChecked = vipKitCheck.checked;
    const userAddress = addressInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!isStar && !isDeep) {
        updateStepUI(1);
        setResultMessage('⚠ [오류] 최소 하나의 궤도를 선택해 주세요.', 'error');
        return;
    }
    if (userName === '') {
        setResultMessage('⚠ [오류] 이름을 입력해 주세요.', 'error');
        return;
    } 
    if (userEmail === '' || !emailRegex.test(userEmail)) {
        setResultMessage('⚠ [오류] 유효한 이메일 주소를 입력해 주세요. (@ 포함)', 'error');
        return;
    } 
    if (isKitChecked && userAddress === '') {
        setResultMessage('⚠ [오류] 실물 매거진을 받을 배송지 주소를 입력해 주세요.', 'error');
        return;
    }
    
    setResultMessage('');
    
    const originalBtnText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = '탑승권 발급 중... 🚀';

    setTimeout(function() {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;

        clearDraft();
        restoreBanner.hidden = true;
        ticketHeader.classList.remove('header-starlight', 'header-deepspace');
        
        if (isStar && isDeep) {
            ticketPlan.innerText = '통합 궤도 (VIP)';
            ticketHeader.classList.add('header-starlight');
            lastIssuedFilter = 'all';
        } else if (isStar) {
            ticketPlan.innerText = '스타라이트 라운지';
            ticketHeader.classList.add('header-starlight');
            lastIssuedFilter = 'starlight';
        } else if (isDeep) {
            ticketPlan.innerText = '딥 스페이스 랩';
            ticketHeader.classList.add('header-deepspace');
            lastIssuedFilter = 'deepspace';
        }

        ticketName.innerText = userName;
        ticketEmail.innerText = userEmail;

        if (isKitChecked && userAddress !== '') {
            ticketAddress.innerText = userAddress;
            ticketAddressRow.hidden = false;
        } else {
            ticketAddress.innerText = '';
            ticketAddressRow.hidden = true;
        }
        
        const zones = ['ALPHA', 'NEBULA', 'ORION', 'NOVA', 'ECHO'];
        ticketSeat.innerText = `${zones[Math.floor(Math.random() * zones.length)]} - ${Math.floor(Math.random() * 99) + 1}`;
        ticketNumber.innerText = `VN-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
        const gates = ['G-01', 'G-07', 'G-42', 'H-99', 'S-11'];
        ticketGate.innerText = gates[Math.floor(Math.random() * gates.length)];
        const randomHour = Math.floor(Math.random() * (23 - 5 + 1)) + 5; 
        const randomMinute = ['00', '15', '30', '45'][Math.floor(Math.random() * 4)];
        ticketTime.innerText = `${randomHour.toString().padStart(2, '0')}:${randomMinute}`;
        
        showTicketView();
    }, 1500);
});

goArchiveBtn.addEventListener('click', function() {
    applyArchiveFilter(lastIssuedFilter);
    document.getElementById('archive').scrollIntoView({ behavior: 'smooth' });
});

newTicketBtn.addEventListener('click', function() {
    resetDraftForm();
    showFormView();
    setResultMessage('ℹ [안내] 새로운 탑승 신청을 시작합니다. 원하는 궤도를 선택해 주세요.', 'info');
});

cancelTicketBtn.addEventListener('click', function() {
    if (confirm('정말 탑승을 취소하시겠습니까?\n취소하더라도 기존에 입력한 정보는 유지됩니다.')) {
        showFormView();
        updateStepUI(1);
        saveDraft();
        setResultMessage('ℹ [안내] 탑승이 취소되었습니다. 궤도를 다시 확인하고 설정해 주세요.', 'info');
    }
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 250) {
        navContainer.classList.add('is-sticky');
    } else {
        navContainer.classList.remove('is-sticky');
    }
});

const overlay = document.createElement('div');
overlay.classList.add('menu-overlay');
document.body.appendChild(overlay);

function toggleMenu(forceClose = false) {
    const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
    const willExpand = forceClose ? false : !isExpanded;
    
    menuToggleBtn.setAttribute('aria-expanded', willExpand);
    
    if (willExpand) {
        primaryMenu.classList.add('open');
        overlay.classList.add('show');
        document.body.classList.add('no-scroll');
    } else {
        primaryMenu.classList.remove('open');
        overlay.classList.remove('show');
        document.body.classList.remove('no-scroll');
    }
}

if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', () => toggleMenu());
}

overlay.addEventListener('click', () => toggleMenu(true));

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            toggleMenu(true);
        }
    });
});

const sections = document.querySelectorAll('main > section');
const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -60% 0px', 
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

function applyArchiveFilter(filterValue) {
    if (!archiveList || archiveCards.length === 0) return;

    filterBtns.forEach(btn => {
        const isSelected = btn.getAttribute('data-filter') === filterValue;
        btn.setAttribute('aria-pressed', String(isSelected));
    });

    let visibleCount = 0;

    archiveCards.forEach(card => {
        const shouldShow = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount++;
    });

    countNumber.innerText = visibleCount;

    if (visibleCount === 0) {
        archiveList.hidden = true;
        emptyState.hidden = false;
        emptyMessage.innerText = '선택한 조건에 맞는 아티클이 없습니다.';
    } else {
        archiveList.hidden = false;
        emptyState.hidden = true;
    }
}

if (archiveList) {
    if (archiveCards.length === 0) {
        archiveList.hidden = true;
        emptyState.hidden = false;
        emptyMessage.innerText = '아직 발행된 아티클이 없습니다. 곧 첫 번째 아티클이 발행될 예정입니다.';
        countNumber.innerText = '0';
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (archiveCards.length === 0) return;
            applyArchiveFilter(btn.getAttribute('data-filter'));
        });
    });
}

restoreDraft();