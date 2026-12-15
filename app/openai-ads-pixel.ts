// Keep the bootstrap in the document head; only load the SDK after an explicit
// ad-measurement choice and only on the public marketing entry points.
export const openAiAdsBootstrap = `(function(w,d){
  var key="dreki.ad-measurement.v1";
  var paths=["/","/about","/book","/contact","/free-audit","/social-media-marketing","/brand-development","/privacy","/terms"];
  function allowed(){
    var path=w.location.pathname;
    if(path.length>1&&path.endsWith("/"))path=path.slice(0,-1);
    return paths.indexOf(path)!==-1;
  }
  var choice=null;
  try{choice=w.localStorage.getItem(key);}catch(e){}
  function start(){
    if(!allowed()||w.oaiq)return;
    var q=function(){q.q.push(arguments);};q.q=[];w.oaiq=q;
    q("consent",true);
    q("init",{pixelId:"K6iwLbsMeVuJ82eNgCtXPE",debug:true});
    var j=d.createElement("script");j.async=true;
    j.src="https://bzrcdn.openai.com/sdk/oaiq.min.js";
    d.head.appendChild(j);
  }
  w.drekiAdMeasurement={
    available:allowed,
    get:function(){return choice;},
    sync:function(){if(choice==="allow"&&allowed()&&!w.oaiq)start();},
    set:function(value){
      if(!allowed()||(value!=="allow"&&value!=="decline"))return;
      choice=value;
      try{w.localStorage.setItem(key,value);}catch(e){}
      if(value==="allow"){
        if(w.oaiq)w.oaiq("consent",true);else start();
      }else if(w.oaiq){w.oaiq("consent",false);}
    }
  };
  if(choice==="allow")start();
})(window,document);`;
