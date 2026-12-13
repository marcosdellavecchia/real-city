// Spatially stable screen grid: average each cell, antialias mark edges and
// crossfade the alphabet at tone boundaries instead of snapping every frame.
export const introRasterShader = `
uniform sampler2D tDiffuse;
uniform vec2 resolution;
uniform float amount,pitch,shape,contrast,brightness,markSize;
uniform vec3 inkColor,paperColor;
varying vec2 vUv;
float edge(float distance,float radius,float aa){
 return 1.-smoothstep(radius-aa,radius+aa,distance);
}
void main(){
 vec4 original=texture2D(tDiffuse,vUv);
 if(amount<=0.){gl_FragColor=original;return;}
 vec2 pixel=vUv*resolution;
 vec2 cell=floor(pixel/pitch);
 vec2 center=(cell+.5)*pitch/resolution;
 vec2 offset=vec2(pitch*.22)/resolution;
 vec3 source=(texture2D(tDiffuse,center+offset).rgb
  +texture2D(tDiffuse,center-offset).rgb
  +texture2D(tDiffuse,center+vec2(offset.x,-offset.y)).rgb
  +texture2D(tDiffuse,center+vec2(-offset.x,offset.y)).rgb)*.25;
 source=clamp(source,0.,1.);
 float energy=max(dot(source,vec3(.2126,.7152,.0722))*1.5,source.b*.65);
 float tone=clamp((pow(smoothstep(.025,.68,energy),.9)-.5)*contrast+.5+brightness,0.,1.);
 vec2 local=(fract(pixel/pitch)-.5)/markSize;
 vec2 q=abs(local);
 float aa=.65/max(pitch*markSize,1.);
 float dotMark=edge(length(local),mix(.08,.16,clamp((tone-.035)/.165,0.,1.)),aa);
 float crossMark=edge(abs(q.x-q.y),.085,aa)
  *edge(max(q.x,q.y),mix(.22,.35,clamp((tone-.2)/.2,0.,1.)),aa);
 float diamondMark=edge(q.x+q.y,mix(.34,.55,clamp((tone-.4)/.22,0.,1.)),aa);
 float squareMark=edge(max(q.x,q.y),mix(.34,.465,clamp((tone-.62)/.38,0.,1.)),aa);
 float ink=dotMark*smoothstep(.015,.055,tone);
 ink=mix(ink,crossMark,smoothstep(.17,.23,tone));
 ink=mix(ink,diamondMark,smoothstep(.37,.43,tone));
 ink=mix(ink,squareMark,smoothstep(.59,.65,tone));
 if(shape>.5){
  float radius=sqrt(tone)*.49;
  if(shape<1.5)ink=edge(length(local),radius,aa);
  else if(shape<2.5)ink=edge(abs(q.x-q.y),mix(.02,.25,tone),aa)*edge(max(q.x,q.y),radius,aa);
  else if(shape<3.5)ink=edge(q.x+q.y,radius*1.4,aa);
  else ink=edge(max(q.x,q.y),radius,aa);
  ink*=smoothstep(0.,.02,tone);
 }
 gl_FragColor=vec4(mix(original.rgb,mix(paperColor,inkColor,ink),amount),original.a);
}`;
