const operations = {
    '+' : (a, b) => a + b,
    '-' : (a, b) => a - b, 
    '*' : (a, b) => a * b,
    '/' : (a, b) => a / b
};

const btn = document.getElementById('btn');
const resultEl = document.getElementById('result');

btn.addEventListener('click', () => {
    const a = Number(document.getElementById('num1').value);
    const b = Number(document.getElementById('num2').value);
    const op = document.getElementById('op').value;
    
    const answer = operations[op](a,b);

    resultEl.textContent = answer;
});