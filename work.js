const work=[
['WhoSent','Browser extension','JavaScript · Chrome APIs','See who sent an email before opening it.','Two senders can both appear as “Support” in Gmail. WhoSent adds a domain or full address right beside the sender name.','The extension updates labels as Gmail redraws the inbox. A click copies the address, and the extension stores preferences locally. Message data stays in the browser.','WhoSent',
'<div class="mail"><strong>Inbox</strong><div>Support <b>stripe.com</b> <small>Payment received</small></div><div>Support <b>github.com</b> <small>New sign-in</small></div><div>Team <b>figma.com</b> <small>Design updates</small></div></div>'],
['AirPlay','Full-stack','C# · Blazor · SQL Server','Book a futsal court and organize a campus match.','Students at Air University need a free court, a time that works and enough players. AirPlay brings court discovery, booking and invitations into one workflow.','ASP.NET Core Identity handles student access. The scheduling logic checks for conflicting bookings when a player reschedules. SQL integration tests exercise booking changes against a real database.','AirPlay',
'<div class="court"><i></i><strong>AirPlay</strong></div>'],
['Review Sentiment Analyzer','Machine learning','Python · NLTK · scikit-learn','Classify customer feedback and inspect confidence.','I built a notebook that predicts whether a review expresses a positive or negative opinion.','After cleaning the text, I use TF-IDF to give more weight to terms that distinguish one review from the rest. The interactive predictor displays the model’s confidence alongside the label.','review-sentiment-analyzer',
'<div class="sentiment">“So easy to use.”<b>Positive</b></div>'],
['FPL AI','Machine learning','XGBoost · SciPy · Next.js','Build a legal squad from projected player points.','Choosing the highest-scoring players individually can leave a squad over budget or short of defenders. The optimizer solves for the squad as a whole.','The prediction model uses prior gameweeks to test estimates against historical results. The separate optimizer uses supplied projections for 15 players and a starting eleven. Current fixtures are live, while model evaluation is historical.','Premier_League_Fantasy_Prediction',
'<div class="chart"><strong>FPL AI</strong>'+[26,33,23,56,45,68,53,70,87,65,98].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>']
];
const panel=document.querySelector('dialog'), cards=document.querySelector('#projects'),filters=document.querySelector('#filters');
for(const category of ['All',...new Set(work.map(w=>w[1]))]){
 let btn=document.createElement('button');btn.textContent=category;
 btn.onclick=()=>{for(let b of filters.children)b.setAttribute('aria-pressed',String(b===btn));for(let card of cards.children)card.hidden=category!=='All'&&card.dataset.type!==category};
 filters.append(btn)
}
const collaborations=[
 ['Matchify','Collaborative project · Air University','React Native · TypeScript · PostgreSQL','Find an indoor court, book a slot and join a team.','Our final-year project at Air University connects players and indoor sports facilities. Players can pay for bookings from a wallet and enter tournaments.','Facility owners manage their courts, prices and time slots. A separate Python service forecasts demand and estimates the risk of missed bookings.','hamzaazeem10/matchifyy','<strong>Matchify</strong>'],
 ['VitalWatch','Collaborative project · Stream processing','Python · Apache Kafka · MongoDB','Track simulated vital signs across a ward and investigate alerts.','VitalWatch streams readings from simulated patients through Apache Kafka. It tracks changes over time for each patient and shows the reasons for alerts on a live dashboard.','MongoDB stores readings and alerts as time series. The team can replay events to measure detection delays, false alarms and missed events.','muhmmadalikhan94/vitalwatch','<div><svg viewBox="0 0 500 94" fill="none" stroke="#54ffcf" stroke-width="3" stroke-linejoin="round"><path d="M0 54H75Q85 35 95 54H110L118 65 129 6 140 88 151 54H165Q182 26 199 54H280Q290 35 300 54H315L323 65 334 6 345 88 356 54H370Q387 26 404 54H500"/></svg>VitalWatch</div>']
];
const teamCards=document.querySelector('#team-projects');
[...work,...collaborations].forEach(([name,type,stack,desc,challenge,solution,repo,art],index)=>{
 let card=document.createElement('button');card.className='project';card.dataset.type=type;
 card.innerHTML='<div aria-hidden="true" class="cover c'+index+'">'+art+'</div><div class="meta">'+stack+'</div><h3>'+name+'</h3><p>'+desc+'</p>';
 card.onclick=()=>{panel.querySelector('article').innerHTML='<div class="mono">'+type+'</div><h2 id="title">'+name+'</h2><p>'+challenge+'</p><p>'+solution+'</p><div class="meta">'+stack+'</div><a class="primary" href="https://github.com/'+(repo.includes('/')?repo:'bilalawaiskhan/'+repo)+'">View on GitHub</a>';panel.showModal()};
 if(index<work.length) cards.append(card); else teamCards.append(card)
});
filters.firstChild.click();
document.querySelector('#close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close()};
const menuButton=document.querySelector('#menu');
function closeMenu(){menuButton.setAttribute('aria-expanded','false')}
menuButton.onclick=()=>menuButton.setAttribute('aria-expanded',menuButton.getAttribute('aria-expanded')!=='true');
document.querySelector('nav').onclick=closeMenu;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()});
const heading=document.querySelector('h1');
function fitName(){
 heading.style.transform='';
 if(matchMedia('(max-width:760px)').matches)return;
 const range=document.createRange();range.selectNodeContents(heading);
 heading.style.transform='scaleX('+((document.body.clientWidth+heading.offsetHeight*.022)/range.getBoundingClientRect().width)+')';
}
document.fonts.ready.then(fitName);
window.addEventListener('resize',fitName);
