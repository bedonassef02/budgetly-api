const { Account } = require('../models/account.model');
const { NotFoundError } = require('../utils/errors');

async function createAccount(userId, accountData) {
  const account = await Account.create({ ...accountData, userId });
  return account;
}

async function getAccounts(userId) {
  const accounts = await Account.findAll({ where: { userId } });
  return accounts;
}

async function getAccountById(userId, accountId) {
  const account = await Account.findOne({ where: { accountId, userId } });
  if (!account) {
    throw new NotFoundError('Account not found');
  }
  return account;
}

async function updateAccount(userId, accountId, accountData) {
  const account = await getAccountById(userId, accountId);
  Object.assign(account, accountData);
  await account.save();
  return account;
}

async function deleteAccount(userId, accountId) {
  const account = await getAccountById(userId, accountId);
  await account.destroy();
}

module.exports = {
  createAccount,
  getAccounts,
  getAccountById,
  updateAccount,
  deleteAccount,
};
