// Convert hex string to text
function hexToText(hex) {
    try {
        hex = hex.replace(/\s+/g, ''); // remove spaces/newlines
        let result = '';
        for (let i = 0; i < hex.length; i += 2) {
            result += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
        }
        return result;
    } catch (e) {
        return 'Invalid hex input!';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('inputText');
    const output = document.getElementById('outputBox');
    const decodeBtn = document.getElementById('convertBtn');
    const copyBtn = document.getElementById('copyBtn');

    // Decode button
    decodeBtn.addEventListener('click', () => {
        const hexValue = input.value.trim();
        if (hexValue) {
            output.textContent = hexToText(hexValue);
        } else {
            output.textContent = 'Please enter hex to decode.';
        }
    });

    // Copy button
    copyBtn.addEventListener('click', () => {
        const text = output.textContent;
        if (text) {
            navigator.clipboard.writeText(text).then(() => {
                copyBtn.textContent = 'Copied!';
                setTimeout(() => (copyBtn.textContent = 'Copy Decoded Text'), 1500);
            });
        }
    });
});