// app.js — juda sodda versiya

const kartalar = [
  { title: "Toshkent", desc: "O'zbekiston poytaxti", img: "https://images.unsplash.com/photo-1622473596148-73d27e35e764?w=500" },
  { title: "Samarqand", desc: "Registon maydoni", img: "https://images.unsplash.com/photo-1585208798174-6cedd78e0198?w=500" },
  { title: "Chimgan", desc: "Tog'lar va tabiat", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500" },
  { title: "Buxoro", desc: "Qadimiy shahar", img: "https://images.unsplash.com/photo-1580130718646-9f694209b207?w=500" }
];

const container = document.querySelector('.grid-container');

kartalar.forEach(karta => {
  const div = document.createElement('div');
  div.className = 'card';
  
  div.innerHTML = `
    <img src="${karta.img}" alt="${karta.title}">
    <h2>${karta.title}</h2>
    <p>${karta.desc}</p>
  `;
  
  
  container.appendChild(div);
});