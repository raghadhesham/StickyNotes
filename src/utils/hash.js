import bcrypt from 'bcrypt';
export const hash = (plainText) => {
    return bcrypt.hashSync(plainText,10)
}

export const compare = (plainText,hashed) => {
    return bcrypt.compareSync(plainText,hashed)
}