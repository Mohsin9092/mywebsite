let footerlinks = document.querySelectorAll('.foot')

// Loop through each element in footerlinks
footerlinks.forEach(ele => {
  // Add event listener for mouseenter (when mouse hovers over the element)
  ele.addEventListener('mouseenter', () => {
    ele.style.backgroundColor = "gold"; // Change background color to gold
     ele.style.borderRadius='10px';
  ele.addEventListener('mouseleave', () => {
    ele.style.backgroundColor = "teal"; // Change background color to tea;
     ele.style.borderRadius='10px';
  });
});
});

let clock=document.querySelector('p');
setInterval(()=>{
let fulltime = new Date();
let time = fulltime.toLocaleTimeString('hi-IN',{
  hour:"2-digit",
  minute:"2-digit",
  second:"2-digit",
  hour12:"true",
});
clock.innerText=` Time: ${time}`;
});

// let date=document.querySelectorAll('p')[1];
// setInterval(()=>{
// let today = new Date();
// let fulldate = today.toLocaleDateString();
// date.innerText=`\n Date: ${fulldate}`;
// date.style.color="yellow";
// });






