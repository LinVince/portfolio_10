// Basic app behaviour: reviews carousel, footer year, and simple contact handler

const reviews = [
  {name: 'Maya R., CISO', role: 'Finance', text: 'VArk reduced our alert noise dramatically; the team can finally focus on high priority incidents.'},
  {name: 'Liam T., IT Manager', role: 'Healthcare', text: 'Deployment was smooth and the Vault integration saved us weeks of toil.'},
  {name: 'Elena F., CTO', role: 'SaaS', text: 'Excellent telemetry and solid response playbooks. Agents are lightweight and reliable.'}
];

let current = 0;
const reviewCard = document.getElementById('reviewCard');
const reviewDots = document.getElementById('reviewDots');

function renderReview(i){
  const r = reviews[i];
  reviewCard.innerHTML = `
    <div class=\"rev-text\">\"${r.text}\"</div>
    <div class=\"rev-author\">— ${r.name} <span class=\"rev-role\">${r.role}</span></div>
  `;
  Array.from(reviewDots.children).forEach((d,idx)=> d.classList.toggle('active', idx===i));
}

function setupDots(){
  reviewDots.innerHTML = '';
  reviews.forEach((_,i)=>{
    const dot = document.createElement('div');
    dot.className = 'dot'+(i===0?' active':'');
    dot.addEventListener('click', ()=>{ current = i; renderReview(current); resetAuto(); });
    reviewDots.appendChild(dot);
  });
}

function prev(){ current = (current-1+reviews.length)%reviews.length; renderReview(current); resetAuto(); }
function next(){ current = (current+1)%reviews.length; renderReview(current); resetAuto(); }

document.addEventListener('click', (e)=>{
  if(e.target.matches('.rev-btn.prev')) prev();
  if(e.target.matches('.rev-btn.next')) next();
});

let auto;
function startAuto(){ auto = setInterval(()=>{ next(); }, 6000); }
function resetAuto(){ clearInterval(auto); startAuto(); }

function handleContact(){
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const interest = document.getElementById('interest').value;
  // In a real site you would POST to your backend. Here we just show a friendly message.
  alert(`Thanks ${name}! We\'ll contact you at ${email} about ${interest}.`);
}

function copyEmail(){
  navigator.clipboard?.writeText('contact@vark.cyber')
    .then(()=> alert('Contact email copied to clipboard: contact@vark.cyber'))
    .catch(()=> alert('Please copy email: contact@vark.cyber'));
}

// init
(function(){
  document.getElementById('year').textContent = new Date().getFullYear();
  setupDots();
  renderReview(0);
  startAuto();
})();
