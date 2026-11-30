import * as THREE from 'three'

// Rectangles use the front artwork's 540 × 720 coordinate space.
const contents = [
  ['laptop', 307.27, 135.70, 454.92, 248.91, 0.30, -90, -120],
  ['phone', 322.73, 272.81, 371.25, 359.30, 0.53, 90, -100],
  ['swatches', 383.91, 273.52, 478.12, 361.41, 0.76, 100, -80],
  ['notebook', 323.44, 376.88, 416.95, 475.31, 1.12, 75, 100],
  ['pencil', 428.91, 378.28, 442.97, 473.91, 1.33, 80, 80],
  ['rodolfo', 333.98, 497.81, 444.38, 643.36, 1.57, 70, 115],
  ['carmen', 85.08, 108.98, 292.50, 653.20, 2.32, -125, -110],
]

function rounded(x, y, w, h, r) {
  const p = new THREE.Path()
  p.moveTo(x+r,y)
  p.lineTo(x+w-r,y); p.quadraticCurveTo(x+w,y,x+w,y+r)
  p.lineTo(x+w,y+h-r); p.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
  p.lineTo(x+r,y+h); p.quadraticCurveTo(x,y+h,x,y+h-r)
  p.lineTo(x,y+r); p.quadraticCurveTo(x,y,x+r,y)
  return p
}

function outline() {
  const p = new THREE.Path()
  p.moveTo(113,70); p.lineTo(163,70); p.quadraticCurveTo(185,70,190,48)
  p.quadraticCurveTo(194,24,216,24); p.lineTo(328,24); p.quadraticCurveTo(351,24,356,49)
  p.quadraticCurveTo(361,70,382,70); p.lineTo(428,70)
  p.quadraticCurveTo(501,70,501,146); p.lineTo(501,613)
  p.quadraticCurveTo(501,689,426,689); p.lineTo(115,689)
  p.quadraticCurveTo(39,689,39,613); p.lineTo(39,146); p.quadraticCurveTo(39,70,113,70)
  return p
}

// A thermoformed lip rises from a flange to a steep wall and blends
// into a flat shoulder. Sample its outline by length to keep corners smooth.
const moldedProfile = [
  [-0.30, 0], [-0.18, 0.035], [-0.08, 0.12], [0.03, 0.36],
  [0.20, 0.71], [0.39, 0.91], [0.62, 0.982], [0.83, 0.998], [1, 1],
]

function rim(path, width, depth) {
  const count = Math.max(96, Math.ceil(path.getLength() / 2.5))
  const points = path.getSpacedPoints(count).slice(0, -1)
  const vertices = [], indices = [], lip = []
  const columns = moldedProfile.length
  points.forEach((point, i) => {
    const tangent = points[(i+1)%count].clone().sub(points[(i+count-1)%count]).normalize()
    for (let j=0; j<columns; j++) {
      const [inset, height] = moldedProfile[j]
      lip.push(inset)
      vertices.push(point.x-270-tangent.y*inset*width, 360-point.y-tangent.x*inset*width, height*depth)
      if (j+1 === columns) continue
      const a = i*columns+j, b = ((i+1)%count)*columns+j
      indices.push(a, a+1, b, a+1, b+1, b)
    }
  })
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('lip',new THREE.Float32BufferAttribute(lip,1))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

const ease = t => {
  const p = Math.min(1, Math.max(0,t))
  return p*p*(3-2*p)
}

export async function createBlisterRenderer(canvas, signal) {
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:'low-power'})
  renderer.setClearColor(0x000000,0)
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-270,270,360,-360,1,1000)
  camera.position.z = 500
  const cover = new THREE.Group()
  scene.add(cover)
  const textures = []
  const items = []
  const plastics = []
  const surfaces = []
  function plastic(parent,path,w,h,z,strength) {
    const material = new THREE.ShaderMaterial({
      transparent:true, depthWrite:false, side:THREE.DoubleSide,
      uniforms:{strength:{value:strength},sweep:{value:-800},visibility:{value:1}},
      vertexShader:`attribute float lip; varying float section; varying vec3 n; varying vec2 pos;
        void main(){section=lip;n=normalMatrix*normal;pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying float section; varying vec3 n; varying vec2 pos;
        uniform float strength,sweep,visibility;
        void main(){
          vec3 N=normalize(n); if(N.z<0.)N=-N;
          vec3 R=reflect(vec3(0.,0.,-1.),N);
          float left=exp(-pow(abs(R.x+.72+.00065*pos.y)/.105,2.))
                    *smoothstep(-.75,.3,R.y+.0018*pos.y);
          float right=exp(-pow(abs(R.x-.86)/.075,2.))
                     *smoothstep(-.72,.48,-R.y+.0012*pos.y);
          float top=exp(-pow(abs(R.y-.83)/.15,2.))*smoothstep(-.9,.55,-R.x);
          float flag=smoothstep(.05,.92,.55*R.x-.9*R.y+.001*pos.x);
          float fresnel=pow(1.-abs(N.z),2.1);
          float sweepLight=exp(-pow(abs(pos.x+.38*pos.y-sweep)/30.,2.));
          float glint=clamp(left+.65*right+.8*top+sweepLight*.6,0.,1.);
          float seam=exp(-pow(abs(section+.10)/.115,2.));
          float wall=exp(-pow(abs(section-.18)/.27,2.));
          float dark=seam*(.36+.46*flag)+wall*(.14+.32*flag)+(.11+.38*flag)*fresnel;
          float panel=exp(-pow(abs(pos.x+.58*pos.y+108.)/72.,2.));
          float fill=exp(-pow(abs(pos.x-.28*pos.y-152.)/43.,2.));
          dark*=.85-.62*panel-.35*fill;
          float light=(glint+.42*panel+.21*fill)*(.55+.50*fresnel);
          float alpha=dark+light;
          vec3 tint=(vec3(.19,.20,.23)*dark+vec3(1.)*light)/max(alpha,.0001);
          gl_FragColor=vec4(tint,visibility*strength*clamp(alpha,0.,1.));}`,
    })
    const mesh = new THREE.Mesh(rim(path,w,h),material)
    mesh.position.z=z; mesh.renderOrder=parent===cover?4:0
    parent.add(mesh); plastics.push(material)
    if(parent===cover) surfaces.push(material)
  }
  const outer=outline()
  plastic(scene,outer,3.2,2.4,0,.95)
  plastic(scene,rounded(53,84,435,590,61),12,10,1,.82)
  plastic(scene,rounded(225,43,94,21,10),2,2,1,.84)
  const figurePocket = new THREE.Path()
  figurePocket.moveTo(190,99)
  figurePocket.bezierCurveTo(227,94,250,113,254,145)
  figurePocket.bezierCurveTo(260,162,286,167,278,197)
  figurePocket.bezierCurveTo(289,218,269,238,278,258)
  figurePocket.bezierCurveTo(300,283,311,329,294,354)
  figurePocket.bezierCurveTo(285,374,280,381,279,406)
  figurePocket.lineTo(275,536)
  figurePocket.bezierCurveTo(275,569,289,608,284,642)
  figurePocket.quadraticCurveTo(284,662,263,663)
  figurePocket.lineTo(100,663)
  figurePocket.quadraticCurveTo(77,663,77,640)
  figurePocket.bezierCurveTo(75,590,72,559,99,492)
  figurePocket.bezierCurveTo(115,453,131,398,137,371)
  figurePocket.bezierCurveTo(142,356,94,359,97,307)
  figurePocket.bezierCurveTo(96,279,114,270,107,255)
  figurePocket.bezierCurveTo(89,238,100,227,106,217)
  figurePocket.bezierCurveTo(110,205,99,178,119,161)
  figurePocket.bezierCurveTo(135,144,138,103,190,99)
  plastic(scene,figurePocket,8.5,11,2,.92)
  for(const [x,y,w,h,r] of [[301,116,164,147,24],[313,263,66,104,14],[379,262,105,108,27],[313,368,109,114,17],[422,370,30,112,12],[323,490,136,160,36]]) {
    plastic(scene,rounded(x,y,w,h,r),Math.min(7,w*.13),7.5,2,.95)
  }
  plastic(cover,outer,7,4.5,22,.88)
  plastic(cover,rounded(46,77,447,605,68),3,3.8,21,.83)

  // The thin front sheet carries only a broad studio reflection. Its alpha
  // remains low enough for the live typography behind the canvas to read.
  const face = new THREE.Shape(outer.getPoints(24).map(p => new THREE.Vector2(p.x-270,360-p.y)))
  const slot = rounded(225,43,94,21,10)
  const slotPoints = slot.getPoints(16).map(p => new THREE.Vector2(p.x-270,360-p.y))
  face.holes.push(new THREE.Path(slotPoints.reverse()))
  const sheetMaterial = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, side:THREE.DoubleSide,
    uniforms:{sweep:{value:-625},visibility:{value:0}},
    vertexShader:`varying vec2 pos; void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 pos;uniform float sweep,visibility;
      void main(){float t=pos.x+.38*pos.y;
      float band=exp(-pow(abs(t-sweep)/29.,2.));
      float edge=exp(-pow(abs(t+202.)/12.,2.))*smoothstep(-30.,260.,pos.y);
      float shoulder=exp(-pow(abs(pos.y-242.+.14*pos.x)/9.,2.))*(1.-smoothstep(-190.,90.,pos.x));
      gl_FragColor=vec4(1.,1.,1.,visibility*(.006+.105*band+.095*edge+.065*shoulder));}`,
  })
  const sheet = new THREE.Mesh(new THREE.ShapeGeometry(face),sheetMaterial)
  sheet.position.z=20; sheet.renderOrder=3
  cover.add(sheet); plastics.push(sheetMaterial); surfaces.push(sheetMaterial)

  let disposedAfterFailure = false
  const loader = new THREE.TextureLoader()
  function dispose() {
    scene.traverse(obj=>{if(obj.isMesh){obj.geometry.dispose();obj.material.dispose()}})
    textures.forEach(texture=>texture.dispose())
    renderer.dispose()
  }
  try {
    await Promise.all(contents.map(async ([name,x,y,X,Y,start,dx,dy])=>{
      const texture=await loader.loadAsync('/images/collectible/'+name+'.webp')
      if(signal.aborted || disposedAfterFailure){texture.dispose();return}
      textures.push(texture); texture.colorSpace=THREE.SRGBColorSpace
      const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false})
      const mesh=new THREE.Mesh(new THREE.PlaneGeometry(X-x,Y-y),material)
      mesh.renderOrder=2;scene.add(mesh)
      items.push({mesh,x:(x+X)/2-270,y:360-(y+Y)/2,start,dx,dy})
    }))
    if(signal.aborted){dispose();return null}
  } catch(error) {disposedAfterFailure=true;dispose();throw error}
  function draw(time) {
    for(const item of items) {
      const p=ease((time-item.start)/(item.start>2?1.38:.83))
      const k=1-p
      item.mesh.position.set(item.x+item.dx*k,item.y-item.dy*k,10+20*k)
      item.mesh.rotation.z=.045*k*Math.sign(item.dx)
      item.mesh.material.opacity=ease(p/.45)
    }
    const c=ease((time-3.66)/.78)
    cover.position.set(10*(1-c),32*(1-c),30*(1-c))
    cover.scale.setScalar(1+.065*(1-c))
    surfaces.forEach(m=>{m.uniforms.visibility.value=c})
    plastics.forEach(m=>{m.uniforms.sweep.value=-625+1110*ease((time-4.23)/.66)})
    renderer.render(scene,camera)
  }
  function resize() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5))
    renderer.setSize(Math.max(1,canvas.clientWidth),Math.max(1,canvas.clientHeight),false)
  }
  return {resize,draw,dispose}
}
