/* Sky, clouds and lens: the drawing instructions for the graphics card. The flight goes from night in Tokyo to morning in Los Angeles. */
(function () {
const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.03+vec3(7.1,3.7,1.9);a*=.5;}return s;}`;
/* place on a globe picture whose seam is over Africa, far from the flight */
const UV = 'vec2 sph(vec3 n){return vec2(atan(n.z,-n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5);}';

window.FX = {
  NOISE,
  /* the colours of the sky along the way: 0 Tokyo at night ... 1 Los Angeles in the morning */
  sky: [
    { w: 0, zen: '#050712', hor: '#1c2140', glow: '#6d6a94', lit: '#5b6488', dark: '#0a0d1a', stars: .85, sun: -13, amber: 1 },
    { w: .24, zen: '#060b1a', hor: '#213757', glow: '#86a3cc', lit: '#8498bb', dark: '#0e1730', stars: 1, sun: -10, amber: .5 },
    { w: .5, zen: '#0a1228', hor: '#35507a', glow: '#a9b8d8', lit: '#98a6c4', dark: '#141d38', stars: .8, sun: -7, amber: .3 },
    { w: .74, zen: '#17213f', hor: '#756a78', glow: '#efb698', lit: '#c0a7a4', dark: '#28263f', stars: .3, sun: -2.4, amber: .2 },
    { w: 1, zen: '#2c4474', hor: '#e39a6c', glow: '#ffd09a', lit: '#f7cda8', dark: '#5a4760', stars: 0, sun: 2.6, amber: .5 },
  ],
  skyV: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;}',
  skyF: `uniform vec3 zen,hor,glow,upc,sun;uniform float sinH,scale,o,space;varying vec3 d;
  void main(){vec3 v=normalize(d);float s=(dot(v,upc)-sinH)/scale,k=pow(clamp(s,0.,1.),.62),c=max(dot(v,sun),0.);
    vec3 col=mix(hor,zen,k)*mix(1.,.12+.34*exp(-max(s,0.)*4.),space);
    col+=glow*(pow(c,mix(7.,26.,space))*.42+pow(c,mix(48.,130.,space))*.75)*exp(-max(s,0.)*mix(1.1,.5,space))*mix(1.,.8,space);
    col+=vec3(1.,.93,.82)*smoothstep(.99972,.99992,c)*14.*step(0.,s+.01);
    gl_FragColor=vec4(col*o,1.);}`,
  /* the clouds are painted once onto a globe map, then moved */
  bakeF: `varying vec2 u;${NOISE}void main(){float lo=(u.x-.5)*6.2831853,la=(u.y-.5)*3.14159265;vec3 n=vec3(-cos(la)*cos(lo),sin(la),cos(la)*sin(lo));vec3 w=vec3(fbm(n*3.+2.),fbm(n*3.+8.),fbm(n*3.+15.))-.5;
    float a=fbm(n*vec3(5.,7.,5.)+w*2.6),b=fbm(n*17.+w*4.);gl_FragColor=vec4(a,b,fbm(n*52.+w*5.),1.);}`,
  /* flat cloud, for flying through */
  flatF: `varying vec2 u;${NOISE}void main(){vec3 p=vec3(u*7.,4.);vec3 w=vec3(fbm(p+3.),fbm(p+11.),fbm(p+19.))-.5;gl_FragColor=vec4(fbm(p+w*2.4),0.,0.,1.);}`,
  cloudV: 'varying vec3 n,w;void main(){n=normalize(position);w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  cloudF: `uniform sampler2D m;uniform vec3 lit,dark,sun;uniform float t,o,th,near;varying vec3 n,w;${UV}
  float den(vec2 u){vec3 a=texture2D(m,u).rgb;return a.r*.62+a.g*.3+(texture2D(m,u*vec2(5.,5.)).b*.6+a.b*.4)*.2;}
  void main(){vec2 u=sph(n)+vec2(t*.0011,0.);float d=den(u),e=den(u+vec2(-.0035,.004));float a=smoothstep(th,th+.17,d);
    vec3 v=cameraPosition-w;float l=length(v),face=dot(n,v/l);a*=smoothstep(.0,.16,face)*smoothstep(near*.25,near,l);
    float s=clamp((d-e)*7.+.5,0.,1.);vec3 c=mix(dark,lit,s*.75+.2*smoothstep(.1,.7,1.-face)+.12*d);float b=pow(max(dot(-v/l,sun),0.),10.);c+=lit*b*.55*(1.-a*.5);
    gl_FragColor=vec4(c,a*o);}`,
  /* the lens: speed blur and cloud for the first flight only, a soft sun, and the fade to paper at the end */
  /* never let one broken point of light spread */
  safeF: 'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;uvec3 b=floatBitsToUint(c)&uvec3(0x7f800000u);if(b.r==0x7f800000u||b.g==0x7f800000u||b.b==0x7f800000u)c=vec3(0.);gl_FragColor=vec4(clamp(c,0.,40.),1.);}',
  lensV: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  lensF: `uniform sampler2D tDiffuse,m;uniform vec2 sunAt,mid;uniform vec3 fogA,fogB,glow,paper;uniform float fog,vel,t,aspect,sunV,dawn,still;varying vec2 u;
  float r1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),o=(x<.08?x-6.25*x*x:.04)*.7;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,q=1.-d*d/(p+d-.76);c*=q/p;float g=1.-1./(.15*(p-q)+1.);return mix(c,vec3(q),g);}
  float cl(vec2 p){return texture2D(m,p*.17+vec2(.31,.52)).r;}
  void main(){vec2 c=u-mid;float l2=dot(c*vec2(aspect,1.),c*vec2(aspect,1.)),j=r1(u*917.+t)-.5;vec3 col=vec3(0.);float ab=vel*.004;
    if(vel>.004){float W=0.;for(int i=0;i<12;i++){float f=(float(i)+.5+j)/12.,s=1.-vel*.17*f*smoothstep(.0,.35,l2+.04);vec2 q=mid+c*s;float w=1.-f*.55;col+=w*vec3(texture2D(tDiffuse,mid+(q-mid)*(1.+ab)).r,texture2D(tDiffuse,q).g,texture2D(tDiffuse,mid+(q-mid)*(1.-ab)).b);W+=w;}col/=W;}
    else col=texture2D(tDiffuse,u).rgb;
    if(sunV>.01){vec2 q=(u-sunAt)*vec2(aspect,1.);col+=glow*sunV*.055*exp(-length(q)*3.4);}
    if(fog>.004){vec2 q=c*vec2(aspect,1.);float a=0.,b=0.;for(int i=0;i<3;i++){float p=fract(t*.42+float(i)/3.),s=mix(3.4,.55,p),w=sin(3.14159*p);vec2 z=q*s+vec2(float(i)*3.7,float(i)*1.9);a+=cl(z)*w;b+=cl(z+vec2(-.05,.09))*w;}a/=1.73;b/=1.73;
      float k=smoothstep(.86-fog*.62,1.1-fog*.62,a*1.18+l2*.12);vec3 f=mix(fogB,fogA,clamp((a-b)*6.+.55,0.,1.));col=mix(col,f,k*min(1.,fog*1.6)*.96);}
    col*=1.-.34*smoothstep(.12,1.05,l2);col=neutral(max(col,0.));col=mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,col));
    col+=(r1(u*731.+fract(t))-.5)*.012*still;
    col=mix(col,paper,smoothstep(0.,1.,dawn));
    gl_FragColor=vec4(col,1.);}`,
};
})();
