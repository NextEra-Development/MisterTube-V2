// In a Manifest V2 popup Firefox returns a promise from browser.* only. chrome.* returns nothing there.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

test('the popup awaits browser.*, not chrome.*', () => {
    const code = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8');
    assert.doesNotMatch(code, /\bchrome\./);
});
