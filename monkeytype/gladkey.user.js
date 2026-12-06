// ==UserScript==
// @name         Monkeytype - Gladkey
// @namespace    https://github.com/
// @version      1.0.0
// @description  Custom Gladkey Russian keyboard layout for Monkeytype
// @match        https://monkeytype.com/*
// @match        https://www.monkeytype.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // ==========================================
    // GLADKEY (Russian)
    // ==========================================

    // Character arrays:
    // [base, shift, altGr, shift+altGr]

    const gladkeyLayout = {
        keymapShowTopRow: true,
        type: 'ansi',
        keys: {

            // Number / symbol row
            row1: [
                [''],
                ['1', '!'],
                ['2', '@'],
                ['3', '№'],
                ['4', '«'],
                ['5', '%'],
                ['6', '»'],
                ['7', '*'],
                ['8', '₽'],
                ['9', '('],
                ['0', ')'],
                ['"', '_', '—'],
                ['=', '+'],
            ],

            // Upper letter row
            row2: [
                ['у', 'У'],
                ['а', 'А'],
                ['я', 'Я'],
                ['ь', 'Ь', 'ъ', 'Ъ'],
                ['ж', 'Ж'],
                ['щ', 'Щ'],
                ['.', '?', '«', '»'],
                ['д', 'Д'],
                ['м', 'М'],
                ['г', 'Г'],
                ['х', 'Х'],
                ['ц', 'Ц'],
                ['']
            ],

            // Home row
            row3: [
                ['и', 'И'],
                ['о', 'О'],
                ['е', 'Е', 'ё', 'Ё'],
                ['с', 'С'],
                ['з', 'З'],
                ['л', 'Л'],
                ['н', 'Н'],
                ['т', 'Т'],
                ['к', 'К'],
                ['в', 'В', ':', ';'],
                ['б', 'Б']
            ],

            // Bottom row
            row4: [
                ['ы', 'Ы'],
                ['э', 'Э'],
                ['ф', 'Ф'],
                ['й', 'Й'],
                ['ю', 'Ю'],
                [',', '-'],
                ['р', 'Р'],
                ['ш', 'Ш'],
                ['ч', 'Ч'],
                ['п', 'П']
            ],

            // Spacebar
            row5: [[' ']]
        }
    };


    // ==========================================
    // FETCH INTERCEPTION
    // ==========================================

    const originalFetch = window.fetch;

    window.fetch = function (...args) {
        const input = args[0];

        const rawUrl =
            input && typeof input === 'object' && 'url' in input
                ? input.url
                : String(input);

        let url;

        try {
            url = new URL(rawUrl, location.href);
        } catch {
            return Reflect.apply(originalFetch, this, args);
        }

        const filename = url.pathname.split('/').pop();

        if (filename === 'JCUKEN.json') {
            console.info('[Gladkey] Intercepted JCUKEN.json.');

            return Promise.resolve(new Response(
                JSON.stringify(gladkeyLayout),
                {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json',
                        'Cache-Control': 'no-store'
                    }
                }
            ));
        }

        return Reflect.apply(originalFetch, this, args);
    };

    console.info('[Gladkey] Userscript initialized.');

})();
