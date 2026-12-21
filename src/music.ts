let audio:AudioContext|undefined
let step=0
let mood:'yard'|'street'|'dance'|'alarm'|'quiet'|'war'='yard'
export function score(next:typeof mood){mood=next;step=0}
// Variations on the rising "相见" phrase from the design notes.
const melody=[0,2,7,9,null,null,7,null,9,12,14,12,9,null,null,null,7,9,7,2,4,null,2,null,0,2,7,9,7,null,2,null]
export function note(freq:number,len=.65,vol=.04,delay=0,end=freq){
 if(!audio||audio.state!=='running')return
 const start=audio.currentTime+delay
 const osc=audio.createOscillator(),gain=audio.createGain()
 osc.type='triangle';osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(end,start+len)
 gain.gain.setValueAtTime(.0001,start)
 gain.gain.exponentialRampToValueAtTime(vol,start+.012)
 gain.gain.exponentialRampToValueAtTime(.0001,start+len)
 osc.connect(gain).connect(audio.destination);osc.start(start);osc.stop(start+len)
}
export function sound(on:boolean){
 if(!on){audio?.suspend();return}
 if(!audio){
   audio=new AudioContext()
   setInterval(()=>{
     if(audio?.state!=='running')return
     if(mood==='quiet'||mood==='dance')return
     if(mood==='war'){
       note(115,.45,.135,0,37);note(92,.31,.065,.29,40)
       if(step%4===0)note([73,65,55,49][step/4%4],2.1,.055)
       step++;return
     }
     if(mood==='street'||mood==='alarm'){
       const dark=mood==='alarm'
       for(const [j,f] of [1,1,1.122,1].entries())
          note((dark?86:330)*f,.18,j%2?.025:.054,j*.155,dark?37:330*f)
       if(dark)return
     }
     const n=melody[step%melody.length]
     if(n!==null){note(220*2**(n/12),1.8,.049);note(440*2**(n/12),.45,.009)}
     if(!(step%4))note([110,82.41,98,92.5][step/4%4],3.4,.036)
     step++
   },620)
 }
 audio.resume()
}

// Both the performers' arms and the score follow the parade clock.
export function festivalBeat(index:number,alarm:boolean){
 if(alarm){
   note(137,.34,.175,0,31)
   if(index%3===0)note(84,.49,.09,0,36)
   return
 }
 const heavy=index%4===0
 note(heavy?154:124,.37,heavy?.18:.12,0,42)
 note(303,.064,.032,0,74)
 if(index%4===3)note(165,.21,.066,.24,64)
 if(index%4===0){
   for(const [n,tone] of [877,1307,2134,2469].entries())note(tone,1.1,.015/(1+n),0,tone*.967)
 }
 const f=[330,392,440,587,659,587,440,392][index%8]
 note(f,.39,.034,.025,f*.994);note(f*2,.26,.008,.026)
}
