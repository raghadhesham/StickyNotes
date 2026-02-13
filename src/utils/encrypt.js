import crypto from 'crypto';
import configServices from '../config/config.services.js';
const ivLength = configServices.encryption.ivLength
const key = Buffer.from(configServices.encryption.secret,'hex')

export const encrypt = (text) => {
    const iv = crypto.randomBytes(16); 
    const cipher = crypto.createCipheriv('aes-256-gcm',key,iv)
    let encryptedData = cipher.update(text, 'utf-8', 'hex');
    encryptedData += cipher.final('hex');
    return `${iv.toString('hex')}:${encryptedData}`;
}

export const decrypt = (encryptedData) => {
    const [iv, encryptedText] = encryptedData.split(":");
    const binaryLikeIv = buffer.from(iv, 'hex');
    const decipher = crypto.createCipheriv('aes-128-gcm', key, binaryLikeIv);
    let decryptedData = decipher.update(encryptedData, 'hex', 'utf-8');
    decryptedData += decipher.final('utf-8');
    return decryptedData;
}