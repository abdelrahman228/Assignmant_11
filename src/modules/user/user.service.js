import { createLoginCredentials, decodeToken } from "../../common/utils/security/token.security.js"


export const profile = async (uesr) => {

    return uesr
}

export const rotateToken = async (uesr,issuer) => {

    return await createLoginCredentials(uesr,issuer)
}