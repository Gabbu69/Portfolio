export const EFFECTS_STORAGE_KEY = "gab-portfolio-effects";
export const EFFECTS_CHANGE_EVENT = "portfolio:effects-change";

export function effectsAllowed(preference: string | null | undefined) {
  return preference === "on";
}

export function getEffectsEnabled() {
  return effectsAllowed(document.documentElement.dataset.effects);
}

export function setEffectsEnabled(enabled: boolean) {
  const value = enabled ? "on" : "off";
  document.documentElement.dataset.effectsPreference = value;
  document.documentElement.dataset.effects = value;
  try { localStorage.setItem(EFFECTS_STORAGE_KEY, value); } catch { /* The current document still remembers the choice. */ }
  // An explicit preview link should not override a later choice in the control.
  const url = new URL(location.href);
  if (url.searchParams.has("effects")) {
    url.searchParams.delete("effects");
    history.replaceState(history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }
  window.dispatchEvent(new Event(EFFECTS_CHANGE_EVENT));
}

// Apply the saved choice before paint so the intro never flashes on a first visit.
export const effectsBootstrap = `(function(){
  var root=document.documentElement,key='${EFFECTS_STORAGE_KEY}',preference;
  try{preference=localStorage.getItem(key)}catch(e){}
  var query=new URLSearchParams(location.search).get('effects');
  if(query==='on'||query==='off'){
    preference=query;
    try{localStorage.setItem(key,query)}catch(e){}
  }
  function apply(value){
    root.dataset.effectsPreference=value==='on'||value==='off'?value:'default';
    root.dataset.effects=value==='on'?'on':'off';
  }
  apply(preference);
  addEventListener('storage',function(event){
    if(event.key!==key&&event.key!==null)return;
    apply(event.newValue);
    dispatchEvent(new Event('${EFFECTS_CHANGE_EVENT}'));
  });
})()`;
