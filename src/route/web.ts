import express, { Router } from 'express';
import homeController from '../controllers/homeController';

const router: Router = express.Router();

const initWebRoutes = (app: express.Application): express.Application => {
  router.get('/', (req, res) => res.send('Nguyễn Thị Nỡ - 22110392'));
  router.get('/home', homeController.getHomePage);
  router.get('/about', homeController.getAboutPage);
  router.get('/crud', homeController.getCRUD);
  router.post('/post-crud', homeController.postCRUD);
  router.get('/get-crud', homeController.getFindAllCrud);
  router.get('/edit-crud', homeController.getEditCRUD);
  router.post('/put-crud', homeController.putCRUD);
  router.get('/delete-crud', homeController.deleteCRUD);

  return app.use('/', router);
};

export default initWebRoutes;