/* Updated register.js - STRICT DOMAIN WHITELIST EDITION */

function validateAndRegister() {
    // 1. Get Values
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const dob = document.getElementById('dob').value;
    const email = document.getElementById('email').value.trim();
    const contact = document.getElementById('contact').value;
    const address = document.getElementById('address').value.trim();

    // Junk Words List (Profanity filter)
    const junkWords = ['test', 'demo', 'admin', 'user', 'fart', 'stupid', 'dummy', 'abcd', 'xyz', 'qwer', 'asdf', 'rrrr'];

    // --- NEW: ALLOWED EMAIL DOMAINS LIST ---
    const allowedDomains = [
        'gmail.com', 
        'yahoo.com', 
        'outlook.com', 
        'hotmail.com', 
        'icloud.com', 
        'tcs.com', 
        'rediffmail.com'
    ];

    // 2. Mandatory Fields Check
    if(!fname || !lname || !dob || !email || !contact || !address) {
        alert("All fields are mandatory.");
        return;
    }

    // --- 3. NAME VALIDATION ---
    const namePattern = /^[A-Za-z\s]+$/;
    if (!namePattern.test(fname) || !namePattern.test(lname)) { alert("Names must contain only alphabets."); return; }
    
    // Check if First and Last Name are the SAME
    if (fname.toLowerCase() === lname.toLowerCase()) {
        alert("Error: First Name and Last Name cannot be the same.");
        return;
    }

    // Check for junk words
    if (junkWords.includes(fname.toLowerCase()) || junkWords.includes(lname.toLowerCase())) {
        alert("Error: Please enter a proper, real name.");
        return;
    }

    // Check for "Keyboard Smash" (5+ consonants)
    const consonantSmash = /[bcdfghjklmnpqrstvwxyz]{5,}/i; 
    if (consonantSmash.test(fname) || consonantSmash.test(lname)) {
        alert("Error: Name looks unpronounceable (too many consonants).");
        return;
    }

    // Check for Repeating Characters
    const repeatPattern = /(.)\1\1/; 
    if (repeatPattern.test(fname) || repeatPattern.test(lname)) {
        alert("Error: Name looks fake (repeating characters).");
        return;
    }

    // --- 4. DATE & AGE VALIDATION ---
    const dobDate = new Date(dob);
    const minDate = new Date('1924-01-01');
    const today = new Date();
    today.setHours(0,0,0,0);

    if (dobDate <= minDate) { alert("Error: Date must be after 1924."); return; }
    if (dobDate >= today) { alert("Error: Date of Birth cannot be in the future or today."); return; }

    // AGE CALCULATION (Must be at least 18)
    let age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
        age--;
    }

    if (age < 18) {
        alert("Error: You must be at least 18 years old to register (Current Age: " + age + ").");
        return;
    }

    // --- 5. EMAIL VALIDATION (Strict Whitelist) ---
    if (!email.includes('@')) { alert("Error: Email missing '@'."); return; }
    const parts = email.split('@');
    const userPart = parts[0];
    const domainPart = parts[1].toLowerCase(); // Convert to lowercase to match our list

    if (/^\d+$/.test(userPart)) { alert("Error: Email username cannot be only numbers."); return; }
    
    // NEW: Check against the Allowed List
    if (!allowedDomains.includes(domainPart)) {
        alert("Error: Please use a valid email provider (gmail.com, yahoo.com, outlook.com, tcs.com, etc). Domain '" + domainPart + "' is not supported.");
        return;
    }

    // --- 6. ADDRESS VALIDATION ---
    const addressWords = address.split(' ').filter(word => word.length > 0);
    if (addressWords.length < 3) {
        alert("Error: Address is too vague. Please include House No, Street, and City.");
        return;
    }
    for (let word of addressWords) {
        if (/(.)\1\1/.test(word)) {
            alert("Error: Address contains gibberish words (" + word + ").");
            return;
        }
    }

    // --- 7. CONTACT VALIDATION ---
    if (!/^[6-9]\d{9}$/.test(contact)) {
        alert("Error: Enter valid Mobile Number (Starts with 6-9, 10 digits).");
        return;
    }
    if (/(.)\1{5,}/.test(contact)) {
        alert("Error: Mobile number cannot have repeated digits.");
        return;
    }

    // === SUCCESS ===
    const passengerId = Math.floor(10000 + Math.random() * 90000).toString();
    let cleanName = fname.replace(/\s/g, '');
    let pwdPrefix = cleanName.substring(0, 4);
    if(pwdPrefix.length < 4) pwdPrefix = cleanName.padEnd(4, 'x'); 
    const generatedPass = pwdPrefix + "@123";

    const successDiv = document.getElementById('successMessage');
    const detailsSpan = document.getElementById('genDetails');
    successDiv.style.display = "block";
    detailsSpan.innerHTML = `<br>Passenger ID: <b>${passengerId}</b> <br>Password: <b>${generatedPass}</b>`;

    const userObj = {
        passengerId: passengerId,
        password: generatedPass,
        firstName: fname,
        lastName: lname,
        email: email,
        dob: dob,
        contact: contact,
        address: address
    };
    localStorage.setItem('registeredUser', JSON.stringify(userObj));
    localStorage.setItem('currentUser', fname); 
}

function confirmReset() {
    if (confirm("Is it Okay to reset the fields?")) {
        document.getElementById('regForm').reset();
        document.getElementById('successMessage').style.display = "none";
    }
}