// Web Design CA2
// Project Title: Hidden Bean (Group Project)
// Student Name: Jihye Kim
// Student Number: 26105110
// Due Date: 5 January 2027, 23:55

document.addEventListener('DOMContentLoaded', function () {
    // Default amount
    let selectedAmount = 40;

    // Modals
    const egiftModalEl = document.getElementById('egiftModal');
    const paymentModalEl = document.getElementById('paymentModal');
    const successModalEl = document.getElementById('successModal');

    const egiftModal = egiftModalEl ? new bootstrap.Modal(egiftModalEl) : null;
    const paymentModal = paymentModalEl ? new bootstrap.Modal(paymentModalEl) : null;
    const successModal = successModalEl ? new bootstrap.Modal(successModalEl) : null;

    // Forms & inputs
    const egiftForm = document.getElementById('egiftForm');
    const paymentForm = document.getElementById('paymentForm');

    const amountButtons = document.querySelectorAll('.amount-btn');
    const totalAmountDisplay = document.getElementById('totalAmountDisplay');

    const friendEmailInput = document.getElementById('friendEmail');
    const confirmFriendEmailInput = document.getElementById('confirmFriendEmail');
    const giftMessageInput = document.getElementById('giftMessage');
    const charCounter = document.getElementById('charCounter');

    const buyerTitleInput = document.getElementById('buyerTitle');
    const firstNameInput = document.getElementById('firstName');
    const surnameInput = document.getElementById('surname');
    const buyerEmailInput = document.getElementById('buyerEmail');
    const confirmBuyerEmailInput = document.getElementById('confirmBuyerEmail');
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryDateInput = document.getElementById('expiryDate');
    const cvvCodeInput = document.getElementById('cvvCode');
    const buyerPhoneInput = document.getElementById('buyerPhone');
    const successMessageText = document.getElementById('successMessageText');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(id, msg) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = msg;
        }
    }

    function clearErrors(ids) {
        for (let i = 0; i < ids.length; i++) {
            setError(ids[i], '');
        }
    }

    function updateTotal() {
        if (totalAmountDisplay) {
            totalAmountDisplay.textContent = '€' + selectedAmount + '.00';
        }
    }

    // Amount buttons
    amountButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            amountButtons.forEach(function (b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');

            const val = Number(btn.dataset.amount);
            if (!isNaN(val)) {
                selectedAmount = val;
                updateTotal();
                setError('amountError', '');
            }
        });
    });

    const activeBtn = document.querySelector('.amount-btn.active');
    if (activeBtn && activeBtn.dataset.amount) {
        selectedAmount = Number(activeBtn.dataset.amount) || 40;
    }
    updateTotal();

    // Character counter
    function updateCounter() {
        if (!giftMessageInput || !charCounter) return;
        const maxLen = giftMessageInput.maxLength || 250;
        const left = maxLen - giftMessageInput.value.length;
        charCounter.textContent = (left < 0 ? 0 : left) + ' characters left';
    }

    if (giftMessageInput) {
        giftMessageInput.addEventListener('input', updateCounter);
        updateCounter();
    }

    // Card number formatting
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function () {
            const digits = cardNumberInput.value.replace(/\D/g, '').slice(0, 16);
            const parts = digits.match(/.{1,4}/g);
            cardNumberInput.value = parts ? parts.join(' ') : '';
        });
    }

    // Expiry date formatting
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function () {
            const digits = expiryDateInput.value.replace(/\D/g, '').slice(0, 4);
            if (digits.length >= 3) {
                expiryDateInput.value = digits.slice(0, 2) + '/' + digits.slice(2);
            } else {
                expiryDateInput.value = digits;
            }
        });
    }

    // Modal 1 validation
    if (egiftForm) {
        egiftForm.addEventListener('submit', function (e) {
            e.preventDefault();

            clearErrors(['amountError', 'friendEmailError', 'confirmFriendEmailError']);

            let valid = true;
            const friendEmail = friendEmailInput ? friendEmailInput.value.trim() : '';
            const confirmEmail = confirmFriendEmailInput ? confirmFriendEmailInput.value.trim() : '';

            if (!selectedAmount) {
                setError('amountError', 'Please select an amount.');
                valid = false;
            }

            if (!friendEmail) {
                setError('friendEmailError', "Please enter your friend's email address.");
                valid = false;
            } else if (!emailRegex.test(friendEmail)) {
                setError('friendEmailError', 'Please enter a valid email address.');
                valid = false;
            }

            if (!confirmEmail) {
                setError('confirmFriendEmailError', 'Please confirm email.');
                valid = false;
            } else if (friendEmail !== confirmEmail) {
                setError('confirmFriendEmailError', 'Email addresses do not match.');
                valid = false;
            }

            if (!valid) return;

            if (egiftModal && paymentModal && egiftModalEl) {
                egiftModalEl.addEventListener('hidden.bs.modal', function onHidden() {
                    egiftModalEl.removeEventListener('hidden.bs.modal', onHidden);
                    paymentModal.show();
                });
                egiftModal.hide();
            }
        });
    }

    // Modal 2 validation
    if (paymentForm) {
        paymentForm.addEventListener('submit', function (e) {
            e.preventDefault();

            clearErrors([
                'firstNameError',
                'surnameError',
                'buyerEmailError',
                'confirmBuyerEmailError',
                'cardNumberError',
                'expiryDateError',
                'cvvCodeError',
                'buyerPhoneError'
            ]);

            let valid = true;

            const firstName = firstNameInput ? firstNameInput.value.trim() : '';
            const surname = surnameInput ? surnameInput.value.trim() : '';
            const buyerEmail = buyerEmailInput ? buyerEmailInput.value.trim() : '';
            const confirmBuyerEmail = confirmBuyerEmailInput ? confirmBuyerEmailInput.value.trim() : '';
            const cardDigits = cardNumberInput ? cardNumberInput.value.replace(/\s+/g, '') : '';
            const expiry = expiryDateInput ? expiryDateInput.value.trim() : '';
            const cvv = cvvCodeInput ? cvvCodeInput.value.trim() : '';
            const phone = buyerPhoneInput ? buyerPhoneInput.value.trim() : '';

            if (!firstName) {
                setError('firstNameError', 'First name is required.');
                valid = false;
            }

            if (!surname) {
                setError('surnameError', 'Surname is required.');
                valid = false;
            }

            if (!buyerEmail) {
                setError('buyerEmailError', 'Email is required.');
                valid = false;
            } else if (!emailRegex.test(buyerEmail)) {
                setError('buyerEmailError', 'Enter a valid email address.');
                valid = false;
            }

            if (!confirmBuyerEmail) {
                setError('confirmBuyerEmailError', 'Please confirm email.');
                valid = false;
            } else if (buyerEmail !== confirmBuyerEmail) {
                setError('confirmBuyerEmailError', 'Emails do not match.');
                valid = false;
            }

            if (!/^\d{13,19}$/.test(cardDigits)) {
                setError('cardNumberError', 'Enter a valid card number.');
                valid = false;
            }

            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
                setError('expiryDateError', 'Use MM/YY format.');
                valid = false;
            }

            if (!/^\d{3,4}$/.test(cvv)) {
                setError('cvvCodeError', 'Enter 3 or 4 digits.');
                valid = false;
            }

            const phoneDigits = phone.replace(/\D/g, '');
            if (phoneDigits.length < 7) {
                setError('buyerPhoneError', 'Enter a valid phone number.');
                valid = false;
            }

            if (!valid) return;

            const recipient = friendEmailInput ? friendEmailInput.value.trim() : '';
            const titlePrefix = buyerTitleInput && buyerTitleInput.value ? buyerTitleInput.value + ' ' : '';

            if (successMessageText) {
                let msg = 'Thank you, ' + titlePrefix + firstName + '. Your €' + selectedAmount + '.00 eGift card has been processed';
                msg += recipient ? ' for ' + recipient : '';
                successMessageText.textContent = msg;
            }

            if (paymentModal && successModal && paymentModalEl) {
                paymentModalEl.addEventListener('hidden.bs.modal', function onHidden() {
                    paymentModalEl.removeEventListener('hidden.bs.modal', onHidden);
                    successModal.show();
                });
                paymentModal.hide();
            }

            // Reset
            if (egiftForm) egiftForm.reset();
            paymentForm.reset();
            selectedAmount = 40;
            amountButtons.forEach(function (b) {
                if (b.dataset.amount === '40') {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });
            updateTotal();
            updateCounter();
        });
    }
});

// Stamp card step-by-step image animation (loops ~2s after step 10)
document.addEventListener('DOMContentLoaded', function () {
    const baseImg = document.getElementById('stampCardBase');
    const overlayImg = document.getElementById('stampCardOverlay');
    if (!baseImg || !overlayImg) return;

    const totalSteps = 10; 
    const isTabletViewport = window.matchMedia('(max-width: 1024px)');
    const loopDelayMs = 2000;
    const frames = [];
    for (let i = 0; i <= totalSteps; i++) {
        frames.push('../images/stamp-' + i + '.png');
    }

// Keep decoded images in memory so tablets do not drop them mid-cycle
const decodedCache = [];
const readyPromise = Promise.all(
    frames.map(function (src) {
        return new Promise(function (resolve) {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
            decodedCache.push(img);
        });
    })
);

    let currentStep = 0;
    let isPlaying = false;
    let isVisible = false;
    let loopTimer = null;
    let queue = Promise.resolve();

    function wait(ms) {
        return new Promise(function (resolve) {
            setTimeout(resolve, ms);
        });
    }

    function clearLoopTimer() {
        if (loopTimer !== null) {
            clearTimeout(loopTimer);
            loopTimer = null;
        }
    }

    function setInstant(step) {
        const clamped = Math.max(0, Math.min(totalSteps, step));
        overlayImg.style.transition = 'none';
        overlayImg.classList.remove('is-visible');
        baseImg.src = frames[clamped];
        if (!isTabletViewport.matches) {
            overlayImg.src = frames[clamped];
        }
        currentStep = clamped;
    }

    function runStep(targetStep, instant) {
    const clamped = Math.max(0, Math.min(totalSteps, targetStep));

    queue = queue.then(async function () {
        await readyPromise;

        if (instant || isTabletViewport.matches) {
                setInstant(clamped);
                await wait(instant ? 30 : 320);
                return;
            }

        if (clamped === currentStep) return;

        overlayImg.style.transition = 'none';
        overlayImg.classList.remove('is-visible');
        overlayImg.src = frames[clamped];

        await new Promise(function (resolve) {
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    overlayImg.style.transition = 'opacity 0.22s ease';
                    overlayImg.classList.add('is-visible');
                    resolve();
                });
            });
        });

        await wait(240);

        baseImg.src = frames[clamped];
        await new Promise(function (resolve) {
            requestAnimationFrame(function () {
                overlayImg.style.transition = 'none';
                overlayImg.classList.remove('is-visible');
                currentStep = clamped;
                resolve();
            });
        });

        await wait(120);
    });

    return queue;
}

    async function playCycle() {
        if (isPlaying) return;
        isPlaying = true;

        await readyPromise;
        await runStep(0, true);

        for (let i = 1; i <= totalSteps; i++) {
            await runStep(i, false);
        }

        isPlaying = false;

        if (isVisible) {
            clearLoopTimer();
            loopTimer = setTimeout(function () {
                if (isVisible) {
                    playCycle();
                }
            }, loopDelayMs);
        }
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible) {
                playCycle();
            } else {
                clearLoopTimer();
            }
        });
    }, { threshold: 0.4 });

    observer.observe(baseImg);

    baseImg.addEventListener('click', function () {
        clearLoopTimer();
        const nextStep = currentStep >= totalSteps ? 0 : currentStep + 1;
        runStep(nextStep, nextStep === 0);
    });
});