import { each, entries } from "./general-utils.mjs";
import { includes, isArray, isBoolean, isNullish, isString, isUndefined, trim } from "@posthog/core";
import { logger } from "./logger.mjs";
import { getTargetingUrl } from "./url-targeting-utils.mjs";
import { isElementNode, isShadowRoot, isTag, isTextNode } from "./element-utils.mjs";
const MAX_DOM_ANCESTOR_DEPTH = 1000;
function splitClassString(s) {
    return s ? trim(s).split(/\s+/) : [];
}
function checkForURLMatches(urlsList, instance) {
    const url = getTargetingUrl(instance);
    return !!(url && urlsList && urlsList.some((regex)=>url.match(regex)));
}
function getClassNames(el) {
    let className = '';
    switch(typeof el.className){
        case 'string':
            className = el.className;
            break;
        case 'object':
            className = (el.className && 'baseVal' in el.className ? el.className.baseVal : null) || el.getAttribute('class') || '';
            break;
        default:
            className = '';
    }
    return splitClassString(className);
}
function makeSafeText(s) {
    return isNullish(s) ? null : makeEdgeSpacedSafeText(s).trim();
}
function makeEdgeSpacedSafeText(s) {
    if (s.length > maxCheckedElementValueLength) return '';
    const safeText = removeCreditCardNumbers(trim(s).split(/(\s+)/).filter((s)=>shouldCaptureValue(s)).join(''));
    if (containsEncodedCreditCardNumber(safeText)) return '';
    return safeText.replace(/[\r\n]/g, ' ').replace(/[ ]+/g, ' ').substring(0, 255);
}
function getSafeText(el) {
    return getBudgetedSafeText(el, newSplitCCCheckBudget());
}
function getBudgetedSafeText(el, budget) {
    return trim(removeSplitCreditCardNumbers(el, getDirectSafeText(el, isSensitiveElement), budget));
}
function getDirectSafeText(el, isExcluded) {
    const texts = [];
    if (shouldCaptureElement(el) && !isExcluded(el) && el.childNodes && el.childNodes.length) each(el.childNodes, function(child) {
        const slot = child.assignedSlot;
        if (isTextNode(child) && child.textContent && !(slot && isExcluded(slot))) texts.push(makeEdgeSpacedSafeText(child.textContent));
    });
    const spacedText = texts.join(' ');
    if (spacedText.length > maxCheckedElementValueLength) return '';
    const spacedSafeText = removeCreditCardNumbers(spacedText);
    if (containsEncodedCreditCardNumber(spacedSafeText)) return '';
    return spacedSafeText === spacedText ? texts.join('') : spacedSafeText;
}
function getEventTarget(e) {
    if (isUndefined(e.target)) return e.srcElement || null;
    if (e.target?.shadowRoot) return e.composedPath()[0] || null;
    return e.target || null;
}
const autocaptureCompatibleElements = [
    'a',
    'button',
    'form',
    'input',
    'select',
    'textarea',
    'label'
];
function checkIfElementTreePassesElementAllowList(elements, autocaptureConfig) {
    const allowlist = autocaptureConfig?.element_allowlist;
    if (isUndefined(allowlist)) return true;
    for (const el of elements)if (allowlist.some((elementType)=>el.tagName.toLowerCase() === elementType)) return true;
    return false;
}
function elementMatchesCSSSelector(el, selector) {
    const matches = el.matches || el.matchesSelector || el.msMatchesSelector || el.mozMatchesSelector || el.webkitMatchesSelector || el.oMatchesSelector;
    try {
        return matches ? matches.call(el, selector) : false;
    } catch  {
        return false;
    }
}
function checkIfElementsMatchCSSSelector(elements, selectorList) {
    if (isUndefined(selectorList)) return true;
    for (const el of elements)if (selectorList.some((selector)=>elementMatchesCSSSelector(el, selector))) return true;
    return false;
}
function getParentElement(curEl) {
    const parentNode = curEl.parentNode;
    if (!parentNode || !isElementNode(parentNode)) return false;
    return parentNode;
}
const DEFAULT_AUTOCAPTURE_IGNORE_LIST = [
    '.ph-no-autocapture',
    '[data-ph-no-autocapture]'
];
const DEFAULT_CONTENT_IGNORELIST = [
    'next',
    'previous',
    'prev',
    '>',
    '<',
    '→',
    '←',
    '›',
    '‹',
    '»',
    '«',
    '▶',
    '◀',
    '❯',
    '❮'
];
const DEFAULT_CONTENT_IGNORELIST_WITH_STEPPERS = /* @__PURE__ */ (()=>[
        ...DEFAULT_CONTENT_IGNORELIST,
        '+',
        '-',
        '−',
        '–'
    ])();
const MAX_CONTENT_IGNORELIST_ENTRIES = /* @__PURE__ */ (()=>DEFAULT_CONTENT_IGNORELIST_WITH_STEPPERS.length + 10)();
const INTERACTIVE_TAGS = [
    'button',
    'a',
    'input',
    'select',
    'textarea',
    'label'
];
const INTERACTIVE_ROLES = [
    'button',
    'link',
    'tab',
    'menuitem',
    'option'
];
const matchesContentKeyword = (text, keyword)=>{
    if (!/[a-z0-9]/i.test(keyword)) return text === keyword;
    return includes(DEFAULT_CONTENT_IGNORELIST_WITH_STEPPERS, keyword) ? new RegExp(`\\b${keyword}\\b`).test(text) : text.includes(keyword);
};
function shouldIgnoreByContent(contentIgnorelist, { safeText, ariaLabel }) {
    let keywords;
    if (true === contentIgnorelist) keywords = DEFAULT_CONTENT_IGNORELIST;
    else {
        if (!isArray(contentIgnorelist)) return false;
        if (contentIgnorelist.length > MAX_CONTENT_IGNORELIST_ENTRIES) {
            logger.error(`[PostHog] content_ignorelist array cannot exceed ${MAX_CONTENT_IGNORELIST_ENTRIES} items. Use css_selector_ignorelist for more complex matching.`);
            return false;
        }
        keywords = contentIgnorelist.map((k)=>k.toLowerCase());
    }
    return keywords.some((keyword)=>matchesContentKeyword(safeText, keyword) || matchesContentKeyword(ariaLabel, keyword));
}
const isInteractiveElement = (el)=>includes(INTERACTIVE_TAGS, el.tagName.toLowerCase()) || includes(INTERACTIVE_ROLES, (el.getAttribute('role') || '').toLowerCase());
function clickedControlText(el, targetElementList) {
    for (const candidate of targetElementList)if (isInteractiveElement(candidate)) return controlLabelText(candidate);
    for (const candidate of targetElementList){
        try {
            if (window?.getComputedStyle(candidate).getPropertyValue('cursor') !== 'pointer') break;
        } catch  {
            break;
        }
        const label = controlLabelText(candidate);
        if (label.safeText || label.ariaLabel) return label;
    }
    return controlLabelText(el);
}
function isLabelExcluded(node) {
    return isSensitiveFormField(node) || true === contentEditableState(node);
}
function controlLabelText(control) {
    let text = '';
    let firstAriaLabel = '';
    const collect = (node)=>{
        if (isElementNode(node) && shouldCaptureElement(node) && !isLabelExcluded(node)) {
            text += ` ${getDirectSafeText(node, isLabelExcluded)}`;
            firstAriaLabel = firstAriaLabel || node.getAttribute('aria-label') || '';
            each(node.childNodes, collect);
        }
    };
    collect(control);
    text = text.replace(/\s+/g, ' ');
    text = trim(removeSplitCreditCardNumbers(control, text, newSplitCCCheckBudget())) || trim(text.replace(/[0-9][0-9\s-]*/g, ' ').replace(/\s+/g, ' '));
    const safeText = (shouldCaptureValue(text) ? text : '').toLowerCase();
    const ariaLabel = control.getAttribute('aria-label') || (safeText ? '' : firstAriaLabel);
    return {
        safeText,
        ariaLabel: trim(ariaLabel).toLowerCase()
    };
}
const DEFAULT_DEAD_CLICK_IGNORE_LIST = [
    '.ph-no-deadclick',
    '.ph-no-capture'
];
function shouldCaptureDeadClick(el, _config) {
    const win = "u" < typeof window ? void 0 : window;
    if (!win || cannotCheckForAutocapture(el)) return false;
    const selectorIgnoreList = isBoolean(_config) ? DEFAULT_DEAD_CLICK_IGNORE_LIST : _config?.css_selector_ignorelist ?? DEFAULT_DEAD_CLICK_IGNORE_LIST;
    const { targetElementList, isComplete } = getElementAndParentsForElement(el, false);
    if (!isComplete) return false;
    return !checkIfElementsMatchCSSSelector(targetElementList, selectorIgnoreList);
}
const DEFAULT_RAGE_CLICK_IGNORE_LIST = [
    '.ph-no-rageclick',
    '.ph-no-capture'
];
const TEXT_SELECTION_INPUT_TYPES = [
    '',
    'text',
    'search',
    'email',
    'password',
    'url',
    'tel',
    'number'
];
function contentEditableState(el) {
    const contentEditable = el.getAttribute?.('contenteditable')?.toLowerCase();
    if ('true' === contentEditable || '' === contentEditable || 'plaintext-only' === contentEditable) return true;
    return 'false' === contentEditable ? false : void 0;
}
function isContentEditableTarget(el, falseEndsInheritance = false) {
    if (el.isContentEditable) return true;
    const seen = new Set();
    let curEl = el;
    while(curEl){
        if (seen.size >= MAX_DOM_ANCESTOR_DEPTH || seen.has(curEl)) return true;
        seen.add(curEl);
        const editable = contentEditableState(curEl);
        if (editable || false === editable && falseEndsInheritance) return editable;
        const parent = curEl.assignedSlot || curEl.parentNode;
        curEl = isShadowRoot(parent) ? parent.host : parent && isElementNode(parent) ? parent : null;
    }
    return false;
}
function isTextSelectionTarget(el) {
    if (!el || !isElementNode(el)) return false;
    if (isTag(el, 'textarea')) return true;
    if (isTag(el, 'input')) return includes(TEXT_SELECTION_INPUT_TYPES, (el.getAttribute('type') || '').toLowerCase());
    const nativeEditable = el.isContentEditable;
    return isBoolean(nativeEditable) ? nativeEditable : isContentEditableTarget(el, true);
}
function shouldCaptureRageclick(el, _config) {
    const win = "u" < typeof window ? void 0 : window;
    if (!win || cannotCheckForAutocapture(el)) return false;
    let selectorIgnoreList;
    let contentIgnorelist;
    let ignoreTextSelection;
    if (isBoolean(_config)) {
        selectorIgnoreList = _config ? DEFAULT_RAGE_CLICK_IGNORE_LIST : false;
        contentIgnorelist = void 0;
        ignoreTextSelection = false;
    } else {
        selectorIgnoreList = _config?.css_selector_ignorelist ?? DEFAULT_RAGE_CLICK_IGNORE_LIST;
        contentIgnorelist = _config?.content_ignorelist;
        ignoreTextSelection = _config?.ignore_text_selection ?? false;
    }
    if (false === selectorIgnoreList) return false;
    if (ignoreTextSelection && isTextSelectionTarget(el)) return false;
    const { targetElementList, isComplete } = getElementAndParentsForElement(el, false);
    if (!isComplete) return false;
    if (contentIgnorelist && shouldIgnoreByContent(contentIgnorelist, clickedControlText(el, targetElementList))) return false;
    return !checkIfElementsMatchCSSSelector(targetElementList, selectorIgnoreList);
}
const cannotCheckForAutocapture = (el)=>!el || isTag(el, 'html') || !isElementNode(el);
const getElementAndParentsForElement = (el, captureOnAnyElement)=>{
    const win = "u" < typeof window ? void 0 : window;
    if (!win || cannotCheckForAutocapture(el)) return {
        parentIsUsefulElement: false,
        targetElementList: [],
        isComplete: false
    };
    let parentIsUsefulElement = false;
    const targetElementList = [
        el
    ];
    let curEl = el;
    const seen = new Set([
        el
    ]);
    while(!isTag(curEl, 'body')){
        const parent = curEl.assignedSlot || curEl.parentNode;
        const parentNode = isShadowRoot(parent) ? parent.host : parent && isElementNode(parent) ? parent : null;
        if (!parentNode) break;
        if (seen.has(parentNode) || seen.size >= MAX_DOM_ANCESTOR_DEPTH) return {
            parentIsUsefulElement,
            targetElementList,
            isComplete: false
        };
        seen.add(parentNode);
        if (isShadowRoot(parent)) {
            targetElementList.push(parentNode);
            curEl = parentNode;
            continue;
        }
        if (captureOnAnyElement || autocaptureCompatibleElements.indexOf(parentNode.tagName.toLowerCase()) > -1) parentIsUsefulElement = true;
        else try {
            const compStyles = win.getComputedStyle(parentNode);
            if (compStyles && 'pointer' === compStyles.getPropertyValue('cursor')) parentIsUsefulElement = true;
        } catch  {}
        targetElementList.push(parentNode);
        curEl = parentNode;
    }
    return {
        parentIsUsefulElement,
        targetElementList,
        isComplete: true
    };
};
function shouldSkipDeadClick(el) {
    const win = "u" < typeof window ? void 0 : window;
    if (!win || cannotCheckForAutocapture(el)) return false;
    const { targetElementList, isComplete } = getElementAndParentsForElement(el, false);
    return !isComplete || targetElementList.some((node)=>isTag(node, 'a'));
}
function shouldCaptureDomEvent(el, event, autocaptureConfig, captureOnAnyElement, allowedEventTypes, instance) {
    const win = "u" < typeof window ? void 0 : window;
    if (!win || cannotCheckForAutocapture(el)) return false;
    if (autocaptureConfig?.url_allowlist) {
        if (!checkForURLMatches(autocaptureConfig.url_allowlist, instance)) return false;
    }
    if (autocaptureConfig?.url_ignorelist) {
        if (checkForURLMatches(autocaptureConfig.url_ignorelist, instance)) return false;
    }
    if (autocaptureConfig?.dom_event_allowlist) {
        const allowlist = autocaptureConfig.dom_event_allowlist;
        if (allowlist && !allowlist.some((eventType)=>event.type === eventType)) return false;
    }
    const { parentIsUsefulElement, targetElementList, isComplete } = getElementAndParentsForElement(el, captureOnAnyElement);
    if (!isComplete) return false;
    if (!checkIfElementTreePassesElementAllowList(targetElementList, autocaptureConfig)) return false;
    if (!checkIfElementsMatchCSSSelector(targetElementList, autocaptureConfig?.css_selector_allowlist)) return false;
    const selectorIgnoreList = autocaptureConfig?.css_selector_ignorelist ?? DEFAULT_AUTOCAPTURE_IGNORE_LIST;
    if (checkIfElementsMatchCSSSelector(targetElementList, selectorIgnoreList)) return false;
    try {
        const compStyles = win.getComputedStyle(el);
        if (compStyles && 'pointer' === compStyles.getPropertyValue('cursor') && 'click' === event.type) return true;
    } catch  {}
    const tag = el.tagName.toLowerCase();
    switch(tag){
        case 'html':
            return false;
        case 'form':
            return (allowedEventTypes || [
                'submit'
            ]).indexOf(event.type) >= 0;
        case 'input':
        case 'select':
        case 'textarea':
            return (allowedEventTypes || [
                'change',
                'click'
            ]).indexOf(event.type) >= 0;
        default:
            if (parentIsUsefulElement) return (allowedEventTypes || [
                'click'
            ]).indexOf(event.type) >= 0;
            return (allowedEventTypes || [
                'click'
            ]).indexOf(event.type) >= 0 && (autocaptureCompatibleElements.indexOf(tag) > -1 || 'true' === el.getAttribute('contenteditable'));
    }
}
function isAutocapturePrivacyBlocked(el) {
    const seen = new Set();
    let depth = 0;
    let curEl = el;
    while(curEl){
        if (depth++ >= MAX_DOM_ANCESTOR_DEPTH || seen.has(curEl)) return true;
        seen.add(curEl);
        const classes = getClassNames(curEl);
        if (includes(classes, 'ph-sensitive') || includes(classes, 'ph-no-capture')) return true;
        const parent = curEl.assignedSlot || curEl.parentNode;
        curEl = isShadowRoot(parent) ? parent.host : parent && isElementNode(parent) ? parent : null;
    }
    return false;
}
function shouldCaptureElement(el) {
    if (isAutocapturePrivacyBlocked(el)) return false;
    if (includes(getClassNames(el), 'ph-include')) return true;
    const type = el.type || '';
    if (isString(type)) switch(type.toLowerCase()){
        case 'hidden':
            return false;
        case 'password':
            return false;
    }
    const name = el.name || el.id || '';
    if (isString(name)) {
        const sensitiveNameRegex = /^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i;
        if (sensitiveNameRegex.test(name.replace(/[^a-zA-Z0-9]/g, ''))) return false;
    }
    return true;
}
function isSensitiveElement(el) {
    return isSensitiveFormField(el) || isContentEditableTarget(el);
}
function isSensitiveFormField(el) {
    const allowedInputTypes = [
        'button',
        'checkbox',
        'submit',
        'reset'
    ];
    return isTag(el, 'input') && !allowedInputTypes.includes(el.type) || isTag(el, 'select') || isTag(el, 'textarea');
}
const coreCCPattern = "(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11})";
const anchoredCCRegex = new RegExp(`^(?:${coreCCPattern})$`);
const networkCCCandidateRegex = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g;
const networkCCLengths = [
    16,
    15,
    14,
    13
];
const groupedDigitsRegex = /[0-9][0-9\s-]*[0-9]/g;
const digitGroupSeparatorRegex = /([\s-]+)/;
const maxCCLength = 16;
const maxCCGroups = 5;
const maxSplitCCCheckLength = 100000;
const maxSplitCCCheckNodes = 10000;
const maxCheckedElementValueLength = 100000;
const maxUrlDecodeRounds = 4;
const maxRepeatedlyDecodedLength = 4096;
const coreSSNPattern = "\\d{3}-?\\d{2}-?\\d{4}";
const anchoredSSNRegex = new RegExp(`^(${coreSSNPattern})$`);
const networkSSNPattern = "(?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4}";
const networkSSNCandidateRegex = new RegExp(`(^|[^0-9])(${networkSSNPattern})(?=$|([^0-9]))`, 'g');
const identifierCharacterRegex = /[0-9A-Za-z_]/;
function passesLuhnCheck(value) {
    let sum = 0;
    let shouldDouble = false;
    for(let i = value.length - 1; i >= 0; i--){
        let digit = value.charCodeAt(i) - 48;
        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
}
function containsCreditCardNumber(value) {
    networkCCCandidateRegex.lastIndex = 0;
    let match;
    while(match = networkCCCandidateRegex.exec(value)){
        const matchedCandidate = match[2];
        if (!matchedCandidate) continue;
        const candidate = matchedCandidate.replace(/[- ]/g, '');
        for(let start = 0; start < candidate.length; start++)for (const length of networkCCLengths){
            const end = start + length;
            if (end <= candidate.length) {
                const possibleCardNumber = candidate.slice(start, end);
                if (anchoredCCRegex.test(possibleCardNumber) && passesLuhnCheck(possibleCardNumber)) return true;
            }
        }
    }
    return false;
}
const uuidLength = 36;
function isInsideUuid(text, start, end) {
    if (end - start > uuidLength) return false;
    const windowStart = Math.max(0, start - uuidLength);
    const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
    const nearbyText = text.slice(windowStart, end + uuidLength);
    let match;
    while(match = uuidRegex.exec(nearbyText)){
        const uuidStart = windowStart + match.index;
        if (uuidStart <= start && end <= uuidStart + uuidLength) return true;
        uuidRegex.lastIndex = match.index + 1;
    }
    return false;
}
function removeCreditCardNumbers(text) {
    return text.replace(groupedDigitsRegex, (run, offset)=>{
        const end = offset + run.length;
        const parts = run.split(digitGroupSeparatorRegex);
        let removeUpTo = -1;
        let kept = '';
        for(let i = 0; i < parts.length; i++){
            if (i % 2 === 0) {
                let digits = '';
                const lastGroup = Math.min(parts.length, i + 2 * maxCCGroups);
                for(let j = i; j < lastGroup && digits.length < maxCCLength; j += 2){
                    digits += parts[j];
                    if (anchoredCCRegex.test(digits) && passesLuhnCheck(digits) && !isInsideUuid(text, offset, end)) removeUpTo = Math.max(removeUpTo, j);
                }
            }
            if (i > removeUpTo) kept += parts[i];
        }
        return kept;
    });
}
const splitCCChecksPerExtraction = 3;
const splitCCExtraReadingsPerCheck = 2;
const newSplitCCCheckBudget = ()=>({
        nodes: maxSplitCCCheckNodes * splitCCChecksPerExtraction,
        length: maxSplitCCCheckLength * splitCCChecksPerExtraction,
        extraReadingsGranted: false
    });
function grantExtraReadings(budget) {
    if (!budget.extraReadingsGranted) {
        budget.extraReadingsGranted = true;
        budget.nodes += maxSplitCCCheckNodes * splitCCChecksPerExtraction * splitCCExtraReadingsPerCheck;
        budget.length += maxSplitCCCheckLength * splitCCChecksPerExtraction * splitCCExtraReadingsPerCheck;
    }
}
function getDescendantTexts(el, budget, reading) {
    const texts = [];
    const nodes = [
        el
    ];
    let length = 0;
    let visited = 0;
    while(nodes.length){
        if (++visited > maxSplitCCCheckNodes || --budget.nodes < 0 || budget.length < 0) return;
        const node = nodes.pop();
        if (isTextNode(node)) {
            texts.push(node.textContent || '');
            const textLength = texts[texts.length - 1].length;
            length += textLength;
            budget.length -= textLength;
            if (length > maxSplitCCCheckLength || budget.length < 0) return;
        } else {
            const children = composedChildNodes(node, reading);
            if (nodes.length + children.length > Math.min(maxSplitCCCheckNodes - visited, budget.nodes)) return;
            for(let i = children.length - 1; i >= 0; i--)nodes.push(children[i]);
        }
    }
    return texts;
}
function composedChildNodes(node, reading) {
    const shadowRoot = node.shadowRoot;
    if (shadowRoot) {
        reading.hasShadowHost = true;
        if ('light' !== reading.mode) return shadowRoot.childNodes;
    }
    if ('light' === reading.mode) return node.childNodes || [];
    const assigned = isTag(node, 'slot') ? node.assignedNodes?.() : void 0;
    if (assigned && assigned.length) {
        reading.hasAssignedSlot = true;
        if ('assigned' === reading.mode) return assigned;
    }
    return node.childNodes || [];
}
const containsGroupedCreditCardNumber = (text)=>removeCreditCardNumbers(text) !== text;
function containsFragmentedCreditCardNumber(texts) {
    const run = [];
    for(let i = 0; i <= texts.length; i++){
        const text = texts[i];
        if (!isUndefined(text) && /^\s*[0-9]+\s*$/.test(text)) run.push(text.trim());
        else if (isUndefined(text) || /\S/.test(text)) {
            if (runHoldsCreditCardNumber(run)) return true;
            run.length = 0;
        }
    }
    return false;
}
function runHoldsCreditCardNumber(run) {
    for(let start = 0; start < run.length; start++){
        let digits = '';
        for(let end = start; end < run.length && digits.length + run[end].length <= maxCCLength; end++){
            digits += run[end];
            if (anchoredCCRegex.test(digits) && passesLuhnCheck(digits)) return true;
        }
    }
    return false;
}
function removeSplitCreditCardNumbers(el, text, budget) {
    const safeText = removeCreditCardNumbers(text).replace(/[ ]+/g, ' ');
    if (!/[0-9]/.test(safeText)) return safeText;
    const reading = {
        mode: 'assigned',
        hasAssignedSlot: false,
        hasShadowHost: false
    };
    if (holdsSplitCreditCardNumber(getDescendantTexts(el, budget, reading))) return '';
    if (reading.hasAssignedSlot || reading.hasShadowHost) grantExtraReadings(budget);
    if (reading.hasAssignedSlot) {
        reading.mode = 'fallback';
        if (holdsSplitCreditCardNumber(getDescendantTexts(el, budget, reading))) return '';
    }
    if (reading.hasShadowHost) {
        reading.mode = 'light';
        if (holdsSplitCreditCardNumber(getDescendantTexts(el, budget, reading))) return '';
    }
    return safeText;
}
const holdsSplitCreditCardNumber = (texts)=>!texts || containsPlainOrEncodedCreditCardNumber(texts.join(' ')) || containsPlainOrEncodedCreditCardNumber(texts.join('')) || containsFragmentedCreditCardNumber(texts);
function decodeUrlComponent(value) {
    if (!/[%+]/.test(value)) return value;
    return decodeUrlEscapes(value.replace(/\+/g, ' '));
}
const continuationByte = '(?:%[89ab][0-9a-f])';
const wellFormedUtf8EscapeRegex = new RegExp([
    '%[0-7][0-9a-f]',
    `%c[2-9a-f]${continuationByte}`,
    `%d[0-9a-f]${continuationByte}`,
    `%e0%[ab][0-9a-f]${continuationByte}`,
    `%e[1-9a-cef]${continuationByte}{2}`,
    `%ed%[89][0-9a-f]${continuationByte}`,
    `%f0%[9ab][0-9a-f]${continuationByte}{2}`,
    `%f[1-3]${continuationByte}{3}`,
    `%f4%8[0-9a-f]${continuationByte}{2}`
].join('|'), 'gi');
function decodeUrlEscapes(value) {
    return value.replace(wellFormedUtf8EscapeRegex, decodeURIComponent);
}
function containsPlainOrEncodedCreditCardNumber(text) {
    return containsGroupedCreditCardNumber(text) || containsEncodedCreditCardNumber(text);
}
const containsAnyCreditCardNumber = (value)=>anchoredCCRegex.test(value.replace(/[- ]/g, '')) || containsGroupedCreditCardNumber(value);
function containsEncodedCreditCardNumber(value) {
    let current = value;
    for(let round = 0;; round++){
        const decoded = decodeUrlComponent(current);
        if (decoded === current) return false;
        const decodedEscapes = round > 0 && decodeUrlEscapes(current) !== current;
        if (decodedEscapes && (round >= maxUrlDecodeRounds || value.length > maxRepeatedlyDecodedLength)) return true;
        if (containsAnyCreditCardNumber(decoded)) return true;
        current = decoded;
    }
}
function containsSSN(value) {
    networkSSNCandidateRegex.lastIndex = 0;
    let match;
    while(match = networkSSNCandidateRegex.exec(value)){
        const characterBefore = match[1];
        const characterAfter = match[3];
        if (characterBefore && characterAfter && identifierCharacterRegex.test(characterBefore) && identifierCharacterRegex.test(characterAfter)) continue;
        return true;
    }
    return false;
}
function shouldCaptureValue(value, anchorRegexes = true) {
    if (isNullish(value)) return false;
    if (isString(value)) {
        if (anchorRegexes && value.length > maxCheckedElementValueLength) return false;
        value = trim(value);
        let containsCreditCard;
        containsCreditCard = anchorRegexes ? containsAnyCreditCardNumber(value) || containsEncodedCreditCardNumber(value) : containsCreditCardNumber(value);
        if (containsCreditCard) return false;
        const containsSocialSecurityNumber = anchorRegexes ? anchoredSSNRegex.test(value) : containsSSN(value);
        if (containsSocialSecurityNumber) return false;
    }
    return true;
}
function isAngularStyleAttr(attributeName) {
    if (isString(attributeName)) return '_ngcontent' === attributeName.substring(0, 10) || '_nghost' === attributeName.substring(0, 7);
    return false;
}
function getDirectAndNestedSpanText(target) {
    const budget = newSplitCCCheckBudget();
    let text = getBudgetedSafeText(target, budget);
    text = removeSplitCreditCardNumbers(target, `${text} ${getBudgetedNestedSpanText(target, budget)}`, budget).trim();
    return shouldCaptureValue(text) ? text : '';
}
function getNestedSpanText(target) {
    const budget = newSplitCCCheckBudget();
    return removeSplitCreditCardNumbers(target, getBudgetedNestedSpanText(target, budget), budget).trim();
}
function getBudgetedNestedSpanText(target, budget) {
    let text = '';
    if (target && target.childNodes && target.childNodes.length) each(target.childNodes, function(child) {
        if (child && child.tagName?.toLowerCase() === 'span') try {
            const spanText = getBudgetedSafeText(child, budget);
            text = `${text} ${spanText}`.trim();
            if (child.childNodes && child.childNodes.length) text = `${text} ${getBudgetedNestedSpanText(child, budget)}`.trim();
        } catch (e) {
            logger.error('[AutoCapture]', e);
        }
    });
    return text;
}
function getElementsChainString(elements) {
    if (!isArray(elements)) return '';
    return elementsToString(extractElements(elements));
}
function escapeQuotes(input) {
    return input.replace(/"|\\"/g, '\\"');
}
function lexicalCompare(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
}
function elementsToString(elements) {
    const ret = elements.map((element)=>{
        let el_string = '';
        if (element.tag_name) el_string += element.tag_name;
        if (element.attr_class) {
            element.attr_class.sort();
            for (const single_class of element.attr_class)el_string += `.${single_class.replace(/"/g, '')}`;
        }
        const attributes = {
            ...element.text ? {
                text: element.text
            } : {},
            'nth-child': element.nth_child ?? 0,
            'nth-of-type': element.nth_of_type ?? 0,
            ...element.href ? {
                href: element.href
            } : {},
            ...element.attr_id ? {
                attr_id: element.attr_id
            } : {},
            ...element.attributes
        };
        const sortedAttributes = {};
        entries(attributes).sort(([a], [b])=>lexicalCompare(a, b)).forEach(([key, value])=>sortedAttributes[escapeQuotes(key.toString())] = escapeQuotes(value.toString()));
        el_string += ':';
        el_string += entries(sortedAttributes).map(([key, value])=>`${key}="${value}"`).join('');
        return el_string;
    });
    return ret.join(';');
}
function extractElements(elements) {
    return elements.map((el)=>{
        const attributes = {};
        const response = {
            text: el['$el_text']?.slice(0, 400),
            tag_name: el['tag_name'],
            href: el['attr__href']?.slice(0, 2048),
            attr_class: extractAttrClass(el),
            attr_id: el['attr__id'],
            nth_child: el['nth_child'],
            nth_of_type: el['nth_of_type'],
            attributes
        };
        entries(el).filter(([key])=>0 === key.indexOf('attr__')).forEach(([key, value])=>response.attributes[key] = value);
        return response;
    });
}
function extractAttrClass(el) {
    const attr_class = el['attr__class'];
    if (!attr_class) return;
    if (isArray(attr_class)) return attr_class;
    return splitClassString(attr_class);
}
export { DEFAULT_AUTOCAPTURE_IGNORE_LIST, DEFAULT_CONTENT_IGNORELIST_WITH_STEPPERS, MAX_DOM_ANCESTOR_DEPTH, autocaptureCompatibleElements, elementMatchesCSSSelector, getClassNames, getDirectAndNestedSpanText, getElementsChainString, getEventTarget, getNestedSpanText, getParentElement, getSafeText, isAngularStyleAttr, isAutocapturePrivacyBlocked, isSensitiveElement, isTextSelectionTarget, makeSafeText, shouldCaptureDeadClick, shouldCaptureDomEvent, shouldCaptureElement, shouldCaptureRageclick, shouldCaptureValue, shouldSkipDeadClick, splitClassString };
