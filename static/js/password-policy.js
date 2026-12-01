// ONE ITMA 비밀번호 정책 브라우저 검사
// - 서버 `_validate_password_by_policy`(auth.py·admin.py)와 같은 규칙·문구로 전송 전에 검사
// - 위반 시 전송을 막고 입력란에 빨간 테두리와 사유를 표시 (화면은 그대로 유지)
// - 정책 값: 템플릿에서 window.itmaPasswordPolicy로 주입 (app.py context processor)
(function () {
    const SPECIAL_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";
    const FEEDBACK_CLASS = "itma-password-policy-feedback";

    function checkPassword(password) {
        const policy = window.itmaPasswordPolicy;
        if (!policy) return "";
        const value = String(password || "");
        const minLength = Number(policy.min_length) || 0;
        if (value.length < minLength) return `비밀번호는 최소 ${minLength}자 이상이어야 합니다.`;
        if (policy.require_uppercase && !/[A-Z]/.test(value)) return "비밀번호에 대문자를 1자 이상 포함해야 합니다.";
        if (policy.require_lowercase && !/[a-z]/.test(value)) return "비밀번호에 소문자를 1자 이상 포함해야 합니다.";
        if (policy.require_number && !/[0-9]/.test(value)) return "비밀번호에 숫자를 1자 이상 포함해야 합니다.";
        if (policy.require_special && !Array.from(value).some((ch) => SPECIAL_CHARS.includes(ch))) {
            return "비밀번호에 특수문자를 1자 이상 포함해야 합니다.";
        }
        return "";
    }

    function clearError(input) {
        if (!input) return;
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        const feedback = input.parentElement?.querySelector(`.${FEEDBACK_CLASS}`);
        if (feedback) feedback.remove();
    }

    function showError(input, message) {
        clearError(input);
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        const feedback = document.createElement("div");
        feedback.className = `invalid-feedback d-block ${FEEDBACK_CLASS}`;
        feedback.textContent = message;
        input.insertAdjacentElement("afterend", feedback);
    }

    // 검사 통과 시 true. 비워 둘 수 있는 칸(optional)은 빈 값이면 검사하지 않음
    function validateInput(input, options = {}) {
        if (!input) return true;
        const value = String(input.value || "");
        if (!value && options.optional) {
            clearError(input);
            return true;
        }
        const message = checkPassword(value);
        if (!message) {
            clearError(input);
            return true;
        }
        showError(input, message);
        input.focus();
        return false;
    }

    function bindForms() {
        document.querySelectorAll(".password-policy-hint").forEach((hint) => {
            const input = hint.previousElementSibling;
            if (!input || !input.matches('input[type="password"]')) return;
            if (input.dataset.passwordPolicyBound === "1") return;
            input.dataset.passwordPolicyBound = "1";
            input.addEventListener("input", () => clearError(input));
            const form = input.form;
            // 비동기 저장 폼(data-password-policy="manual")은 자체 저장 함수에서 validateInput 호출
            if (!form || form.dataset.passwordPolicy === "manual") return;
            form.addEventListener("submit", (e) => {
                if (!validateInput(input, { optional: !input.required })) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                }
            });
        });
    }

    window.itmaPasswordPolicyCheck = {
        validateInput,
        clearError,
        // 보안 설정 저장 후 새 정책으로 갱신
        setPolicy(policy) {
            if (policy && typeof policy === "object") window.itmaPasswordPolicy = policy;
        },
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindForms);
    } else {
        bindForms();
    }
})();
