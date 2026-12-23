// Acabado de imagen: sombras de contacto, brillo, desenfoque de fondo y color. Nivel 2 completo, 1 ligero, 0 directo.
const makeFX=R=>{
const T=THREE,qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mk=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;\n'+f,depthTest:false,depthWrite:false});
const U=o=>Object.fromEntries(Object.entries(o).map(([k,x])=>[k,{value:x}]));
const down=mk(U({t:null,px:new T.Vector2(),th:0}),`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=min(texture2D(t,v+o*px).rgb,vec3(4.));}c*=.25;if(th>0.)c*=smoothstep(th,th+.5,max(c.r,max(c.g,c.b)));gl_FragColor=vec4(c,1.);}`);
const blur=mk(U({t:null,d:new T.Vector2()}),`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
const ZF='uniform sampler2D dp;uniform float nr,fr;float Z(vec2 u){float d=texture2D(dp,u).x;return nr*fr/((fr-nr)*d-fr);}\n';
const ao=mk(U({dp:null,nr:1,fr:100,tn:new T.Vector2(),rad:.8}),ZF+`uniform vec2 tn;uniform float rad;vec3 P(vec2 u){float z=Z(u);return vec3((u*2.-1.)*tn*-z,z);}
void main(){vec3 p=P(v);if(-p.z>fr*.6){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));vec2 g=mod(floor(gl_FragCoord.xy),4.);float a0=(g.x+g.y*4.)/16.*6.2832,o=0.;
for(int i=0;i<12;i++){float k=float(i)+.5,a=a0+k*2.39996;vec2 u=v+vec2(cos(a),sin(a))*sqrt(k/12.)*rad/(-p.z*2.*tn);vec3 w=P(u)-p;float l=length(w);o+=max(0.,dot(w,n)-.02-.0025*-p.z)/(l*l+.06)*smoothstep(rad*1.6,0.,l);}
gl_FragColor=vec4(clamp(1.-o*rad*.2,0.,1.));}`);
const box=mk(U({t:null,px:new T.Vector2()}),`uniform sampler2D t;uniform vec2 px;void main(){float s=0.;for(int x=0;x<4;x++)for(int y=0;y<4;y++)s+=texture2D(t,v+(vec2(float(x),float(y))-1.5)*px).r;gl_FragColor=vec4(s/16.);}`);
const out=mk(U({t:null,bl:null,sf:null,oc:null,dp:null,nr:1,fr:100,fo:10,dof:0,aoK:0,blK:0,warm:0}),ZF+`uniform sampler2D t,bl,sf,oc;uniform float fo,dof,aoK,blK,warm;
void main(){vec3 c=texture2D(t,v).rgb;if(aoK>0.){float a=mix(1.,texture2D(oc,v).r,aoK);c*=mix(vec3(.36,.33,.55),vec3(1.),a);}
if(dof>0.){float z=-Z(v),k=smoothstep(.22,1.1,abs(z-fo)/fo)*dof;c=mix(c,texture2D(sf,v).rgb,k);}
if(blK>0.)c+=texture2D(bl,v).rgb*blK;
c=mix(c,vec3(.78)+.22*tanh((c-.78)/.3),step(.78,c));
float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.09);c*=mix(vec3(.97,.985,1.04),vec3(1.035,1.,.965),clamp(l*1.4+warm,0.,1.));
vec2 q=v-.5;c*=1.-dot(q,q)*.3;c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`);
let rt,q1,q2,b1,b2,a1,a2,w=0,h=0;const tgt=(x,y,o={})=>new T.WebGLRenderTarget(Math.max(2,x|0),Math.max(2,y|0),{type:T.HalfFloatType,depthBuffer:false,...o});
const free=()=>[rt,q1,q2,b1,b2,a1,a2].forEach(x=>x?.dispose());
const size=(x,y)=>{if(x===w&&y===h)return;free();w=x;h=y;rt=tgt(x,y,{samples:4,depthBuffer:true});rt.depthTexture=new T.DepthTexture(x,y,T.UnsignedIntType);q1=tgt(x/4,y/4);q2=tgt(x/4,y/4);b1=tgt(x/4,y/4);b2=tgt(x/4,y/4);const u8={type:T.UnsignedByteType};a1=tgt(x/2,y/2,u8);a2=tgt(x/2,y/2,u8)};
const run=(m,to)=>{qm.material=m;R.setRenderTarget(to);R.render(qs,qc)};
const gauss=(a,b,s)=>{blur.uniforms.t.value=a.texture;blur.uniforms.d.value.set(s/a.width,0);run(blur,b);blur.uniforms.t.value=b.texture;blur.uniforms.d.value.set(0,s/a.height);run(blur,a)};
return (sc,cam,lvl,o)=>{if(!lvl){R.setRenderTarget(null);R.render(sc,cam);return}
 const s=R.getDrawingBufferSize(new T.Vector2());size(s.x,s.y);R.setRenderTarget(rt);R.render(sc,cam);
 const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const full=lvl>1,th=Math.tan(cam.fov*Math.PI/360);
 [ao,out].forEach(m=>{m.uniforms.dp.value=rt.depthTexture;m.uniforms.nr.value=cam.near;m.uniforms.fr.value=cam.far});
 down.uniforms.t.value=rt.texture;down.uniforms.px.value.set(1/w,1/h);down.uniforms.th.value=.92;run(down,b1);gauss(b1,b2,1);gauss(b1,b2,2.2);
 if(full){down.uniforms.th.value=0;run(down,q1);gauss(q1,q2,1);ao.uniforms.tn.value.set(th*cam.aspect,th);ao.uniforms.rad.value=o.rad;run(ao,a1);box.uniforms.t.value=a1.texture;box.uniforms.px.value.set(1/a1.width,1/a1.height);run(box,a2)}
 const u=out.uniforms;u.t.value=rt.texture;u.bl.value=b1.texture;u.sf.value=q1.texture;u.oc.value=a2.texture;u.fo.value=o.fo;u.dof.value=full?o.dof:0;u.aoK.value=full?.85:0;u.blK.value=.32;u.warm.value=o.warm||0;run(out,null);R.shadowMap.autoUpdate=sh};
};
