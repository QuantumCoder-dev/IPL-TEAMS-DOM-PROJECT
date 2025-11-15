
var arr = [
{
  team:'CSK',
  bg:"csk.jpg",
  primary:'yellow',
  secondary:'blue',
  fullName:'Chennai Super Kings',
  captain:'Ruturaj Gaikwad',
  trophy:'5'
},
{
  team:'DC',
  bg:"dc.jpg",
  primary:'blue',
  secondary:'red',
  fullName:'Delhi Capitals',
  captain:'Axar Patel',
  trophy:'0'
},
{
  
  team:'GT',
  bg:"gt.jpg",
  primary:'navy blue',
  secondary:'gold',
   fullName:'Gujarat Titans',
  captain:'Shubman Gill',
  trophy:'1'

},
{
    team:'KKR',
    bg:"kkr.jpg",
  primary:'purple',
  secondary:'gold',
   fullName:'Kolkata Knight Riders',
  captain:'Ajinkya Rahane',
  trophy:'3'
},
{
  team:'LSG',
  bg:"lsg.jpg",
  primary:'blue',
  secondary:'orange',
   fullName:'Lucknow Super Giants',
  captain:'Ruturaj Gaikwad',
  trophy:'0'
},
{
    team:'MI',
    bg:"mi.png",
  primary:'blue',
  secondary:'gold',
   fullName:'Mumbai Indians',
  captain:'Hardik Pandya',
  trophy:'5'
},
{
    team:'PBKS',
    bg:"pbks.jpg",
  primary:'red',
  secondary:'gold',
   fullName:'Punjab Kings',
  captain:'Sheryas Iyer',
  trophy:'0'
},
{
  team:'RR',
  bg:"rr.jpg",
  primary:'pink',
  secondary:'blue',
   fullName:'Rajasthan Royals',
  captain:'Sanju Samson',
  trophy:'1'

},
{
   team:'RCB',
   bg:"rcb.jpg",
  primary:'red',
  secondary:'darkblue',
  fullName:'Royal Challengers Bengaluru',
  captain:'Rajat Patidar',
  trophy:'1' 
},
{
    team:'SRH',
    bg:"srh.jpg",
  primary:'orange',
  secondary:'black',
   fullName:'Sunrise Hyderabad',
  captain:'Pat Cummins',
  trophy:'1'
}
]


var btn = document.querySelector('button')
var h1 = document.querySelector('h1')
var body = document.querySelector('body')


btn.addEventListener('click',function(){
   var num = Math.floor(Math.random()*arr.length)
   var info = document.querySelector('#info')
   var t = arr[num]
   info.innerHTML = `<h2>Team:${t.team}</h2>
                     <h2>Full Name:${t.fullName}</h2>
                     <h3>Captain:${t.captain}</h3>
                     <h2>Trophy:${t.trophy}</h2>`
   h1.innerHTML=arr[num].team
   info.style.backgroundColor='black';
   info.style.color = 'white';
   h1.style.backgroundColor = arr[num].secondary
   body.style.backgroundColor=arr[num].primary
    body.style.backgroundImage = `url(${t.bg})`
body.style.backgroundSize = "cover"
body.style.backgroundPosition = "center"
})

