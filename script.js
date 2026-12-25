const menubutton = document.getElementById('menu-button');
const nav = document.getElementById('nav');

menubutton.addEventListener('click',function () {
  const currentdisplay = nav.style.display;

  if(currentdisplay =='flex'){
    nav.style.display='none';

  }

   else {
    nav.style.display = 'flex';


   }

})