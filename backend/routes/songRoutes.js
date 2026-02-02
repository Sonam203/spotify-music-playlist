import express from 'express'
import { isAuth } from '../middlewares/isAuth.js';
import uploadFile from '../middlewares/multer.js';
import { addSong, addThumbnail, createAlbum, deleteSong, getAllAlbums, getAllSongs, getAllSongsByAlbum, getSingleSong } from '../controllers/songControllers.js';

const router = express.Router();

router.post("/album/new", isAuth, uploadFile, createAlbum);
router.get("/album/all", isAuth,getAllAlbums);
router.get("/album/:id", isAuth,getAllSongsByAlbum);

router.post("/new",isAuth, uploadFile, addSong);
router.get("/all", isAuth, getAllSongs);
router.get("/single/:id", isAuth, getSingleSong);

router.post("/:id", isAuth, uploadFile,addThumbnail);
router.delete("/:id", isAuth, deleteSong);

export default router;

