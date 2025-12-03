export default function Contact(){
  const submit = async (e)=>{
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const okEmail = /^\S+@\S+\.\S+$/.test(payload.email);
    if(!okEmail) return alert("Please enter a valid email.");
    const r = await fetch('/api/contact', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(r.ok) alert('Thanks!'); else alert('Error sending message');
  };
  return (
    <form onSubmit={submit} style={{padding:"1rem",display:"grid",gap:"0.5rem",maxWidth:420}}>
      <input name="name" placeholder="Name" required/>
      <input name="email" placeholder="Email" type="email" required/>
      <textarea name="comment" placeholder="Comment" required/>
      <button>Send</button>
    </form>
  );
}
