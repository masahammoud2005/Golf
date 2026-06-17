import GUI from 'lil-gui'
import { setTerrain } from '../game/terrain/terrainSystem'

const gui = new GUI()

const params = {
  power: 10,
  angle: 45,
  wind: 0,
  spin: 0,
  direction: 0,
  windStrength: 0,
  windDirection: 'North',
  ballType: 'normal',
  terrain: 'grass',
  shoot: () => { },
  reset: () => { }
}

const windFolder = gui.addFolder('Wind Settings');

windFolder.add(params, 'windDirection',
  ['North', 'South', 'East', 'West']).name('Direction').onChange(() => {
  });
windFolder.add(params, 'windStrength', 0, 20, 0.5).name('Strength');

windFolder.open();

gui.add(params, 'power', 1, 100).listen()

gui.add(params, 'angle', 0, 90).listen()

gui.add(params, 'spin', 0, 8000)

gui.add(params, 'direction', 0, 360).listen()

gui.add(
  params,
  'ballType',
  [
    'normal',
    'light',
    'heavy',
    'bouncy'
  ]
)

gui.add(params, 'terrain', [
  'grass',
  'sand',
  'smooth'
]).onChange((value) => {
  setTerrain(value)
})

gui.add(params, 'shoot')

gui.add(params, 'reset')

export default params