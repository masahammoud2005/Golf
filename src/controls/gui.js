import GUI from 'lil-gui'

const gui = new GUI()

const params = {
  power: 10,
  angle: 45,
  wind: 0,
  spin: 0,
  direction: 0,
  ballMass: 1,
  shoot: () => { },
  reset: () => { }
}

gui.add(params, 'power', 1, 100).listen()

gui.add(params, 'angle', 0, 90).listen()

gui.add(params, 'wind', -20, 20)

gui.add(params, 'spin', 0, 8000)

gui.add(params, 'direction', 0, 360).listen()

gui.add(params, 'ballMass', 0.2, 5).step(0.1)

gui.add(params, 'shoot')

gui.add(params, 'reset')

export default params