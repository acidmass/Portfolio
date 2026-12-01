import * as THREE from 'three'

// Pixel positions in the supplied front elevation, after trimming the diagram.
const pieces = [
  ['carmen',121,155,30], ['laptop',437,193,24], ['phone',459,388,9],
  ['swatches',546,389,13], ['notebook',460,536,17], ['pencil',610,538,8],
  ['rodolfo',475,708,18],
]

function raisedSurface(surfaceWidth, surfaceHeight, depthImage, height) {
  const {width,height:rows} = depthImage
  const canvas = document.createElement('canvas')
  canvas.width=width; canvas.height=rows
  const ctx=canvas.getContext('2d')
  ctx.drawImage(depthImage,0,0)
  const pixels=ctx.getImageData(0,0,width,rows).data
  const geometry=new THREE.PlaneGeometry(surfaceWidth,surfaceHeight,width-1,rows-1)
  const positions=geometry.attributes.position
  for(let i=0;i<positions.count;i++) positions.setZ(i,height*pixels[4*i]/255)
  geometry.computeBoundingSphere()
  return geometry
}

// The side view shows a thin rear flange and a much deeper rounded front.
// Build a continuous sidewall between those two planes.
function sidewall() {
  const path=new THREE.Path()
  path.moveTo(156,92);path.lineTo(609,92)
  path.quadraticCurveTo(718,92,718,205);path.lineTo(718,878)
  path.quadraticCurveTo(718,987,618,987);path.lineTo(155,987)
  path.quadraticCurveTo(46,987,46,878);path.lineTo(46,206)
  path.quadraticCurveTo(46,92,156,92)
  const points=path.getSpacedPoints(480).slice(0,-1)
  const sections=[[0,-44],[1,-41],[2,-37],[7,9],[10,20],[15,26]]
  const pos=[],idx=[]
  for(const [i,p] of points.entries()){
    const tangent=points[(i+1)%points.length].clone().sub(points[(i+points.length-1)%points.length]).normalize()
    for(const [j,[inset,z]] of sections.entries()){
      pos.push(p.x-384-tangent.y*inset,512-p.y-tangent.x*inset,z)
      if(j+1<sections.length){
        const a=i*sections.length+j,b=((i+1)%points.length)*sections.length+j
        idx.push(a,b,a+1,a+1,b,b+1)
      }
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
  const mat=new THREE.ShaderMaterial({
    transparent:true,side:THREE.DoubleSide,depthWrite:false,
    vertexShader:`varying vec3 n;varying vec3 p;
    void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 n;varying vec3 p;
    void main(){vec3 N=normalize(n);vec3 R=reflect(vec3(0.,0.,-1.),N);
      float strip=exp(-pow(abs(R.x+.75+.00045*p.y)/.13,2.));
      float seam=exp(-pow(abs(p.z+40.)/1.8,2.));
      float roll=exp(-pow(abs(p.z-18.)/5.,2.));
      float hairline=exp(-pow(abs(R.x-.64+.00036*p.y)/.07,2.));
      strip=clamp(strip+.67*hairline,0.,1.);
      float a=.015+.12*seam+.075*roll+.32*strip;
      gl_FragColor=vec4(mix(vec3(.32,.33,.40),vec3(1.),strip),a);}`,
  })
  return new THREE.Mesh(geo,mat)
}

// Two studio strip lights reflect across the front and bend at each cavity.
function clearCoat() {
  return new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 point;
      varying vec3 surfaceNormal;
      void main(){
        point=position.xy;
        surfaceNormal=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 point;
      varying vec3 surfaceNormal;
      float strip(float coordinate,float width){
        float q=coordinate/width;
        return exp(-q*q);
      }
      void main(){
        // Keep the clear coat inside the pressed body, below the hanger.
        vec2 q=abs(point-vec2(-2.,-29.))-vec2(232.,335.);
        float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-96.;
        float mask=1.-smoothstep(-3.,0.,edge);
        vec3 n=normalize(surfaceNormal);
        vec3 reflected=reflect(vec3(0.,0.,-1.),n);
        float u=point.x+.26*point.y+235.*reflected.x+65.*reflected.y;
        float key=u+177.;
        float fill=u-249.;
        float falloff=exp(-pow(abs(point.y-40.)/440.,2.));
        float light=falloff*(.19*strip(key,16.)+.075*strip(key+19.,6.)
                           +.055*strip(key,46.)+.13*strip(fill,12.));
        float dark=falloff*(.052*strip(key-16.,12.)+.035*strip(fill+9.,8.));
        float alpha=light+dark;
        gl_FragColor=vec4((vec3(1.)*light+vec3(.26,.29,.36)*dark)/max(alpha,.0001),mask*alpha);
      }`,
  })
}

export async function createBlisterRenderer(canvas,signal){
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.setClearColor(0,0)
  renderer.outputColorSpace=THREE.SRGBColorSpace
  const scene=new THREE.Scene(), root=new THREE.Group()
  scene.add(root);root.add(sidewall())
  const camera=new THREE.OrthographicCamera(-384,384,512,-512,1,2200)
  camera.position.z=1300
  const textures=[]
  let disposed=false
  function dispose(){
    disposed=true
    root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
    textures.forEach(t=>t.dispose());renderer.dispose()
  }
  async function add(name,x,y,height,shell=false){
    const filename=shell?'reference-shell':name+'-3x'
    const base='/images/collectible/'
    const loader=new THREE.TextureLoader()
    const texture=await loader.loadAsync(base+filename+'.webp')
    if(disposed||signal.aborted){texture.dispose();return}
    textures.push(texture)
    const depth=await new THREE.ImageLoader().loadAsync(base+(shell?'shell':name)+'-depth.png')
    if(disposed||signal.aborted)return
    texture.colorSpace=THREE.SRGBColorSpace
    texture.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy())
    texture.minFilter=THREE.LinearMipmapLinearFilter
    texture.magFilter=THREE.LinearFilter
    // Artwork resolution is independent from the package dimensions.
    const pixelsPerUnit=shell?1:3
    const width=texture.image.width/pixelsPerUnit
    const rows=texture.image.height/pixelsPerUnit
    const geometry=raisedSurface(width,rows,depth,height)
    const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}))
    mesh.position.set(x+width/2-384,512-y-rows/2,shell?20:-5)
    mesh.renderOrder=shell?3:2
    root.add(mesh)
    if(shell){
      const coatGeometry=geometry.clone()
      coatGeometry.computeVertexNormals()
      const coat=new THREE.Mesh(coatGeometry,clearCoat())
      coat.position.copy(mesh.position)
      coat.renderOrder=4
      root.add(coat)
    }
  }
  try{
    await Promise.all([add('shell',0,0,15,true),...pieces.map(([n,x,y,h])=>add(n,x,y,h))])
    if(signal.aborted){dispose();return null}
  }catch(error){dispose();throw error}
  function draw(yaw=0,pitch=0){
    root.rotation.set(pitch,yaw,-yaw*.025,'YXZ')
    renderer.render(scene,camera)
  }
  function resize(){
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,3))
    renderer.setSize(Math.max(1,canvas.clientWidth),Math.max(1,canvas.clientHeight),false)
  }
  return {draw,resize,dispose}
}
