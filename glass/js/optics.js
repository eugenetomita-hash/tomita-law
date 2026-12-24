/* Real optics. For every pixel of glass a ray is followed through the panes: it bends when it enters, loses red light on its way (that is why
   long paths, such as the edges, are deep blue), is thrown back inside when it meets a side too flat, and ends in a white photo studio.
   GLASS falls back to the simpler drawing on computers that are too slow for this. */
window.OPTICS = function (N) {
  const VS = `in vec3 aSize;in float aId;out vec3 vW;flat out int vId;void main(){vId=int(aId+.5);vec4 w=instanceMatrix*vec4(position*aSize,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const FS = `precision highp float;precision highp int;precision highp sampler2D;in vec3 vW;flat in int vId;out vec4 o;uniform sampler2D tB;uniform int uSteps;uniform vec3 uKey;uniform float uSpp;uniform vec2 uPx;
  vec4 T(int i,int r){return texelFetch(tB,ivec2(i,r),0);}
  vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);} vec3 inv(vec4 q,vec3 v){return rot(vec4(-q.xyz,q.w),v);}
  /* the studio: white all round, one bright window above, and dark blue cards at the sides that draw the edges */
  vec3 K1(){return normalize(uKey);}
  vec3 studio(vec3 p,vec3 d){d=normalize(d*11.+p);vec3 c=mix(vec3(.86,.935,1.),vec3(1.),smoothstep(-.7,.0,d.y));
    float x=dot(d,K1()),side=abs(x);c=mix(c,vec3(.50,.71,1.),smoothstep(.66,.90,side)*.75);c=mix(c,vec3(.05,.20,.80),smoothstep(.90,.985,side)*.85);
    c=mix(c,vec3(1.25),smoothstep(.55,.66,d.y)*smoothstep(.93,.80,d.y));c=mix(c,vec3(.40,.62,1.),smoothstep(.90,.985,abs(d.y))*.7);return c;}
  /* what the polished faces mirror: a tall window on one side, a soft light above, a dim room elsewhere */
  vec3 gloss(vec3 p,vec3 d){d=normalize(d*7.+p*1.15);float x=dot(d,K1());float win=smoothstep(.10,.16,x)*smoothstep(.52,.44,x)*smoothstep(-.35,.0,d.y)*smoothstep(.86,.70,d.y);win*=1.-.55*smoothstep(.018,.008,abs(x-.31));float top=smoothstep(.45,.85,d.y),l=smoothstep(-.55,-.72,x)*smoothstep(-.95,-.80,x);
    return mix(vec3(.60,.77,.98),vec3(1.),clamp(.25+win+top*.8+l*.7,0.,1.))*(.72+2.1*win+1.1*top+.9*l);}
  bool near(vec3 ro,vec3 rd,int skip,out int id,out float tt){tt=1e9;id=-1;for(int i=0;i<${N};i++){if(i==skip)continue;vec4 a=T(i,0);vec4 z=T(i,2);if(a.w<.02)continue;vec3 oc=ro-a.xyz;float b=dot(oc,rd),rr=dot(z.xyz,z.xyz),c=dot(oc,oc)-rr;if(b>0.&&c>0.)continue;if(b*b-c<0.)continue;
      vec4 q=T(i,1);vec3 O=inv(q,oc),D=inv(q,rd),m=1./(D+vec3(1e-7)),k=abs(m)*z.xyz,t1=-m*O-k,t2=-m*O+k;float n=max(max(t1.x,t1.y),t1.z),f=min(min(t2.x,t2.y),t2.z);if(n<f&&n>1e-4&&n<tt){tt=n;id=i;}}return id>=0;}
  /* the normal, rounded where two sides meet: that is the polished edge */
  vec3 norm(vec3 p,vec3 h){float r=min(.026,min(h.x,min(h.y,h.z))*.75);vec3 q=abs(p)-(h-r);vec3 a=max(q,0.);float m=max(q.x,max(q.y,q.z));if(dot(a,a)<1e-10)a=vec3(q.x>=m,q.y>=m,q.z>=m);return normalize(a)*sign(p);}
  vec3 trace(vec3 ro,vec3 rd){vec3 L=vec3(0.),thr=vec3(1.),bend=vec3(0.);int id=-1;float t;if(!near(ro,rd,-1,id,t))return vec3(-1.);vec3 p=ro+rd*t,r0=rd;bool inside=false;
    for(int s=0;s<uSteps;s++){vec4 a=T(id,0),q=T(id,1),z=T(id,2),e=T(id,3);float n1=mix(1.,1.47,a.w);vec3 lp=inv(q,p-a.xyz),ld=inv(q,rd);
      if(!inside){vec3 n=norm(lp,z.xyz);if(dot(n,ld)>-.02)n=normalize(n-ld*(dot(n,ld)+.02));float c=-dot(n,ld),f0=pow((n1-1.)/(n1+1.),2.),F=f0*1.25+(1.-f0)*pow(1.-c,5.);F*=a.w;vec3 rl=rot(q,reflect(ld,n));L+=thr*F*gloss(p,rl);thr*=1.-F;ld=refract(ld,n,1./n1);rd=rot(q,ld);inside=true;}
      else{vec3 m=1./(ld+vec3(1e-7)),k=abs(m)*z.xyz,t2=-m*lp+k;float f=max(0.,min(min(t2.x,t2.y),t2.z));vec3 x=lp+ld*f;
        float band=e.z>.001?smoothstep(e.z,e.z-.012,abs((lp.y+x.y)*.5-e.y-e.w*(lp.x+x.x)*.5)):0.,red=max(z.w,band);float gy=clamp(.5-.5*(lp.y+x.y)*.5/z.y+.22*(lp.x+x.x)*.5/z.x,0.,1.),den=mix(.42,1.75,gy*gy*(3.-2.*gy));vec3 blue=vec3(2.45,1.02,.045)*den*(1.+.9*e.x),rose=vec3(.03,2.5,2.0)*mix(.7,1.5,gy);thr*=exp(-mix(blue,rose,red)*f*a.w*(z.z>.2?.42:1.));
        vec3 n=-norm(x,z.xyz);if(dot(n,ld)>-.02)n=normalize(n-ld*(dot(n,ld)+.02));vec3 w=refract(ld,n,n1);p=a.xyz+rot(q,x);
        if(dot(w,w)<.5){ld=reflect(ld,n);rd=rot(q,ld);p+=rd*1e-4;}
        else{float c=-dot(n,ld),f0=pow((n1-1.)/(n1+1.),2.),F=(f0+(1.-f0)*pow(1.-min(1.,length(w-n*dot(w,n))),1.)*0.)*a.w;L+=thr*F*vec3(.62,.82,1.);thr*=1.-F;rd=rot(q,w);inside=false;int o2=id;if(!near(p,rd,o2,id,t)){bend=(rd-r0)*.045;vec3 c1=studio(p,normalize(rd-bend)),c2=studio(p,rd),c3=studio(p,normalize(rd+bend));return L+thr*vec3(c1.r,c2.g,c3.b);}p+=rd*t;}}
      if(max(thr.r,max(thr.g,thr.b))<.02)return L;}
    return L+thr*vec3(.86,.94,1.);}
  void main(){vec3 rd=normalize(vW-cameraPosition),dx=dFdx(vW),dy=dFdy(vW);vec3 c=vec3(0.);float n=0.;int S=int(uSpp);for(int i=0;i<S;i++){vec2 j=S==1?vec2(0.):vec2(i==0||i==3?-.25:.25,i<2?-.25:.25)*(S==2?vec2(1.,i==0?1.:-1.):vec2(1.));vec3 d=normalize(vW+dx*j.x+dy*j.y-cameraPosition);vec3 v=trace(cameraPosition,d);if(v.x<0.)v=vec3(1.);c+=min(v,vec3(1.25));n+=1.;}c/=n;
    o=vec4(clamp(c,0.,1.),1.);}`;
  const data = new Float32Array(N * 4 * 4), tex = new THREE.DataTexture(data, N, 4, THREE.RGBAFormat, THREE.FloatType); tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
  const g = new THREE.BoxGeometry(1, 1, 1), size = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3), id = new THREE.InstancedBufferAttribute(new Float32Array(N), 1); g.setAttribute('aSize', size); g.setAttribute('aId', id);
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: { tB: { value: tex }, uSteps: { value: 26 }, uKey: { value: new THREE.Vector3(1, 0, 0) }, uSpp: { value: 4 }, uPx: { value: new THREE.Vector2() } } });
  const mesh = new THREE.InstancedMesh(g, mat, N); mesh.frustumCulled = false; const q = new THREE.Quaternion(), e = new THREE.Euler(), m = new THREE.Matrix4(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  return { mesh, mat, /* order: far to near; drawn near to far, so hidden pixels cost nothing */
    put(cur, order, cam) { let n = 0; for (let k = N - 1; k >= 0; k--) { const i = order[k], c = cur[i]; if (c.a < .02) { data[i * 4 + 3] = 0; continue; } e.set(c.rx, c.ry, c.rz, 'YXZ'); q.setFromEuler(e); p.set(c.x, c.y, c.z); m.compose(p, q, one); mesh.setMatrixAt(n, m); size.setXYZ(n, c.w, c.h, c.d); id.setX(n, i); n++; const w = N * 4; data.set([c.x, c.y, c.z, c.a], i * 4); data.set([q.x, q.y, q.z, q.w], w + i * 4); data.set([c.w / 2, c.h / 2, c.d / 2, c.red], 2 * w + i * 4); data.set([c.lit, c.bc, c.bw, c.bs], 3 * w + i * 4); }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = size.needsUpdate = id.needsUpdate = tex.needsUpdate = true; mat.uniforms.uKey.value.setFromMatrixColumn(cam.matrixWorld, 0); } };
};
