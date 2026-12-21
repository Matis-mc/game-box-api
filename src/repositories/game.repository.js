import Game from '../models/game.model.js';

const gameRepository = {
  findByIdUser(userId) {
    return Game.find({ userId: userId });
  },

  create(data) {
    return Game.create(data);
  },

  update(gameId, data) {
    return Game.findByIdAndUpdate(gameId, data, { new: true });
  }
};

export default gameRepository;