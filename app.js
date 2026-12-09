(function(){
var ais=[
{name:"ChatGPT",sub:"OpenAI - ChatGPT",url:"https://chatgpt.com/",c:"#10a37f",b:"GP"},
{name:"Claude",sub:"Anthropic - Claude",url:"https://claude.ai/",c:"#d97757",b:"Cl"},
{name:"Grok",sub:"xAI - Grok",url:"https://grok.com/",c:"#222222",b:"Gr"},
{name:"Perplexity",sub:"Perplexity AI",url:"https://www.perplexity.ai/",c:"#20808d",b:"Pe"},
{name:"Meta AI",sub:"Meta AI",url:"https://www.meta.ai/",c:"#0082fb",b:"Me"},
{name:"Gemini",sub:"Google Gemini",url:"https://gemini.google.com/",c:"#4285f4",b:"Ge"}
];
var hub=document.getElementById('hub');
ais.forEach(function(a){var link=document.createElement('a');link.className='card';link.href=a.url;link.target='_blank';link.rel='noopener';link.innerHTML='<span class="badge" style="--c:'+a.c+'">'+a.b+'</span><strong>'+a.name+'</strong><span>'+a.sub+'</span><em>'+'\u0996\u09c7\u09be\u09b2\u09cb \u2192</em>';hub.appendChild(link);});
var key='ai-hub:theme';
function pref(){try{return localStorage.getItem(key)||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){return 'light'}}
function set(t){document.documentElement.dataset.theme=t;var b=document.getElementById('themeToggle');if(b)b.textContent=t==='dark'?'\u2600\uFE0F Light':'\uD83C\uDF19 Dark';try{localStorage.setItem(key,t)}catch(e){}var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#17121d':'#fdf6ec';}
var cur=pref();set(cur);
var btn=document.getElementById('themeToggle');if(btn)btn.addEventListener('click',function(){cur=cur==='dark'?'light':'dark';set(cur);});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});}
})();
