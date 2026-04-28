
document.addEventListener('DOMContentLoaded',()=>{
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  const TARGET = 'anisgamer226@gmail.com';
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      if(!name||!email||!message){
        msg.className='form-msg err';
        msg.textContent='Please fill all required fields.';
        return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        msg.className='form-msg err';
        msg.textContent='Please enter a valid email.';
        return;
      }
      const subject = encodeURIComponent('GYMC Contact: '+name);
      const body = encodeURIComponent(
        'Name: '+name+'\nEmail: '+email+'\nPhone: '+phone+'\n\nMessage:\n'+message
      );
      window.location.href = `mailto:${TARGET}?subject=${subject}&body=${body}`;
      msg.className='form-msg ok';
      msg.textContent='Opening your email app to send the message to '+TARGET+'…';
      form.reset();
    });
  }

  const dl = document.getElementById('downloadBtn');
  if(dl){
    dl.addEventListener('click',()=>{
      const a = document.createElement('a');
      a.href='gymc-website.zip';
      a.download='gymc-website.zip';
      document.body.appendChild(a);a.click();a.remove();
    });
  }
});
