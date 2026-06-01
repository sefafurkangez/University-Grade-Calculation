let vize;
let final;
let donemNotu;
let harfNotu;

vize = Math.floor(Math.random() * 101);
final = Math.floor(Math.random() * 101);

donemNotu = vize * 0.3 + final * 0.7;

if (donemNotu <= 100 && donemNotu >= 90) {
  harfNotu = 'A';
} else if (donemNotu < 90 && donemNotu >= 80) {
  harfNotu = 'B';
} else if (donemNotu < 80 && donemNotu >= 70) {
  harfNotu = 'C';
} else if (donemNotu < 70 && donemNotu >= 60) {
  harfNotu = 'D';
} else if (donemNotu < 60 && donemNotu >= 50) {
  harfNotu = 'E';
} else {
  harfNotu = 'F';
}
