export function soustraction(a, b) {
    return a - b;
}

export function division(a, b) {
    if (b === 0) {
        return "Division impossible par zéro";
    }

    return a / b;
}
