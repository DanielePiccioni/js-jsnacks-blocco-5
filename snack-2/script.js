const people = [
  { name: 'Paolo', age: 35 },
  { name: 'Giulia', age: 24 },
  { name: 'Marco', age: 67 }
];

// Stampa in console tutti i nomi
const nomepersone = people.map(persone => persone.name);
console.log(nomepersone);

// Risultato: 'Paolo', 'Giulia', 'Marco'