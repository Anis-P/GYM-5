
document.addEventListener('DOMContentLoaded',()=>{
  const f = document.getElementById('bookForm');
  const msg = document.getElementById('bookMsg');
  if(!f) return;
  f.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = {
      name:f.name.value.trim(),
      phone:f.phone.value.trim(),
      email:f.email.value.trim(),
      plan:f.plan.value,
      timing:f.timing.value,
      notes:f.notes.value.trim()
    };
    if(!data.name||!data.phone||!data.plan){
      msg.className='form-msg err';
      msg.textContent='Please complete the required fields.';
      return;
    }
    const subject = encodeURIComponent('GYMC Booking: '+data.name);
    const body = encodeURIComponent(
      'New gym booking request\n\n'+
      'Name: '+data.name+'\nPhone: '+data.phone+'\nEmail: '+data.email+
      '\nPlan: '+data.plan+'\nPreferred timing: '+data.timing+
      '\n\nNotes:\n'+data.notes
    );
    window.location.href=`mailto:anisgamer226@gmail.com?subject=${subject}&body=${body}`;
    msg.className='form-msg ok';
    msg.textContent='Thanks '+data.name+'! Your booking request is ready to send.';
    f.reset();
  });
});
