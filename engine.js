const initial=(config={})=>({config:{name:'VOLLEYBALL CHAMPIONSHIP',a:'TEAM A',b:'TEAM B',ca:'#193c77',cb:'#8e303a',best:5,sponsor:'',la:'',lb:'',...config},points:[0,0],sets:[0,0],past:[],server:null,pending:false,done:false});
function point(s,i){if(s.done||s.pending||![0,1].includes(i))return s;let n=structuredClone(s);n.points[i]++;n.server=i;let target=n.past.length===n.config.best-1?15:25;if(n.points[i]>=target&&n.points[i]-n.points[1-i]>=2){n.sets[i]++;n.past.push([...n.points]);n.done=n.sets[i]>n.config.best/2;n.pending=!n.done;}return n;}
function next(s){if(!s.pending)return s;return {...s,points:[0,0],server:null,pending:false};}
module.exports={initial,point,next};
