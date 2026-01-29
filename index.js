// another way of fetching
// fetch("https://example.com")
//   .then(res => res.text())
//   .then(html => {
//     console.log(html); // raw HTML
//   })
//   .catch(err => console.error(err));

const response = await fetch(
  'https://memegen-link-examples-upleveled.netlify.app/',
);
const html = await response.text();
console.log(html);
