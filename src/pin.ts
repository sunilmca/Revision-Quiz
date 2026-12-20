import { element } from "./dom";

const PIN_SALT = 'AKJqp+yll4sOwmhPFeIGdg==';
const PIN_HASH = '41MuCh9r98ValBN4xhwMu4CR9NB8r4x33Oj+Gx1605A=';
const MASTER_PIN_HASH = 'ePtF+pVDTizvXMAXraW6YEMK3PK0Nrg+v2mcVrqoh5c=';
const PIN_SESSION_KEY = 'revision-quiz-unlocked';
const PIN_STORAGE_KEY = 'revision-quiz-pin-record-v2';

function bytesToBase64(bytes: ArrayBuffer | Uint8Array) {
    let binary = '';
    (bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)).forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary);
}

async function derivePinHash(pin: string, saltBase64 = PIN_SALT) {
    const salt = Uint8Array.from(atob(saltBase64), char => char.charCodeAt(0));
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' }, key, 256);
    return bytesToBase64(bits);
}

function getPinRecord() {
    try {
        const stored = JSON.parse(localStorage.getItem(PIN_STORAGE_KEY) ?? "null");
        if (stored?.salt && stored?.hash) return stored;
    } catch (error) {
        console.warn('Could not read the saved PIN:', error);
    }
    return { salt: PIN_SALT, hash: PIN_HASH };
}

async function unlockQuiz(pin: string, record = getPinRecord()) {
    return (await derivePinHash(pin, record.salt)) === record.hash;
}

export function initPinGate(onUnlock: (role: 'regular' | 'master') => Promise<void>) {
    const moreMenu = element("more-menu");
    const pinForm = element<HTMLFormElement>('pin-form');
    const pinInput = element<HTMLInputElement>('pin-input');
    const pinError = element('pin-gate__error');
    const pinGate = element('pin-gate');
    const changePinModal = element('change-pin-modal');
    const changePinForm = element<HTMLFormElement>('change-pin-form');
    const changePinError = element('change-pin-error');

    element('btn-switch-pin').addEventListener('click', () => {
        sessionStorage.removeItem(PIN_SESSION_KEY);
        window.location.reload();
    });

    function closeChangePin() {
        changePinForm.reset();
        changePinError.textContent = '';
        changePinModal.hidden = true;
    }

    document.getElementById('btn-change-pin')?.addEventListener('click', () => {
        moreMenu.hidden = true;
        element('btn-more-menu').classList.remove('more-menu--open');
        changePinModal.hidden = false;
        (changePinForm.elements.namedItem('currentPin') as HTMLInputElement).focus();
    });
    element('btn-cancel-change-pin').addEventListener('click', closeChangePin);

    changePinForm.addEventListener('submit', async event => {
        event.preventDefault();
        changePinError.textContent = '';
        const currentPin = (changePinForm.elements.namedItem('currentPin') as HTMLInputElement).value;
        const newPin = (changePinForm.elements.namedItem('newPin') as HTMLInputElement).value;
        const confirmPin = (changePinForm.elements.namedItem('confirmPin') as HTMLInputElement).value;
        if (newPin.length !== 5 || !/^\d{5}$/.test(newPin)) {
            changePinError.textContent = 'The new PIN must contain exactly five digits.';
            return;
        }
        if (newPin !== confirmPin) {
            changePinError.textContent = 'The new PINs do not match.';
            return;
        }
        try {
            if (!await unlockQuiz(currentPin)) {
                changePinError.textContent = 'Current PIN is incorrect.';
                return;
            }
            const saltBytes = crypto.getRandomValues(new Uint8Array(16));
            const salt = bytesToBase64(saltBytes);
            const hash = await derivePinHash(newPin, salt);
            localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify({ salt, hash }));
            closeChangePin();
            alert('PIN changed successfully for this browser.');
        } catch (error) {
            changePinError.textContent = 'Unable to save the new PIN in this browser.';
            console.error(error);
        }
    });

    function startQuiz(role: 'regular' | 'master') {
        document.body.classList.remove('locked');
        pinGate.remove();
        void onUnlock(role);
    }

    const sessionRole = sessionStorage.getItem(PIN_SESSION_KEY);
    if (sessionRole === 'regular' || sessionRole === 'master') {
        startQuiz(sessionRole);
    } else {
        pinInput.focus();
        pinForm.addEventListener('submit', async event => {
            event.preventDefault();
            pinError.textContent = '';
            const submit = pinForm.querySelector<HTMLButtonElement>('button[type="submit"]')!;
            submit.disabled = true;
            try {
                const master = await derivePinHash(pinInput.value) === MASTER_PIN_HASH;
                if (master || await unlockQuiz(pinInput.value)) {
                    const role = master ? 'master' : 'regular';
                    sessionStorage.setItem(PIN_SESSION_KEY, role);
                    startQuiz(role);
                } else {
                    pinError.textContent = 'Incorrect PIN.';
                    pinInput.select();
                }
            } catch (error) {
                pinError.textContent = 'Unable to verify the PIN in this browser.';
                console.error(error);
            } finally {
                submit.disabled = false;
            }
        });
    }
}
