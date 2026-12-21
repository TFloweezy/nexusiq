const screens=[
  [
    "dashboard",
    "Overview",
    "Your last ten games, at a glance.",
    "Check your win rate, KDA and recent picks. Open a match to see what shaped the result.",
    "Demo dashboard showing Vesper’s match history and a 60% win rate"
  ],
  [
    "coach",
    "Coaching",
    "Why did I fall behind?",
    "Ask about a specific loss. In this Yasuo game, Coach traces a 21 CS deficit to an early death and suggests where to ward on your next push.",
    "Coach answering a question about Yasuo’s lane against Zed"
  ],
  [
    "review",
    "Post-game",
    "Find the turning point.",
    "Revisit the first gank at 05:35, check the gold gap and take one concrete goal into your next game.",
    "Match breakdown with a timeline, scoreboard and river warding goal"
  ],
  [
    "champions",
    "Champions",
    "Know both sides of the lane.",
    "Compare Ahri and Garen side by side. Check their strengths, weaknesses and the abilities to watch before you pick.",
    "Champion comparison with playstyles and matchup advice"
  ],
  [
    "draft",
    "Draft Lab",
    "Test a team before you lock in.",
    "Pick both teams manually. Swap a champion to see how the damage mix, frontline and engage change.",
    "Draft Lab showing two five-champion teams and their composition"
  ],
  [
    "tracking",
    "Performance",
    "Look beyond the win rate.",
    "Follow your KDA across ten games and compare wins with losses. Switch to laning or vision to see which habits hold up.",
    "Performance graph and combat statistics for wins and losses"
  ],
  [
    "training",
    "Training",
    "Give your next game a focus.",
    "Set a weekly farming challenge, log each attempt and compare it with your own baseline.",
    "Training plan targeting seven CS per minute by minute ten"
  ]
]
const tabs=[...document.querySelectorAll('.tabs button')]
const shot=document.querySelector('#shot')
const viewer=document.querySelector('dialog')
let index=0
function show(n){
  index=(n+screens.length)%screens.length
  const [key,,title,summary,alt]=screens[index]
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(index===i)))
  document.querySelector('#counter').textContent='0'+(index+1)+' / 07'
  document.querySelector('.caption h2').textContent=title
  document.querySelector('.caption p').textContent=summary
  shot.alt=alt
  shot.src='media/'+key+'.webp'
}
tabs.forEach((tab,i)=>tab.onclick=()=>show(i))
document.querySelectorAll('.arrows button').forEach((button,i)=>{
  button.onclick=()=>show(index+(i?1:-1))
})
document.querySelector('.screen').onclick=()=>{
  const zoom=viewer.querySelector('img')
  zoom.src=shot.src
  zoom.alt=shot.alt
  viewer.showModal()
  zoom.parentElement.scrollTo(0,0)
}
viewer.onclick=event=>{if(event.target===viewer)viewer.close()}
