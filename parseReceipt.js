
const ITEM_PRICE = /(\d+\.\d{2})/;

function cleanName(line){
    const words = line.replace(/\$/g," ").split(/\s+/).filter(Boolean);
    const result = words.filter(word => {
        return !(
            word.length === 1 || 
            /\d{4,}\S?/.test(word) || 
            ITEM_PRICE.test(word) || 
            /[^A-Za-z0-9]/g.test(word)
        ); //strips singles, long serial numbers, and price
    });
    if (result.length > 1 && /^[A-Z]{1,2}(\s|$)/.test(result.at(-1))){ //remove item flags
        result.length -= 1;
    }
    return result.join(" ");
}

//lines with items most likely do not conntain any of these words
const NOT_ITEM = /\b(sub\s*total|tax|savings?|reg(ular)?|change|cash|paid|net|items?|mastercard|visa|amex|debit|credit)\b/i;
const TOTAL_LINE = /\bt?otal\b(?![^A-Za-z\n]*[A-Za-z]{2})/i;

function isNotItem(line) {
    return NOT_ITEM.test(line) || TOTAL_LINE.test(line);
}

function parseReceipt(lines) {
    const result = [];
    for (const line of lines){
        if (isNotItem(line) || !ITEM_PRICE.test(line)) continue; // items contain price text
        result.push(cleanName(line));
    }
    return result.filter(Boolean);
}

module.exports = {parseReceipt};