import { Router } from "express";
import { profile, rotateToken } from "./user.service.js";
import { successResponse, verifytToken } from "../../common/utils/index.js";
import { authentication, authorization } from "../../middleware/authentication.middleware.js";
import { TokecTypeEnum } from "../../common/enums/security.enums.js";
import { RoleEnum } from "../../common/enums/user.enum.js";
import { System_TOKEN_SECRET_KEY } from "../../../config/config.service.js";
const router = Router()

router.get(
    "/",
    authorization([RoleEnum.Admin, RoleEnum.User]),
    async (req, res, next) => {
        

        const account = await profile(req.user)
        return successResponse({ res, data: { account } })
    })

router.get("/rotate", authentication(TokecTypeEnum.refresh), async (req, res, next) => {
    const account = await rotateToken(req.user, `${req.protocol}://${req.host}`)
    return successResponse({ res, data: { account } })
})
export default router