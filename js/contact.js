// Web Design CA2
// Project Title: Hidden Bean (Group Project)
// Student Name: Jihye Kim
// Student Number: 26105110
// Due Date: 5 January 2027, 23:55


//Contact form validation
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    const title = document.getElementById("title");
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const countryCode = document.getElementById("countryCode");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const queryType = document.getElementById("queryType");
    const message = document.getElementById("message");

    const messageBox = document.getElementById("messageBox");
    const messageIntro = document.getElementById("messageIntro");
    const templateRows = document.getElementById("templateRows");

    const formStatus = document.getElementById("formStatus");

    const successModal = document.getElementById("successModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalOkBtn = document.getElementById("modalOkBtn");

    //Inline template definitions by enquiry type
    const templateConfigs = {
        product: [
            "- Coffee or bean name:",
            "- Where purchased (Online or In-store):"
        ],
        card: [
            "- Card type (Gift Card or Stamp Card):",
            "- Where purchased (Online or In-store):",
            "- Issue date:"
        ],
        delivery: [
            "- Bean name:",
            "- Delivery address:",
            "- Number of bags ordered:"
        ],
        complaint: [
            "- Please enter a category (1. Store & Service / 2. Product Quality / 3. Bean Delivery / 4. Gift Card Service / 5. Other):"
        ]
    };

    const introText = "Providing the information below will help us handle your enquiry more quickly.";

    //Show error message
    function showError(input, errorId, messageText) {
        document.getElementById(errorId).textContent = messageText;
        input.setAttribute("aria-invalid", "true");
    }

    //Clear error message
    function clearError(input, errorId) {
        document.getElementById(errorId).textContent = "";
        input.removeAttribute("aria-invalid");
    }

    //Build locked rows with inline answer inputs
    function renderMessageTemplate(type) {
        const labels = templateConfigs[type];
        templateRows.replaceChildren();

        if (!labels) {
            messageIntro.hidden = true;
            messageIntro.textContent = "";
            templateRows.hidden = true;
            message.value = "";
            message.hidden = false;
            return;
        }

        messageIntro.textContent = introText;
        messageIntro.hidden = false;
        templateRows.hidden = false;
        message.value = "";
        message.hidden = true;

        labels.forEach(function (labelText, idx) {
            const row = document.createElement("div");
            row.className = "templateRow";

            const label = document.createElement("span");
            label.className = "templateLabel";
            label.textContent = labelText;

            const input = document.createElement("input");
            input.type = "text";
            input.className = "templateInput";
            input.setAttribute("aria-label", labelText);
            input.dataset.index = String(idx);

            input.addEventListener("input", function () {
                clearError(message, "messageError");
                messageBox.classList.remove("isInvalid");
                formStatus.textContent = "";
            });

            row.appendChild(label);
            row.appendChild(input);
            templateRows.appendChild(row);
        });
    }

    //Collect user answers from inline template or textarea
    function getMessageSubmissionText() {
        if (!templateRows.hidden) {
            const rows = templateRows.querySelectorAll(".templateRow");
            const lines = [introText];
            let hasAnswer = false;

            rows.forEach(function (row) {
                const label = row.querySelector(".templateLabel").textContent;
                const val = row.querySelector(".templateInput").value.trim();
                if (val !== "") {
                    hasAnswer = true;
                }
                lines.push(label + " " + val);
            });

            return {
                hasContent: hasAnswer,
                formatted: lines.join("\n")
            };
        }

        const text = message.value.trim();
        return {
            hasContent: text !== "",
            formatted: text
        };
    }

    //Open and close success popup
    function openModal() {
        successModal.hidden = false;
    }

    function closeModal() {
        successModal.hidden = true;
    }

    closeModalBtn.addEventListener("click", closeModal);
    modalOkBtn.addEventListener("click", closeModal);

    successModal.addEventListener("click", function (event) {
        if (event.target === successModal) {
            closeModal();
        }
    });

    //Update template rows when enquiry type changes
    queryType.addEventListener("change", function () {
        message.value = "";
        renderMessageTemplate(queryType.value);
        clearError(message, "messageError");
        messageBox.classList.remove("isInvalid");
        formStatus.textContent = "";
    });

    //Validate contact form
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;
        let firstInvalidField = null;

        formStatus.textContent = "";
        formStatus.style.color = "";

        //Check title
        if (title.value === "") {
            showError(title, "titleError", "Please select your title.");
            isValid = false;
            firstInvalidField = firstInvalidField || title;
        } else {
            clearError(title, "titleError");
        }

        //Check first name
        if (firstName.value.trim() === "") {
            showError(firstName, "firstNameError", "Please enter your first name.");
            isValid = false;
            firstInvalidField = firstInvalidField || firstName;
        } else {
            clearError(firstName, "firstNameError");
        }

        //Check last name
        if (lastName.value.trim() === "") {
            showError(lastName, "lastNameError", "Please enter your last name.");
            isValid = false;
            firstInvalidField = firstInvalidField || lastName;
        } else {
            clearError(lastName, "lastNameError");
        }

        //Check phone number
        const phoneValue = phone.value.trim();
        const phoneDigits = phoneValue.replace(/\D/g, "");
        const fullPhoneDigits = (countryCode.value + phoneValue).replace(/\D/g, "");
        const validPhoneCharacters = /^[0-9\s()+.-]+$/.test(phoneValue);

        if (phoneValue === "") {
            showError(phone, "phoneError", "Please enter your mobile number.");
            isValid = false;
            firstInvalidField = firstInvalidField || phone;
        } else if (
            !validPhoneCharacters ||
            phoneDigits.length < 6 ||
            fullPhoneDigits.length < 7 ||
            fullPhoneDigits.length > 15
        ) {
            showError(phone, "phoneError", "Please enter a valid phone number.");
            isValid = false;
            firstInvalidField = firstInvalidField || phone;
        } else {
            clearError(phone, "phoneError");
        }

        //Check email address
        const emailValue = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailValue === "") {
            showError(email, "emailError", "Please enter your email address.");
            isValid = false;
            firstInvalidField = firstInvalidField || email;
        } else if (!emailPattern.test(emailValue)) {
            showError(email, "emailError", "Please enter a valid email address.");
            isValid = false;
            firstInvalidField = firstInvalidField || email;
        } else {
            clearError(email, "emailError");
        }

        //Check enquiry type
        if (queryType.value === "") {
            showError(queryType, "queryTypeError", "Please select an enquiry type.");
            isValid = false;
            firstInvalidField = firstInvalidField || queryType;
        } else {
            clearError(queryType, "queryTypeError");
        }

        //Check message (excluding locked template labels)
        const messageResult = getMessageSubmissionText();

        if (!messageResult.hasContent) {
            showError(message, "messageError", "Please enter your message.");
            messageBox.classList.add("isInvalid");
            isValid = false;
            if (!firstInvalidField) {
                const firstInput = !templateRows.hidden
                    ? templateRows.querySelector(".templateInput")
                    : message;
                firstInvalidField = firstInput || message;
            }
        } else {
            clearError(message, "messageError");
            messageBox.classList.remove("isInvalid");
        }

        //Display popup or error
        if (isValid) {
            contactForm.reset();
            renderMessageTemplate("");
            message.value = "";
            messageBox.classList.remove("isInvalid");
            openModal();
        } else {
            formStatus.textContent = "Please correct the highlighted fields and try again.";
            formStatus.style.color = "#d93025";

            if (firstInvalidField) {
                firstInvalidField.focus();
            }
        }

    });

    //Clear errors when user edits a field
    const fields = [
        [title, "titleError"],
        [firstName, "firstNameError"],
        [lastName, "lastNameError"],
        [phone, "phoneError"],
        [email, "emailError"],
        [queryType, "queryTypeError"],
        [message, "messageError"]
    ];

    fields.forEach(function (field) {
        const input = field[0];
        const errorId = field[1];

        input.addEventListener("input", function () {
            clearError(input, errorId);
            if (input === message) {
                messageBox.classList.remove("isInvalid");
            }
            formStatus.textContent = "";
        });

        input.addEventListener("change", function () {
            clearError(input, errorId);
            if (input === message) {
                messageBox.classList.remove("isInvalid");
            }
            formStatus.textContent = "";
        });
    });

});