/*
 * Globo de cristal em WebGL: colagem de recortes curvos, de tamanhos diferentes,
 * projetados de frente sobre a esfera (sem a distorção de uma grade).
 */
const G = '/images/globo/esfera/'
const C = '/images/globo/capas/'

// [foto, longitude, latitude, largura, altura, inclinação, curva, afunilamento, foco vertical]
// Fotos de 2024, 2025 e 2026 ficam em regiões separadas da esfera.
type Cell = [string, number, number, number, number, number, number, number, number]
const CELLS: Cell[] = [
  [G + '2025_4.jpeg', 58, 8, 0.34, 0.62, 9, 0.22, 0.2, 0.4],
  [G + '2026_2.jpeg', 4, 46, 0.9, 0.4, -10, 0.35, -0.15, 0.4],
  [G + '2024_3.jpeg', -22, -45, 0.55, 0.34, 8, -0.4, 0.2, 0.45],
  [G + '2025_1.jpeg', 42, -37, 0.42, 0.4, -16, -0.25, -0.2, 0.45],
  [G + '2025_3.jpeg', 181, 2, 0.3, 0.56, -12, -0.2, -0.2, 0.42],
  [G + '2024_1.jpeg', 122, 48, 0.88, 0.38, 7, 0.3, 0.15, 0.5],
  [C + 'capa_2026.jpeg', 100, -43, 0.5, 0.36, -9, -0.35, -0.15, 0.36],
  [G + '2024_2.jpeg', 163, -40, 0.44, 0.42, 14, -0.2, 0.2, 0.46],
  [G + '2026_3.jpeg', 297, 10, 0.32, 0.6, 11, 0.25, 0.15, 0.55],
  [C + 'capa_2024.jpeg', 240, 47, 0.9, 0.39, -8, 0.4, -0.2, 0.38],
  [C + 'capa_2025.jpeg', 219, -46, 0.56, 0.35, 10, -0.35, 0.15, 0.42],
  [G + '2026_4.jpeg', 282, -36, 0.4, 0.42, -13, -0.3, -0.2, 0.55],
  [G + '2025_2.jpeg', 70, 76, 0.7, 0.5, 0, 0.2, 0, 0.5],
  [G + '2024_1.jpeg', -3, 1, 0.6, 0.52, -6, 0.16, 0.14, 0.42],
  [G + '2025_2.jpeg', 118, 0, 0.62, 0.5, 5, -0.14, -0.14, 0.42],
  [G + '2026_1.jpeg', 240, -1, 0.61, 0.53, -4, 0.15, -0.12, 0.54],
]

export const GLOBE_YEAR_VIEWS: Record<string, number> = {
  '2024': (240 * Math.PI) / 180,
  '2025': (160 * Math.PI) / 180,
  '2026': (40 * Math.PI) / 180,
}

const TILE = 512

const VERTEX = `attribute vec2 p; varying vec2 v; void main(){ v=p; gl_Position=vec4(p,0.,1.); }`

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D atlas;
uniform vec4 center[16];
uniform vec4 shape[16];
uniform float rot, px;

void main(){
  float r = length(v);
  if (r > 1.) discard;
  float r2 = r*r;
  vec2 q = v * (0.93 + 0.07*r2*r2);
  vec3 n = vec3(q, sqrt(max(0., 1.-dot(q,q))));
  float cp = cos(.05), sp = sin(.05);
  n = vec3(n.x, n.y*cp + n.z*sp, n.z*cp - n.y*sp);
  float s = sin(rot), c = cos(rot);
  vec3 m = vec3(c*n.x - s*n.z, n.y, s*n.x + c*n.z);

  // todo ponto do globo recebe foto: nas divisas elas se fundem suavemente
  vec3 sum = vec3(0.);
  float total = 0.;

  for (int i = 0; i < 16; i++) {
    vec3 axis = center[i].xyz;
    float f = dot(m, axis);
    if (f < .35) continue;
    vec3 right = normalize(cross(vec3(0.,1.,0.), axis));
    vec2 t = vec2(dot(m,right), dot(m,cross(axis,right))) / f;
    float a = cos(center[i].w), b = sin(center[i].w);
    t = mat2(a, b, -b, a) * t;
    vec4 h = shape[i];
    vec2 k = vec2(t.x * (1. + h.w*t.y), t.y + h.z*(t.x*t.x - h.x*h.x*.4));
    vec2 e = abs(k) - h.xy + .1;
    float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - .1;
    vec2 uv = vec2(.5) + vec2(t.x, -t.y) * .43 / max(h.x, h.y);
    uv = clamp(1. - abs(1. - mod(uv, 2.)), .004, .996); // espelha além da borda
    float id = float(i);
    vec3 photo = texture2D(atlas, (vec2(mod(id, 4.), floor(id/4.)) + uv) / 4.).rgb;
    float weight = exp(38. * ((i > 12 ? .07 : 0.) - d));
    sum += photo * weight;
    total += weight;
  }
  vec3 col = sum / max(total, 1e-8);
  float lum = dot(col, vec3(.3,.59,.11));
  col = mix(col, lum * vec3(1.14,.95,.82), .22);      // tom único
  col = mix(col, col * vec3(1.08,.98,.92) + .02, .6);

  // cristal: borda perolada, reflexos e brilho
  float edge = pow(r, 6.);
  vec3 pearl = vec3(1.,.86,.82) + .08*cos(vec3(0.,2.,4.) + atan(v.y,v.x)*2. + r*9.);
  col = mix(col, pearl, edge*.42);
  col += vec3(1.,.82,.66) * smoothstep(.955, .99, r) * .45;
  col += vec3(1.,.95,.9) * smoothstep(.035, 0., abs(r-.915)) * smoothstep(-.2, .9, dot(v/r, vec2(-.6,.8))) * .55;
  col += vec3(1.,.8,.7) * smoothstep(.05, 0., abs(r-.89)) * smoothstep(.3, 1., dot(v/r, vec2(.5,-.86))) * .5;
  col += vec3(1.) * pow(max(0., 1. - length((v - vec2(-.42,.55)) * vec2(1.7,2.6))), 2.) * .16;
  float alpha = 1. - smoothstep(1. - px*1.5, 1., r);
  gl_FragColor = vec4(min(col, 1.) * alpha, alpha);
}`

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

async function buildAtlas() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = TILE * 4
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#e8bba8'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  const images = await Promise.all(CELLS.map((cell) => loadImage(cell[0])))
  images.forEach((img, i) => {
    if (!img) return
    const x = (i % 4) * TILE
    const y = Math.floor(i / 4) * TILE
    const side = Math.min(img.width, img.height)
    const sy = Math.max(0, Math.min(img.height - side, img.height * CELLS[i][8] - side / 2))
    // mesmo tom quente em todas as fotos, para o conjunto ficar harmônico
    ctx.filter = 'sepia(0.2) saturate(0.95) contrast(0.94) brightness(1.07)'
    ctx.drawImage(img, (img.width - side) / 2, sy, side, side, x, y, TILE, TILE)
    ctx.filter = 'none'
    ctx.fillStyle = 'rgba(255, 190, 160, 0.09)'
    ctx.fillRect(x, y, TILE, TILE)
  })
  return canvas
}

export function createGlobe(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true })
  if (!gl) return null
  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Globo:', gl.getProgramInfoLog(program))
    return null
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const rad = Math.PI / 180
  gl.uniform4fv(gl.getUniformLocation(program, 'center[0]'), CELLS.flatMap(([, lon, lat, , , roll]) => [
    Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad), roll * rad,
  ]))
  gl.uniform4fv(gl.getUniformLocation(program, 'shape[0]'), CELLS.flatMap((cell) => [cell[3], cell[4], cell[6], cell[7]]))
  const rotLocation = gl.getUniformLocation(program, 'rot')
  const pxLocation = gl.getUniformLocation(program, 'px')

  let ready = false
  let rotation = 0
  const draw = (next = rotation) => {
    rotation = next
    if (!ready) return
    const size = Math.min(1200, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)))
    if (!size) return
    if (canvas.width !== size) canvas.width = canvas.height = size
    gl.viewport(0, 0, size, size)
    gl.uniform1f(rotLocation, rotation)
    gl.uniform1f(pxLocation, 2 / size)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  buildAtlas().then((atlas) => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    ready = true
    draw()
  })

  return { draw }
}
