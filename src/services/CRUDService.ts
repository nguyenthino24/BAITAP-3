import bcrypt from 'bcryptjs';
import db from '../models/index';

const salt = bcrypt.genSaltSync(10);

interface UserData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: string;
  roleId: string;
  id?: string;
}

const createNewUser = async (data: UserData): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      const hashPasswordFromBcrypt = await bcrypt.hashSync(data.password, salt);
      await db.User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender === '1' ? true : false,
        roleId: data.roleId,
      });
      resolve('OK create a new user successful');
    } catch (e) {
      reject(e);
    }
  });
};

const getAllUser = (): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const users = await db.User.findAll({ raw: true });
      resolve(users);
    } catch (e) {
      reject(e);
    }
  });
};

const getUserInfoById = (userId: string): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({ where: { id: userId } });
      resolve(user || []);
    } catch (e) {
      reject(e);
    }
  });
};

const updateUser = (data: UserData): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({ where: { id: data.id } });
      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();
        const allUsers = await db.User.findAll();
        resolve(allUsers);
      } else {
        resolve([]);
      }
    } catch (e) {
      reject(e);
    }
  });
};

const deleteUserById = (userId: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findOne({ where: { id: userId } });
      if (user) {
        await user.destroy();
      }
      resolve();
    } catch (e) {
      reject(e);
    }
  });
};

export default { createNewUser, getAllUser, getUserInfoById, updateUser, deleteUserById };