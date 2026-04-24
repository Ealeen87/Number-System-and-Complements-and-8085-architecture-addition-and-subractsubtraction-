// Decimal Conversion
function convertFromDecimal() {
    const num = document.getElementById("decimal").value;
    const n = Number(num) || 0;
    document.getElementById("Binary").textContent = "Binary: " + n.toString(2);
    document.getElementById("Octal").textContent = "Octal: " + n.toString(8);
    document.getElementById("Hex").textContent = "Hexadecimal: " + n.toString(16).toUpperCase();
}
// Binary Conversion
function convertFromBinary() {
    const binary = document.getElementById("BinaryInput").value;
    const decimal = parseInt(binary, 2);

    document.getElementById("DecimalResult").textContent = "Decimal: " + decimal;
    document.getElementById("OctalResult").textContent = "Octal: " + decimal.toString(8);
    document.getElementById("HexResult").textContent = "Hexa: " + decimal.toString(16).toUpperCase();
}

// Octal Conversion
function convertFromOctal() {
    const octal = document.getElementById("OctalInput").value;
    const decimal = parseInt(octal, 8);

    document.getElementById("decimalResult").textContent = "Decimal: " + decimal;
    document.getElementById("binaryResult").textContent = "Binary: " + decimal.toString(2);
    document.getElementById("hexResult").textContent = "Hexa: " + decimal.toString(16).toUpperCase();
}

// Hexadecimal Conversion
function convertFromHex() {
    const hex = document.getElementById("HexInput").value;
    const decimal = parseInt(hex, 16);

    document.getElementById("Decimalresult").textContent = "Decimal: " + decimal;
    document.getElementById("Binaryresult").textContent = "Binary: " + decimal.toString(2);
    document.getElementById("Octalresult").textContent = "Octal: " + decimal.toString(8);
}
// 1's Complement
function onesComplement() {
    const binary = document.getElementById("binaryInput").value || "";
    let result = "";
    for (let i = 0; i < binary.length; i++) {
        result += binary[i] === "0" ? "1" : "0";
    }
    document.getElementById("ones").textContent = "1's Complement: " + result;
}

// 2's Complement
function twosComplement() {
    const binary = document.getElementById("binaryInput").value || "";
    if (!binary) {
        document.getElementById("twos").textContent = "2's Complement: ";
        return;
    }
    let ones = "";
    for (let i = 0; i < binary.length; i++) {
        ones += binary[i] === "0" ? "1" : "0";
    }
    const twos = (parseInt(ones, 2) + 1).toString(2).padStart(binary.length, '0');
    document.getElementById("twos").textContent = "2's Complement: " + twos;
}
// 9's Complement
function ninesComplement() {
    const decimal = document.getElementById("decimalInput").value || "";
    if (!decimal) {
        document.getElementById("nines").textContent = "9's Complement: ";
        return;
    }

    let nines = "";
    for (let i = 0; i < decimal.length; i++) {
        nines += (9 - parseInt(decimal[i]));
    }

    document.getElementById("nines").textContent = "9's Complement: " + nines;
}

// 10's Complement
function tensComplement() {
    const decimal = document.getElementById("decimalInput").value || "";
    if (!decimal) {
        document.getElementById("tens").textContent = "10's Complement: ";
        return;
    }

    let nines = "";
    for (let i = 0; i < decimal.length; i++) {
        nines += (9 - parseInt(decimal[i]));
    }

    const tens = (parseInt(nines) + 1)
        .toString()
        .padStart(decimal.length, '0');

    document.getElementById("tens").textContent = "10's Complement: " + tens;
}  
