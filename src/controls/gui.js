import GUI from 'lil-gui'

const gui = new GUI()

const params = {
  power: 10,
  angle: 45,
  wind: 0,
  spin: 0,
  direction: 0,
  shoot: () => {},
  reset: () => {}
}

gui.add(params, 'power', 1, 100)

gui.add(params, 'angle', 0, 90)

gui.add(params, 'wind', -20, 20)

gui.add(params, 'spin', -50, 50)

gui.add(params, 'direction', 0, 360)

gui.add(params, 'shoot')

gui.add(params, 'reset')

export default params