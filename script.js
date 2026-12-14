function analyzeCode() {
    let code = document.getElementById("codeInput").value;
    let warnings = [];

    // 1️⃣ Buffer Overflow Detection (Only for unsafe functions)
if (/\bstrcpy\s*\(|\bgets\s*\(/.test(code) && !/\bfgets\s*\(/.test(code)) {
    warnings.push("⚠️ Buffer Overflow detected! Use safer alternatives like strncpy or fgets.");
}

    // 2️⃣ Uninitialized Variable Usage
    if (/int\s+\w+\s*;/.test(code)) {
        warnings.push("⚠️ Uninitialized variable detected! Always initialize variables before use.");
    }

    // 3️⃣ Memory Leak Detection (malloc without free)
    if (/malloc\s*\(.*\)/.test(code) && !/free\s*\(/.test(code)) {
        warnings.push("⚠️ Potential memory leak! Allocated memory is not freed.");
    }

    // 4️⃣ Unsafe Pointer Dereferencing (pointer used without initialization)
    if (/\*\w+\s*;/.test(code)) {
        warnings.push("⚠️ Unsafe pointer detected! Ensure pointers are properly initialized before use.");
    }

    // 5️⃣ Format String Vulnerability Detection (Fixed)
    if (/printf\s*\(\s*\w+\s*\)/.test(code) && !/printf\s*\(\s*".*?%.*?".*?\)/.test(code)) {
        warnings.push("⚠️ Format string vulnerability detected! Use format specifiers like %d, %s, etc.");
    }

    // Output Results
    let output = document.getElementById("output");
    output.innerHTML = warnings.length > 0 
        ? "<p class='warning'>Security Issues Detected:</p><ul><li>" + warnings.join("</li><li>") + "</li></ul>"
        : "<p>✅ No security vulnerabilities detected!</p>";
}
