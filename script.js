// var triangle = document.getElementById("triangle");
// var length = triangle.getTotalLength();
// triangle.style.strokeDasharray = length;
// triangle.style.strokeDashoffset = length;
// window.addEventListener("scroll", myFunction);

// function myFunction() {
//   var scrollpercent = (document.body.scrollTop + document.documentElement.scrollTop) / (document.documentElement.scrollHeight - document.documentElement.clientHeight);
//   var draw = length * scrollpercent;
//   triangle.style.strokeDashoffset = length - draw;
// }

import * as THREE from 'three'
import { HDRLoader, TextGeometry } from 'three/addons/Addons.js'
import { FontLoader } from 'three/addons/loaders/FontLoader.js'
import gsap from 'gsap'

const canvas = document.querySelector('canvas.webgl')

const scene = new THREE.Scene()

const textureLoader = new THREE.TextureLoader()
const fontLoader = new FontLoader()

const matcapTexture = textureLoader.load('./textures/matcaps/5.jpg')
matcapTexture.colorSpace = THREE.SRGBColorSpace

const donutMatcapTexture = textureLoader.load('./textures/matcaps/8.png')
donutMatcapTexture.colorSpace = THREE.SRGBColorSpace

const logoTexture = textureLoader.load('./textures/pfp.png')
logoTexture.colorSpace = THREE.SRGBColorSpace

const gradientTexture = textureLoader.load('./textures/gradients/5.jpg')

const cursor = {
    x: 0,
    y: 0
}

const sizes = {
    width: innerWidth,
    height: innerHeight
}


window.addEventListener('mousemove', (event) =>
  {
    cursor.x = event.clientX / sizes.width - 0.5
    cursor.y = event.clientY / sizes.height - 0.5
  })
  
  const material = new THREE.MeshPhongMaterial({
    map: logoTexture,
    shininess: 100,
    specular: new THREE.Color('#f9faa8'),
    side: THREE.DoubleSide
  })
  
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 1.0, 100, 100),
    material
  )
  
  scene.add(plane)
  
  const camera = new THREE.PerspectiveCamera(
      60,
      sizes.width / sizes.height,
      0.001
  )
  
  scene.add(camera)

const ambientLight = new THREE.AmbientLight(0xffffff, 5)
scene.add(ambientLight)


window.addEventListener('resize', () =>{
  sizes.width = innerWidth
  sizes.height = innerHeight

  camera.aspect =
      sizes.width / sizes.height

  camera.updateProjectionMatrix()

  renderer.setSize(
      sizes.width,
      sizes.height
  )

  renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
  )
})

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true
})

renderer.setSize(
  sizes.width,
  sizes.height
)

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
)

const clock = new THREE.Timer()

camera.position.z = 1.5

let parallaxSpeed = 1.0
const timer = setInterval(() => {
    if (parallaxSpeed < 1.0) {
        parallaxSpeed += 0.1;
    } else {
        parallaxSpeed = 1.0
        clearInterval(timer)
    }
    
}, 150);

const objectsDistance = 4
const particlesCount = 200
const positions = new Float32Array(particlesCount * 3)

for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10
    positions[i * 3 + 1] = objectsDistance * 0.5 - Math.random() * objectsDistance
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10
}

const particlesGeometry = new THREE.BufferGeometry()
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const particlesMaterial = new THREE.PointsMaterial({
    color: '#00aeff',
    sizeAttenuation: true,
    size: 0.03
})

const particles = new THREE.Points(particlesGeometry, particlesMaterial)
scene.add(particles)

const tick = (timestamp) =>
{
    clock.update(timestamp)

    const delta = clock.getDelta()
    const elapsed = clock.getElapsed()

    plane.rotation.y = 0.1 * elapsed
    // plane.rotation.x = -0.15 * elapsed


    const parallaxX = cursor.x * 0.5
    const parallaxY = cursor.y * 0.5

    camera.position.x += (parallaxX - camera.position.x) * 5 * delta * parallaxSpeed

    camera.position.y += (-parallaxY - camera.position.y) * 5 * delta * parallaxSpeed


    renderer.render(
        scene,
        camera
    )

    window.requestAnimationFrame(tick)
}

tick()

const delay = ms => new Promise(res => setTimeout(res, ms));
let a = false
window.addEventListener('mousedown', async () => {
  if (a) { return }
  a = true
  for (let i = 0; i < 15; i++) {
    plane.scale.x *= 1.1
    plane.scale.y *= 1.05
    await delay(3)
  }
  parallaxSpeed = 0.0
  await delay(1000)
  for (let i = 0; i < 780; i++) {
    plane.rotation.y += 0.1 * (Math.PI/180.0)
    if (i < 750) {
      plane.scale.x -= 0.1
      plane.scale.y -= 0.1
      plane.scale.z -= 0.1
    }
    else {
      plane.scale.x *= 0.8
      plane.scale.y *= 0.8
      plane.scale.z *= 0.8
      console.log(i)
    }
    await delay(2.5)
  }
  window.location.href="/links.html"
})
