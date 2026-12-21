import gameRepository from '../repositories/game.repository.js';

const gameController = {
  async createGame(req, res) {
    try {
      // recupere liste de game depuis le body de la requete
      const gamesData = Array.isArray(req.body) ? req.body : [req.body];
      const userId = req.params.user_id; // Assuming you have user authentication and the user ID is available in req.user

      const newGames = await Promise.all(gamesData.map(async (gameData) => {
        const { titre, plateforme, langue, complet, condition, description, genre} = gameData;
        return gameRepository.create({
          titre,
          plateforme,
          langue,
          complet,
          condition,
          description,
          genre,
          userId
        });
      }));

      res.status(201).json(newGames);
    } catch (error) {
      console.error('Error creating game:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async getGamesByUser(req, res) {
    try {
      const userId = req.params.user_id; // Assuming you have user authentication and the user ID is available in req.user

      const games = await gameRepository.findByIdUser(userId);

      if (!games) {
        return res.status(404).json({ message: 'No games found for this user' });
      }

      res.status(200).json(games);
    } catch (error) {
      console.error('Error fetching games:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async updateGame(req, res) {
    try {
      const gameId = req.params.id;
      const gamesData = Array.isArray(req.body) ? req.body : [req.body];

      const updatedGames = await Promise.all(gamesData.map(async (gameData) => {
        const { titre, plateforme, langue, complet, condition, description, genre } = gameData;
        return gameRepository.update(gameId, {
          titre,
          plateforme,
          langue,
          complet,
          condition,
          description,
          genre
        });
      }));

      if (!updatedGames.length) {
        return res.status(404).json({ message: 'Game not found' });
      }

      res.status(200).json(updatedGames);
    } catch (error) {
      console.error('Error updating game:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  async deleteGame(req, res) {
    try {
      const gameId = req.params.id;
      const userId = req.params.user_id; // Assuming you have user authentication and the user ID is available in req.user

      const deletedGame = await gameRepository.delete(gameId, userId);

      if (!deletedGame) {
        return res.status(404).json({ message: 'Game not found or not authorized to delete' });
      }

      res.status(200).json({ message: 'Game deleted successfully' });
    } catch (error) {
      console.error('Error deleting game:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

};

export default gameController;