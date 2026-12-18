import { registerUser } from './auth/registerUser.js';
import { loginUser } from './auth/loginUse.js';
import { logoutUser } from './auth/logoutUser.js';
import { refreshUserSession, requestResetEmail, resetPassword } from './auth/refreshUserSession.js';

import { getArticles } from './articles/getAllArticles.js';
import { createArticle } from './articles/createArticle.js';
import { getArticleById } from './articles/getArticleById.js';
import { getPopularArticles } from './articles/getPopularArticles.js';
import { getReccomendedArticles } from './articles/getReccomendedArticles.js';

import { getAllUsers } from './users/getAllUsers.js';
import { getCurrentUser } from './users/getCurrentUser.js';
import { getCurrentUserArticles } from './users/getCurrentUserArticles.js';
import { getSavedArticles } from './users/getSavedArticles.js';
import { getUserById } from './users/getUserById.js';
import { removeArticle } from './users/removeArticle.js';
import { saveArticle } from './users/saveArticle.js';


export const auth = {
  registerUser,
  loginUser,
  logoutUser,
  refreshUserSession,
  requestResetEmail,
  resetPassword
};

export const articles = {
  getArticles,
  createArticle,
  getArticleById,
  getPopularArticles,
  getReccomendedArticles,
};

export const users = {
  getAllUsers,
  getCurrentUser,
  getCurrentUserArticles,
  getSavedArticles,
  getUserById,
  removeArticle,
  saveArticle,
};
