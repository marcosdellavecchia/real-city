// Media paths stay portable in settings; drafts resolve to local blob URLs.
export const mediaURL = path => globalThis.REAL_BILLBOARD_MEDIA?.get(path) || path;
const activeVideos = new Set();
const preparedVideos = new Map();
const sourceURL=path=>globalThis.REAL_BILLBOARD_MEDIA?.get(path)||path;
// The landing holds video downloads until the city is ready; other pages load at once.
let mediaGate=null;
export function deferBillboardMedia(){let release;mediaGate=new Promise(resolve=>release=resolve);return release;}
function createVideo() {
  const video=document.createElement('video');
  video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;
  video.setAttribute('playsinline','');video.setAttribute('muted','');video.preload='auto';
  return video;
}
function releaseVideo(video) {
  video.onloadeddata=video.onloadedmetadata=video.oncanplay=video.onplaying=video.onseeked=video.onerror=null;
  video.pause();video.removeAttribute('src');video.load();
}
// Keep the decoder that validated an upload. In particular, don't discard its
// first frame and depend on a second loadeddata event from another element.
export async function prepareBillboardVideo(file) {
  const video=createVideo(),url=URL.createObjectURL(file);
  try {
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(new Error('This video could not be decoded. Try H.264 MP4 or VP9 WebM.')),15000);
      const ready=()=>{
        if(video.readyState<2||!video.videoWidth||!video.videoHeight)return;
        clearTimeout(timer);resolve();
      };
      video.onloadedmetadata=()=>{
        video.width=video.videoWidth;video.height=video.videoHeight;
        ready();
        // Some browsers defer fetching a detached video's first frame until play.
        if(video.readyState<2)video.play().catch(()=>{});
      };
      video.onloadeddata=video.oncanplay=ready;
      video.onerror=()=>{clearTimeout(timer);reject(new Error('Unsupported video codec. Export as H.264 MP4 or WebM.'));};
      video.src=url;video.load();
    });
    video.pause();video.onloadedmetadata=video.onloadeddata=video.oncanplay=video.onerror=null;
    video.width=video.videoWidth;video.height=video.videoHeight;
    return {width:video.videoWidth,height:video.videoHeight,video,url};
  } catch(error) { releaseVideo(video);URL.revokeObjectURL(url);throw error; }
}
export function stageBillboardVideo(path, prepared) { preparedVideos.set(path,prepared.video); }
export function discardPreparedVideo(path) {
  const video=preparedVideos.get(path);
  if(video){preparedVideos.delete(path);releaseVideo(video);}
}
function report(record, status, message, onError) {
  record.mediaStatus = status;
  window.dispatchEvent(new CustomEvent('billboard:media', {detail:{id:record.settings.id,status,message}}));
  if(message) onError?.(message);
}
function tryPlay(record) {
  const video = record.videoElement;
  if(!video || !video.src || record.playPending || !video.paused || record.settings.videoPaused || document.hidden) return;
  record.playPending=true;
  video.play().then(()=>{if(record.videoElement===video)record.mediaStatus='playing';}).catch(()=>{
    if(record.videoElement!==video)return;
    record.mediaStatus='blocked';
    window.dispatchEvent(new CustomEvent('billboard:media',{detail:{id:record.settings.id,status:'blocked',message:'Tap the city to start video playback.'}}));
  }).finally(()=>{if(record.videoElement===video)record.playPending=false;});
}
export function disposeBillboardVideo(record) {
  const video=record.videoElement;
  if(!video) return;
  activeVideos.delete(record);
  releaseVideo(video);
  if(record.image===video) record.image=null;
  record.videoElement=null; record.videoSource=null; record.mediaStatus='ready';record.playPending=false;
}
export function syncBillboardVideo(record, settings, draw, onError, visible=settings.on!==false) {
  const source=settings.content==='video' ? settings.video : '';
  // A hidden sign needs no decoder or network request. Stop already loaded
  // players too; their portable source remains in settings for reactivation.
  if(!visible){disposeBillboardVideo(record);return;}
  if(record.videoSource===source && record.videoElement) {
    record.videoElement.playbackRate=settings.videoRate||1;
    if(record.videoElement.readyState>=2 && record.image!==record.videoElement){
      record.image=record.videoElement;draw();
    }
    return;
  }
  disposeBillboardVideo(record);
  if(!source) return;
  const prepared=preparedVideos.get(source),video=prepared||createVideo();
  preparedVideos.delete(source);
  record.videoElement=video;record.videoSource=source;record.mediaStatus='loading';record.lastVideoTime=-1;record.lastVideoPaint=0;
  record.image=null;
  video.playbackRate=settings.videoRate||1;
  const frameReady=()=>{
    if(record.videoElement!==video||video.readyState<2)return;
    video.width=video.videoWidth;video.height=video.videoHeight;
    record.image=video;record.lastVideoTime=video.currentTime;draw();report(record,video.paused?'ready':'playing');
  };
  video.onloadedmetadata=()=>{
    if(record.videoElement!==video)return;
    video.width=video.videoWidth;video.height=video.videoHeight;frameReady();
    if(record.settings.on&&!record.settings.videoPaused)tryPlay(record);
  };
  video.onloadeddata=video.oncanplay=video.onplaying=video.onseeked=frameReady;
  video.onerror=()=>{if(record.videoElement===video)report(record,'error',`Video for ${record.settings.name} could not play. Use a browser-compatible MP4 (H.264) or WebM.`,onError);};
  activeVideos.add(record);
  if(prepared)frameReady();
  else Promise.resolve(mediaGate).then(()=>{if(record.videoElement===video){video.src=sourceURL(source);video.load();}});
}
export function updateBillboardVideo(record, enabled, draw) {
  const video=record.videoElement;
  if(!video)return;
  const play=enabled&&!record.settings.videoPaused&&!document.hidden;
  if(!play){if(!video.paused)video.pause();}
  else if(record.mediaStatus!=='blocked'&&record.mediaStatus!=='error')tryPlay(record);
  const now=performance.now();
  if(record.settings.on!==false && video.readyState>=2 && (record.image!==video || record.lastVideoTime!==video.currentTime && now-record.lastVideoPaint>=1000/24)){
    video.width=video.videoWidth;video.height=video.videoHeight;
    record.lastVideoPaint=now;record.lastVideoTime=video.currentTime;record.image=video;draw();
  }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const r of activeVideos)r.videoElement?.pause();});
document.addEventListener('pointerdown',()=>{for(const r of activeVideos)if(r.settings.on&&r.mediaStatus==='blocked')tryPlay(r);},{passive:true});
